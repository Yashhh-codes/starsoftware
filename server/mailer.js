// Sends one email over SMTP with implicit TLS (port 465), no dependencies.
// Used for the MTR demo's verification codes, sent from a Google Workspace
// mailbox with an app password:
//   MTR_MAIL_USER   the mailbox that signs in, e.g. noreply@starsoftware.co
//   MTR_MAIL_PASS   its Google app password (16 letters, spaces allowed)
// Optional: MTR_MAIL_FROM (a "send as" address of that mailbox, default
// MTR_MAIL_USER), MTR_MAIL_NAME (default Star Software), MTR_MAIL_HOST
// (default smtp.gmail.com), MTR_MAIL_PORT (default 465).
//
// Server-only: never import this from browser code.

import tls from 'node:tls';
import { randomUUID } from 'node:crypto';

const TIMEOUT_MS = 15_000;

const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');
const wrap = (s) => s.replace(/.{1,76}/g, '$&\r\n');

function message({ from, name, to, subject, text, html }) {
  const boundary = `b-${randomUUID()}`;
  const domain = from.split('@')[1];
  return [
    `From: =?UTF-8?B?${b64(name)}?= <${from}>`,
    `To: <${to}>`,
    `Subject: =?UTF-8?B?${b64(subject)}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${randomUUID()}@${domain}>`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrap(b64(text)),
    `--${boundary}`,
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    wrap(b64(html)),
    `--${boundary}--`,
    '',
  ].join('\r\n');
}

// A setting as typed into a dashboard: spaces, line breaks and quotes
// around it removed (a stray one breaks the SMTP commands).
const setting = (value) => String(value || '').trim().replace(/^(["'])(.*)\1$/s, '$2').trim();

export function mailReady(env) {
  return Boolean(setting(env.MTR_MAIL_USER) && setting(env.MTR_MAIL_PASS));
}

export function sendMail(env, { to, subject, text, html }) {
  const user = setting(env.MTR_MAIL_USER);
  const pass = setting(env.MTR_MAIL_PASS).replace(/\s+/g, '');
  const from = setting(env.MTR_MAIL_FROM) || user;
  const name = env.MTR_MAIL_NAME || 'Star Software';
  const host = env.MTR_MAIL_HOST || 'smtp.gmail.com';
  const port = Number(env.MTR_MAIL_PORT) || 465;
  const data = message({ from, name, to, subject, text, html }).replace(/^\./gm, '..');

  // Each step: what to send (null for the greeting) and the reply code it needs.
  const steps = [
    [null, 220],
    [`EHLO ${from.split('@')[1]}`, 250],
    [`AUTH PLAIN ${b64(`\0${user}\0${pass}`)}`, 235],
    [`MAIL FROM:<${from}>`, 250],
    [`RCPT TO:<${to}>`, 250],
    ['DATA', 354],
    [`${data}\r\n.`, 250],
    ['QUIT', 221],
  ];

  return new Promise((resolve, reject) => {
    const socket = tls.connect({ host, port, servername: host });
    let buffer = '';
    let step = 0;
    const done = (err) => {
      clearTimeout(timer);
      socket.destroy();
      if (err) reject(err);
      else resolve();
    };
    const timer = setTimeout(() => done(new Error('smtp timeout')), TIMEOUT_MS);
    socket.setEncoding('utf8');
    socket.on('error', (err) => done(err));
    socket.on('data', (chunk) => {
      buffer += chunk;
      // A reply is complete at a line "NNN text" (not "NNN-text").
      const lines = buffer.split('\r\n');
      const last = lines.findIndex((l) => /^\d{3} /.test(l));
      if (last < 0) return;
      const final = lines[last];
      buffer = lines.slice(last + 1).join('\r\n');
      const code = Number(final.slice(0, 3));
      if (code !== steps[step][1]) {
        // Never echo the AUTH line; the reply text alone says what went wrong.
        done(new Error(`smtp step ${step} got ${code}: ${final.slice(4, 160)}`));
        return;
      }
      step += 1;
      if (step >= steps.length) {
        done();
        return;
      }
      socket.write(`${steps[step][0]}\r\n`);
    });
  });
}
