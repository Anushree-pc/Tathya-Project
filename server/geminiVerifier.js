import { GoogleGenAI } from '@google/genai';
import { CATEGORIES, VALID_STATUSES } from './mockData.js';

const GEMINI_MODEL = 'gemini-3.8-flash';

const CATEGORY_SOURCE_GUIDANCE = {
  Food: 'Prioritize food safety agencies (FDA, USDA, EFSA, FSSAI), peer-reviewed nutrition journals, and registered dietetic bodies.',
  News: 'Prioritize wire services (Reuters, AP, AFP), major public broadcasters, official public records, and established fact-checking outlets.',
  Health: 'Prioritize peer-reviewed medical literature (PubMed, Cochrane), WHO, CDC, NIH, and major academic medical centers.',
  Sports: 'Prioritize official governing bodies (World Athletics, FIFA, IOC, ICC, NBA, NFL), official box scores, and reputable sports journalism.',
  Education: 'Prioritize education ministries, NCES, UNESCO, OECD, and peer-reviewed cognitive/educational psychology journals.',
};

function stripJsonFences(rawText) {
  const trimmed = rawText.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fenceMatch) {
    return fenceMatch[1].trim();
  }
  const firstBracket = trimmed.indexOf('[');
  const lastBracket = trimmed.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
    return trimmed.slice(firstBracket, lastBracket + 1);
  }
  return trimmed;
}

function getDomainName(url) {
  try {
    const hostname = new URL(url).hostname.replace(/^www\./, '');
    return hostname;
  } catch {
    return 'Web Source';
  }
}

function extractGroundingChunks(response) {
  const metadata = response?.candidates?.[0]?.groundingMetadata;
  const chunks = metadata?.groundingChunks || [];
  const supports = metadata?.groundingSupports || [];

  const validChunks = chunks
    .map((chunk, idx) => {
      const uri = chunk?.web?.uri;
      const title = chunk?.web?.title;
      if (!uri || typeof uri !== 'string') return null;
      return {
        index: idx,
        url: uri,
        title: title || getDomainName(uri),
        sourceName: getDomainName(uri),
      };
    })
    .filter(Boolean);

  return { validChunks, supports };
}

function normalizeStatus(status) {
  if (VALID_STATUSES.includes(status)) return status;
  const lower = String(status || '').toLowerCase();
  if (lower.includes('support')) return 'Sources support this';
  if (lower.includes('contradict') || lower.includes('false') || lower.includes('refute')) {
    return 'Sources contradict this';
  }
  if (lower.includes('mix')) return 'Mixed evidence';
  return 'Insufficient evidence';
}

function matchSourcesToGrounding(modelSources, validChunks, claimIndex, totalClaims) {
  if (validChunks.length === 0) {
    // Never fabricate URLs if no grounding chunks exist
    return [];
  }

  const chunkByUrl = new Map(validChunks.map((c) => [c.url, c]));
  const matched = [];
  const usedUrls = new Set();

  if (Array.isArray(modelSources)) {
    for (const src of modelSources) {
      const rawUrl = typeof src?.url === 'string' ? src.url.trim() : '';
      const rawName = String(src?.sourceName || '').toLowerCase();
      const rawTitle = String(src?.title || '').toLowerCase();

      let matchedChunk = chunkByUrl.get(rawUrl);
      if (!matchedChunk) {
        matchedChunk = validChunks.find((c) => {
          const chunkHost = c.sourceName.toLowerCase();
          const chunkTitle = c.title.toLowerCase();
          return (
            (rawName && (chunkHost.includes(rawName) || chunkTitle.includes(rawName))) ||
            (rawTitle && chunkTitle.includes(rawTitle.slice(0, 20)))
          );
        });
      }

      if (matchedChunk && !usedUrls.has(matchedChunk.url)) {
        usedUrls.add(matchedChunk.url);
        matched.push({
          sourceName: src?.sourceName || matchedChunk.sourceName,
          title: src?.title || matchedChunk.title,
          date: src?.date ? String(src.date) : '',
          url: matchedChunk.url,
        });
      }
    }
  }

  // Ensure each claim gets genuine grounding chunk links if model matching missed them
  if (matched.length === 0) {
    const start = Math.floor((claimIndex * validChunks.length) / Math.max(totalClaims, 1));
    const slice = validChunks.slice(start, start + 3);
    const fallbackSlice = slice.length > 0 ? slice : validChunks.slice(0, 3);
    for (const chunk of fallbackSlice) {
      if (!usedUrls.has(chunk.url)) {
        usedUrls.add(chunk.url);
        matched.push({
          sourceName: chunk.sourceName,
          title: chunk.title,
          date: '',
          url: chunk.url,
        });
      }
    }
  }

  return matched.slice(0, 4);
}

export async function verifyClaimsWithGemini({
  apiKey,
  text = '',
  category,
  detailLevel = 'Concise',
  attachment = null,
}) {
  const safeCategory = CATEGORIES.includes(category) ? category : 'News';
  const safeDetail = detailLevel === 'Detailed' ? 'Detailed' : 'Concise';
  const ai = new GoogleGenAI({ apiKey });

  const detailInstruction =
    safeDetail === 'Detailed'
      ? 'Write thorough 3-4 sentence explanations and 3-4 sentence evidence summaries covering context, consensus, and nuances.'
      : 'Write crisp 1-2 sentence plain-English explanations and concise 1-2 sentence evidence summaries.';

  const attachmentInstruction = attachment
    ? attachment.mimeType === 'application/pdf'
      ? `An attached PDF document ("${attachment.name || 'document.pdf'}") is included. Read its text, tables, and headings, extract the primary verifiable factual claims made in the document (along with any user focus text below), and verify each claim.`
      : `An attached image ("${attachment.name || 'image'}") is included. Inspect all text, captions, statistics, headlines, or visual assertions shown in the image (along with any user context below), extract each verifiable factual claim, and verify each one.`
    : 'Extract individual verifiable factual claims from the user input below (split multi-claim posts into separate items; if there is 1 claim, return a 1-element array).';

  const trimmedText = String(text || '').trim();

  const prompt = `You are Tathya, an evidence-first claim verification assistant.
Selected category: ${safeCategory}
Category source guidance: ${CATEGORY_SOURCE_GUIDANCE[safeCategory]}
Detail level: ${safeDetail}. ${detailInstruction}

Task:
1. ${attachmentInstruction}
2. Use Google Search grounding to find credible, up-to-date sources tailored to "${safeCategory}".
3. Evaluate each claim objectively. Return ONLY a strict JSON array (no markdown fences, no commentary outside JSON).

Each object in the JSON array MUST have these exact keys:
- "claim": string (the extracted factual statement)
- "category": "${safeCategory}"
- "status": MUST be strictly one of:
  - "Sources support this"
  - "Sources contradict this"
  - "Mixed evidence"
  - "Insufficient evidence"
- "explanation": string (clear plain-English reason for the verdict)
- "evidenceSummary": string (brief overview of what retrieved sources say)
- "limitationsNote": string (transparent caveat; if evidence is weak or incomplete, include "Available sources do not provide conclusive evidence on this claim.")
- "sources": array of objects with { "sourceName": string, "title": string, "date": string (YYYY or YYYY-MM-DD if known, else ""), "url": string }

User text / context:
"""
${trimmedText || '(No additional text provided — analyze the attached file directly.)'}
"""`;

  const contents = attachment
    ? [
        prompt,
        {
          inlineData: {
            mimeType: attachment.mimeType,
            data: attachment.data,
          },
        },
      ]
    : prompt;

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents,
    config: {
      tools: [{ googleSearch: {} }],
      temperature: 0.2,
    },
  });

  const rawText = response?.text || '';
  const parsed = JSON.parse(stripJsonFences(rawText));

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('Gemini response did not return a non-empty JSON array.');
  }

  const { validChunks } = extractGroundingChunks(response);

  return parsed.map((item, idx) => {
    const status = normalizeStatus(item?.status);
    const defaultLimitation =
      status === 'Insufficient evidence' || status === 'Mixed evidence'
        ? 'Available sources do not provide conclusive evidence on this claim.'
        : 'Evidence reflects currently retrieved web sources and may evolve as new findings emerge.';

    return {
      claim: String(item?.claim || text.trim()),
      category: CATEGORIES.includes(item?.category) ? item.category : safeCategory,
      status,
      explanation: String(
        item?.explanation || 'Evidence from retrieved sources was reviewed for this claim.'
      ),
      evidenceSummary: String(
        item?.evidenceSummary || 'See the linked sources below for retrieved context.'
      ),
      limitationsNote: String(item?.limitationsNote || defaultLimitation),
      sources: matchSourcesToGrounding(item?.sources, validChunks, idx, parsed.length),
    };
  });
}
