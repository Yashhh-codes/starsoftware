// Vercel function: POST /api/mtr-extract. The work is in server/mtrApi.js
// (email codes) and server/mtrExtract.js (the reading); the credentials
// come from the project's environment variables (see those files).
import { handleMtrApi } from '../server/mtrApi.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'POST only.' });
  }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const { status, body } = await handleMtrApi({ body: req.body, ip, env: process.env });
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}
