import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, EXAMPLE_CLAIMS, getMockVerification } from './mockData.js';
import { verifyClaimsWithGemini } from './geminiVerifier.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const app = express();
const PORT = Number(process.env.PORT) || 3001;

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
  'application/pdf',
]);

app.use(cors());
app.use(express.json({ limit: '18mb' }));

function hasValidGeminiKey() {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'your_key_here');
}

function getGeminiFallbackNotice(error) {
  const status = Number(error?.status || error?.error?.code);
  const message = String(error?.message || '');

  if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(message)) {
    return 'Gemini API quota is exhausted or billing is not enabled for this key. Check your Google AI Studio plan and quotas, then retry. Showing demo results meanwhile.';
  }

  if (status === 401 || status === 403 || /UNAUTHENTICATED|PERMISSION_DENIED/i.test(message)) {
    return 'Gemini rejected this API key or its permissions. Check GEMINI_API_KEY and the key’s access settings. Showing demo results meanwhile.';
  }

  if (status === 404 || /NOT_FOUND|model.+not available/i.test(message)) {
    return 'The configured Gemini model is not available to this API key. Check model access in Google AI Studio. Showing demo results meanwhile.';
  }

  return 'Live Gemini verification failed. Check the server log for details. Showing demo results meanwhile.';
}

function validateAttachment(rawAttachment) {
  if (!rawAttachment) return { attachment: null, error: null };

  const rawMime = String(rawAttachment.mimeType || '').toLowerCase().trim();
  const mimeType = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
  if (!ALLOWED_MIME_TYPES.has(mimeType)) {
    return {
      attachment: null,
      error: 'Unsupported file type. Please upload a PNG, JPG, WEBP, GIF image or a PDF document.',
    };
  }

  const base64Data = String(rawAttachment.data || '').replace(/^data:[^;]+;base64,/, '').trim();
  if (!base64Data) {
    return { attachment: null, error: 'Uploaded file appears to be empty.' };
  }

  // ~10 MB raw file limit (~14 MB base64)
  if (base64Data.length > 14_500_000) {
    return {
      attachment: null,
      error: 'File is too large. Please upload an image or PDF under 10 MB.',
    };
  }

  return {
    attachment: {
      name: String(rawAttachment.name || 'attachment').slice(0, 120),
      mimeType,
      data: base64Data,
    },
    error: null,
  };
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasApiKey: hasValidGeminiKey(),
    categories: CATEGORIES,
  });
});

app.get('/api/examples', (_req, res) => {
  res.json({ examples: EXAMPLE_CLAIMS });
});

app.post('/api/check-claim', async (req, res) => {
  const {
    text = '',
    category = 'News',
    detailLevel = 'Concise',
    demoMode = false,
    attachment: rawAttachment = null,
  } = req.body || {};

  const safeText = typeof text === 'string' ? text.trim() : '';
  const { attachment, error: attachmentError } = validateAttachment(rawAttachment);

  if (attachmentError) {
    return res.status(400).json({ error: attachmentError });
  }

  if (!safeText && !attachment) {
    return res.status(400).json({
      error: 'Please paste a claim or upload an image/PDF before checking.',
    });
  }

  if (safeText.length > 4000) {
    return res.status(400).json({
      error: 'Input text is too long. Please keep claims under 4,000 characters.',
    });
  }

  const safeCategory = CATEGORIES.includes(category) ? category : 'News';
  const safeDetail = detailLevel === 'Detailed' ? 'Detailed' : 'Concise';

  if (demoMode || !hasValidGeminiKey()) {
    const claims = getMockVerification({
      text: safeText,
      category: safeCategory,
      detailLevel: safeDetail,
      attachment,
    });
    return res.json({
      claims,
      mode: 'mock',
      notice: demoMode
        ? 'Demo Mock Mode is active.'
        : 'GEMINI_API_KEY is not configured on the server; showing offline demo verification.',
    });
  }

  try {
    const claims = await verifyClaimsWithGemini({
      apiKey: process.env.GEMINI_API_KEY.trim(),
      text: safeText,
      category: safeCategory,
      detailLevel: safeDetail,
      attachment,
    });

    return res.json({
      claims,
      mode: 'live',
      notice: null,
    });
  } catch (err) {
    console.error('Gemini verification error:', err?.message || err);
    const claims = getMockVerification({
      text: safeText,
      category: safeCategory,
      detailLevel: safeDetail,
      attachment,
    });

    return res.json({
      claims,
      mode: 'mock',
      notice: getGeminiFallbackNotice(err),
    });
  }
});

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(
    `Tathya API server listening on http://localhost:${PORT} (Gemini key ${
      hasValidGeminiKey() ? 'configured' : 'missing — mock fallback active'
    })`
  );
});
