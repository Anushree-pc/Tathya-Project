import { EXAMPLE_CLAIMS } from '../data/constants';

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function createSampleClaimImage(category) {
  const claimText = EXAMPLE_CLAIMS[category] || EXAMPLE_CLAIMS.News;
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 960, 540);
  grad.addColorStop(0, '#0f172a');
  grad.addColorStop(1, '#1e3a8a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 960, 540);

  // Card surface
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(48, 48, 864, 444, 24);
  ctx.fill();

  // Category pill
  ctx.fillStyle = '#dbeafe';
  ctx.beginPath();
  ctx.roundRect(84, 84, 180, 38, 19);
  ctx.fill();

  ctx.fillStyle = '#1d4ed8';
  ctx.font = '700 16px Inter, system-ui, sans-serif';
  ctx.fillText(`VIRAL ${category.toUpperCase()} POST`, 104, 109);

  // Headline quote
  ctx.fillStyle = '#0f172a';
  ctx.font = '700 28px Inter, system-ui, sans-serif';
  const lines = wrapCanvasText(ctx, `"${claimText}"`, 780);
  let y = 175;
  for (const line of lines.slice(0, 7)) {
    ctx.fillText(line, 84, y);
    y += 42;
  }

  // Footer note inside sample graphic
  ctx.fillStyle = '#64748b';
  ctx.font = '500 16px Inter, system-ui, sans-serif';
  ctx.fillText('Sample screenshot generated locally for Tathya Image Verification demo', 84, 450);

  const dataUrl = canvas.toDataURL('image/png');
  const base64 = dataUrl.split(',')[1];

  return {
    name: `sample-${category.toLowerCase()}-post.png`,
    mimeType: 'image/png',
    size: Math.round((base64.length * 3) / 4),
    data: base64,
    previewUrl: dataUrl,
  };
}

function escapePdfText(str) {
  return str
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

export function createSampleClaimPdf(category) {
  const claimText = EXAMPLE_CLAIMS[category] || EXAMPLE_CLAIMS.News;
  const wrapped = [];
  const words = claimText.split(/\s+/);
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > 74) {
      wrapped.push(line.trim());
      line = w;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (line) wrapped.push(line);

  const textOps = [
    'BT',
    '/F1 16 Tf',
    '54 740 Td',
    `(${escapePdfText(`Tathya Sample ${category} Document`)}) Tj`,
    '/F1 11 Tf',
    '0 -28 Td',
    '(Extracted Statement for Fact Verification:) Tj',
    '0 -22 Td',
    ...wrapped.map((l) => `(${escapePdfText(l)}) Tj\n0 -18 Td`),
    'ET',
  ].join('\n');

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj\n',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj\n',
    `4 0 obj << /Length ${textOps.length} >> stream\n${textOps}\nendstream endobj\n`,
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const bytes = new TextEncoder().encode(pdf);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 = btoa(binary);

  return {
    name: `sample-${category.toLowerCase()}-claim.pdf`,
    mimeType: 'application/pdf',
    size: bytes.length,
    data: base64,
    previewUrl: null,
  };
}

export function formatFileSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
