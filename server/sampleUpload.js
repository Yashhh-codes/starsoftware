// POST /api/sample-upload: saves one sample document from the site's "Send a
// sample" forms to the Star team's HubSpot (Files, folder "Website samples"),
// so the sample reaches the team with the lead instead of the visitor having
// to email it. The browser sends the file as the raw request body, with its
// name and the visitor's work email in headers (X-File-Name, X-Lead-Email,
// both URI-encoded); the answer is { ok, file: { id, name, url } }.
//
// Settings (server-side only, never VITE_-prefixed):
//   HUBSPOT_FILES_TOKEN   a HubSpot private app's access token, scope "files"
// Optional: HUBSPOT_FILES_FOLDER (default "/Website samples") and
// HUBSPOT_FILES_ACCESS (default PRIVATE: only people signed in to the Star
// team's HubSpot can open the files).
// Without the token every upload answers 503 and the forms fall back to the
// visitor's email app, as before.
//
// Server-only: api/sample-upload.js (Vercel) and the dev server in
// vite.config.js both call handleSampleUpload.

// Vercel takes request bodies up to 4.5 MB; bigger files go by email.
export const SAMPLE_MAX_BYTES = 4 * 1024 * 1024;
const HUBSPOT_FILES_URL = 'https://api.hubapi.com/files/v3/files';
const TIMEOUT_MS = 40_000;
const RATE = { windowMs: 60 * 60 * 1000, perIp: 12 };

// The kinds the forms accept, each checked by its first bytes, not its name.
const head = (b, n) => b.subarray(0, n).toString('latin1');
const KINDS = [
  { ext: ['pdf'], type: 'application/pdf', test: (b) => head(b, 5) === '%PDF-' },
  { ext: ['png'], type: 'image/png', test: (b) => head(b, 8) === '\x89PNG\r\n\x1a\n' },
  { ext: ['jpg', 'jpeg'], type: 'image/jpeg', test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { ext: ['tif', 'tiff'], type: 'image/tiff', test: (b) => ['II*\0', 'MM\0*'].includes(head(b, 4)) },
  { ext: ['xlsx'], type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', test: (b) => head(b, 4) === 'PK\x03\x04' },
  { ext: ['xls'], type: 'application/vnd.ms-excel', test: (b) => head(b, 4) === '\xd0\xcf\x11\xe0' },
  { ext: ['csv', 'txt', 'edi'], type: 'text/plain', test: (b) => !b.subarray(0, 8192).includes(0) },
];
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

// Per server instance: a guard against a loop or a script, not a quota.
const hits = new Map();
function limited(key) {
  const now = Date.now();
  const list = (hits.get(key) || []).filter((t) => now - t < RATE.windowMs);
  const over = list.length >= RATE.perIp;
  if (!over) list.push(now);
  hits.set(key, list);
  return over;
}

const decode = (value) => {
  try {
    return decodeURIComponent(String(value || ''));
  } catch {
    return '';
  }
};

// "2026-12-17 jane@acme.com Mill cert 4471.pdf": sorts by day in HubSpot
// and says whose it is. Only plain characters, at most 120 of them.
function fileName(original, email, ext) {
  const base = original.replace(/\.[^.]*$/, '').replace(/[^\w .()-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'sample';
  const who = EMAIL.test(email) ? email.replace(/[^\w.@+-]/g, '') : 'unknown';
  return `${new Date().toISOString().slice(0, 10)} ${who} ${base}.${ext}`;
}

// Only the site's own pages may upload: the browser's Origin must be the
// address the request came to.
function sameSite(origin, host) {
  try {
    return Boolean(origin && host) && new URL(origin).host === host;
  } catch {
    return false;
  }
}

// A temporary public download link for a private file, or '' if HubSpot
// won't give one (the form then goes without the file; the message still
// links it).
async function signedUrl(id, token) {
  try {
    const res = await fetch(`${HUBSPOT_FILES_URL}/${id}/signed-url?expirationSeconds=3600`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(10_000),
    });
    const out = await res.json().catch(() => ({}));
    if (res.ok && out.url) return out.url;
    console.warn(`[sample-upload] signed link: HubSpot answered ${res.status}: ${out.message || 'no message'}`);
  } catch (error) {
    console.warn(`[sample-upload] signed link: ${error.message}`);
  }
  return '';
}

export async function handleSampleUpload({ bytes, name, email, ip, origin, host, env }) {
  const token = env.HUBSPOT_FILES_TOKEN;
  if (!token) return { status: 503, body: { ok: false, error: 'Uploads are not set up.' } };
  if (!sameSite(origin, host)) return { status: 403, body: { ok: false, error: 'Not allowed.' } };
  if (limited(`ip:${ip || 'unknown'}`)) return { status: 429, body: { ok: false, error: 'Too many uploads. Try again later.' } };
  if (!bytes?.length) return { status: 400, body: { ok: false, error: 'No file.' } };
  if (bytes.length > SAMPLE_MAX_BYTES) return { status: 413, body: { ok: false, error: 'That file is too large.' } };

  const original = decode(name);
  const ext = (original.match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase();
  const kind = KINDS.find((k) => k.ext.includes(ext));
  if (!kind || !kind.test(bytes)) return { status: 415, body: { ok: false, error: 'That file type is not accepted.' } };

  const form = new FormData();
  form.set('file', new Blob([bytes], { type: kind.type }), fileName(original, decode(email), ext));
  form.set('folderPath', env.HUBSPOT_FILES_FOLDER || '/Website samples');
  form.set('options', JSON.stringify({ access: env.HUBSPOT_FILES_ACCESS || 'PRIVATE', overwrite: false, duplicateValidationStrategy: 'NONE' }));

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(HUBSPOT_FILES_URL, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form, signal: controller.signal });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.id) {
      console.warn(`[sample-upload] HubSpot answered ${res.status}: ${out.message || 'no message'}`);
      return { status: 502, body: { ok: false, error: 'The file could not be saved.' } };
    }
    // The file is private, so its own address only opens for a signed-in
    // user: given that, the form's file field stored HubSpot's login page.
    // The form gets a signed download link instead (good for an hour, time
    // for HubSpot to copy the real file onto the submission).
    const url = await signedUrl(out.id, token);
    return { status: 200, body: { ok: true, file: { id: String(out.id), name: out.name, url } } };
  } catch (error) {
    console.warn(`[sample-upload] ${error.name === 'AbortError' ? 'HubSpot timed out' : error.message}`);
    return { status: 504, body: { ok: false, error: 'The file could not be saved.' } };
  } finally {
    clearTimeout(timer);
  }
}

// Reads a request body up to the limit; resolves null when it is larger.
export async function readBody(req, limit = SAMPLE_MAX_BYTES) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
