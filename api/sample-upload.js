// Vercel function: POST /api/sample-upload. The work is in
// server/sampleUpload.js; the HubSpot token comes from the project's
// environment variables (see that file).
import { handleSampleUpload, readBody } from '../server/sampleUpload.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'POST only.' });
  }
  const bytes = await readBody(req);
  if (!bytes) return res.status(413).json({ ok: false, error: 'That file is too large.' });
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const { status, body } = await handleSampleUpload({
    bytes,
    name: req.headers['x-file-name'],
    email: req.headers['x-lead-email'],
    ip,
    origin: req.headers.origin,
    host: req.headers['x-forwarded-host'] || req.headers.host,
    env: process.env,
  });
  return res.status(status).json(body);
}
