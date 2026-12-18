import { CF7_TALK_TO_US } from '../data/leadForms';
import { sendLead } from './leads';
import { formsLive, trackLead } from './tracking';

// The "Send a sample" forms' sending. The file goes first to the site's own
// server (/api/sample-upload, server/sampleUpload.js), which saves it to the
// Star team's HubSpot; then the lead goes to WordPress and HubSpot as every
// lead does (src/utils/leads.js), naming where the file is. When the file
// can't be saved (uploads not set up yet, too large, a failure), the form
// falls back to the visitor's email app, as it did before uploads.
//
// Where forms are in test mode (not the live site or the Vercel preview)
// nothing is uploaded: as with the leads themselves, the form behaves as if
// it went.

const UPLOAD_URL = '/api/sample-upload/'; // trailing slash: the site adds one to every address
export const UPLOAD_MAX_BYTES = 4 * 1024 * 1024; // matches server/sampleUpload.js
const TIMEOUT_MS = 45_000;

// Resolves { ok: true, file } once saved (file null in test mode), or
// { ok: false }. Never rejects.
async function uploadSample(file, email) {
  if (!formsLive()) return { ok: true, test: true, file: null };
  if (!file || file.size > UPLOAD_MAX_BYTES) return { ok: false };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(UPLOAD_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/octet-stream',
        'X-File-Name': encodeURIComponent(file.name),
        'X-Lead-Email': encodeURIComponent(email || ''),
      },
      body: file,
      signal: controller.signal,
    });
    const out = await res.json().catch(() => ({}));
    return res.ok && out.ok ? { ok: true, file: out.file } : { ok: false };
  } catch {
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

// Sends a sample request. `lead` is what sendLead takes (name, email,
// message, company, label, doctype, details); `file` is the visitor's
// document (optional on some forms); `mailTo` is the address the email
// fallback goes to (`notSaved` replaces that note for forms with no email
// fallback); `track` names the lead for analytics.
// `moreFiles`, for forms that take several, are saved too (up to five in
// all); the HubSpot form's file field gets the first one saved.
// Resolves { uploaded, done }: uploaded says the file was saved (or test
// mode); done is sendLead's promise ({ sent, test }), for forms that wait.
export async function sendSample({ file, moreFiles = [], mailTo, notSaved, track = 'sample', ...lead }) {
  const files = [file, ...moreFiles].filter(Boolean).slice(0, 5);
  const uploads = [];
  for (const f of files) uploads.push(await uploadSample(f, lead.email)); // one at a time: the server limits uploads per visitor
  const where = files.map((f, i) => {
    const upload = uploads[i];
    if (upload.ok) return upload.file ? `${f.name} (saved in HubSpot: Files > Website samples, https://app-na2.hubspot.com/file-preview/245515479/file/${upload.file.id}/)` : `${f.name} (test mode: not uploaded)`;
    return `${f.name} (${notSaved || `the visitor was asked to email it to ${mailTo}`})`;
  });
  const done = sendLead(CF7_TALK_TO_US, {
    ...lead,
    // No document at all (the cash application form makes it optional, and
    // its "Request a demo" buttons lead there): a demo request, to the
    // HubSpot demo form.
    hubspot: files.length ? 'sample' : 'demo',
    sampleFile: uploads.find((u) => u.ok && u.file)?.file || null,
    details: [...(lead.details || []), ...where.map((w, i) => [i ? `Document ${i + 1}` : 'Document', w])],
  }).then((result) => {
    if (result.sent && !result.test) trackLead(track);
    return result;
  });
  return { uploaded: Boolean(file && uploads[0].ok), done };
}
