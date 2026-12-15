// POST /api/mtr-extract: the MTR "Try it" demo's one address. The body's
// action says what is asked:
//   { action: 'code', email }                  email a 6-digit code
//   { action: 'verify', email, code, ticket }  check it, answer with a pass
//   { email, pass, filename, base64 }          read the file (mtrExtract.js)
//
// The code proves the visitor owns the work email. Nothing is stored: the
// ticket carries the email and expiry, signed together with the code, and
// the pass (good for 30 days, kept in the visitor's browser) is signed the
// same way, with MTR_SIGNING_KEY (or, without it, a key derived from
// MTR_CLIENT_SECRET).
//
// Codes are on once the mailbox is set (MTR_MAIL_USER and MTR_MAIL_PASS,
// see mailer.js). Until then the demo works as before, on the work email
// alone. For a local try without a mailbox, MTR_MAIL_LOG=1 prints the code
// in the dev server's terminal (ignored on Vercel).
//
// Server-only: api/mtr-extract.js (Vercel) and the dev server in
// vite.config.js both call handleMtrApi.

import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';
import { checkWorkEmail, handleMtrExtract } from './mtrExtract.js';
import { mailReady, sendMail } from './mailer.js';

const CODE_MINUTES = 10;
const PASS_DAYS = 30;
const RATE = { windowMs: 60 * 60 * 1000, codesPerEmail: 4, codesPerIp: 8, triesPerIp: 20, triesPerTicket: 5 };

// ------------------------------------------------------------ rate limit
// Per server instance: a guard against a loop or a script, not a quota.
const hits = new Map();
function limited(key, max) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < RATE.windowMs);
  if (list.length >= max) {
    hits.set(key, list);
    return true;
  }
  list.push(now);
  hits.set(key, list);
  return false;
}

// ------------------------------------------------------------ signing
const logOnly = (env) => env.MTR_MAIL_LOG === '1' && !env.VERCEL;
export const codesOn = (env) => mailReady(env) || logOnly(env);

const keyOf = (env) => env.MTR_SIGNING_KEY || createHmac('sha256', String(env.MTR_CLIENT_SECRET || '')).update('mtr-email-pass').digest('hex');
const sign = (env, text) => createHmac('sha256', keyOf(env)).update(text).digest('base64url');
const same = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

// "<payload>.<signature>"; the payload is base64url JSON { e, x }.
function seal(env, kind, data, secret = '') {
  const payload = Buffer.from(JSON.stringify(data)).toString('base64url');
  return `${payload}.${sign(env, `${kind}|${payload}|${secret}`)}`;
}
function open(env, kind, token, secret = '') {
  const [payload, sig] = String(token || '').split('.');
  if (!payload || !sig || !same(sig, sign(env, `${kind}|${payload}|${secret}`))) return null;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

export function passValid(env, pass, email) {
  const data = open(env, 'pass', pass);
  return Boolean(data && data.e === email && data.x > Date.now());
}

// ------------------------------------------------------------ the email
function codeMail(code) {
  const text = [
    `Your Star Software verification code is ${code}.`,
    '',
    `Enter it on starsoftware.co to read your mill test report live. It expires in ${CODE_MINUTES} minutes.`,
    '',
    'If you did not ask for this code, you can ignore this email.',
    '',
    'Star Software',
    'https://starsoftware.co',
  ].join('\n');
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#f6f7fb;font-family:Arial,Helvetica,sans-serif;color:#1a1f36">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:480px;background:#ffffff;border:1px solid #e3e8ee;border-radius:12px">
<tr><td style="padding:28px 28px 8px;font-size:15px;line-height:1.6">Your Star Software verification code is</td></tr>
<tr><td style="padding:4px 28px 12px;font-size:34px;font-weight:700;letter-spacing:8px;color:#635bff">${code}</td></tr>
<tr><td style="padding:0 28px 8px;font-size:15px;line-height:1.6">Enter it on starsoftware.co to read your mill test report live. It expires in ${CODE_MINUTES} minutes.</td></tr>
<tr><td style="padding:8px 28px 28px;font-size:13px;line-height:1.6;color:#5b6475">If you did not ask for this code, you can ignore this email.</td></tr>
</table>
<p style="font-size:12px;color:#8792a2;margin:16px 0 0">Star Software · <a href="https://starsoftware.co" style="color:#8792a2">starsoftware.co</a></p>
</td></tr></table></body></html>`;
  return { subject: `${code} is your Star Software code`, text, html };
}

// ------------------------------------------------------------ actions
async function sendCode({ body, ip, env }) {
  const who = checkWorkEmail(body?.email);
  if (!who.ok) return { status: 400, body: { ok: false, error: who.error, field: 'email' } };
  if (!codesOn(env)) return { status: 200, body: { ok: true, verify: false } };
  if (limited(`code-ip:${ip || 'unknown'}`, RATE.codesPerIp) || limited(`code-em:${who.email}`, RATE.codesPerEmail)) {
    return { status: 429, body: { ok: false, error: 'Too many codes asked for. Give it an hour, or send the file to our team.' } };
  }
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  const ticket = seal(env, 'code', { e: who.email, x: Date.now() + CODE_MINUTES * 60_000 }, code);
  try {
    if (mailReady(env)) await sendMail(env, { to: who.email, ...codeMail(code) });
    else console.log(`[mtr-code] ${who.email}: ${code}`);
  } catch (err) {
    console.error('[mtr-code]', err?.message);
    return { status: 502, body: { ok: false, error: 'We couldn’t send the code just now. Try again in a minute.' } };
  }
  return { status: 200, body: { ok: true, verify: true, ticket, minutes: CODE_MINUTES } };
}

async function verifyCode({ body, ip, env }) {
  const who = checkWorkEmail(body?.email);
  if (!who.ok) return { status: 400, body: { ok: false, error: who.error, field: 'email' } };
  const code = String(body?.code || '').replace(/\D/g, '');
  const ticket = String(body?.ticket || '');
  if (limited(`try-ip:${ip || 'unknown'}`, RATE.triesPerIp) || limited(`try-tk:${ticket.slice(-24)}`, RATE.triesPerTicket)) {
    return { status: 429, body: { ok: false, error: 'Too many tries. Send a new code.', field: 'code', expired: true } };
  }
  const data = code.length === 6 ? open(env, 'code', ticket, code) : null;
  if (!data || data.e !== who.email) return { status: 400, body: { ok: false, error: 'That code isn’t right. Check the email and try again.', field: 'code' } };
  if (data.x < Date.now()) return { status: 400, body: { ok: false, error: 'That code has expired. Send a new one.', field: 'code', expired: true } };
  const until = Date.now() + PASS_DAYS * 864e5;
  return { status: 200, body: { ok: true, pass: seal(env, 'pass', { e: who.email, x: until }), until } };
}

export async function handleMtrApi({ body, ip, env }) {
  if (body?.action === 'code') return sendCode({ body, ip, env });
  if (body?.action === 'verify') return verifyCode({ body, ip, env });
  if (codesOn(env)) {
    const who = checkWorkEmail(body?.email);
    if (who.ok && !passValid(env, body?.pass, who.email)) {
      return { status: 401, body: { ok: false, error: 'Confirm your work email to read the file.', field: 'email', needCode: true } };
    }
  }
  return handleMtrExtract({ body, ip, env });
}
