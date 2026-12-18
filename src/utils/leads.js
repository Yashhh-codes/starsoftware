import { CF7_API_URL, CF7_VERSION, WP_ARMOUR_FIELDS } from '../data/leadForms';
import { submitContactRequest, submitDemoRequest, submitSampleRequest } from './hubspot';
import { formsLive } from './tracking';

// Sends the site's forms. Every form calls sendLead with one of the Contact
// Form 7 forms in src/data/leadForms.js; demo requests, contact messages and
// sample requests also go to HubSpot.
//
// Only the live domain and the Vercel preview send (FORM_HOSTS in
// src/data/tracking.js). On local builds and other previews, forms run in
// test mode: they behave as if sent (so every screen can be seen) but
// nothing leaves the browser, and a note says so.

const TIMEOUT_MS = 20000;
const SOURCE_KEY = 'star-lead-source';
const SOURCE_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'msclkid', 'fbclid', 'li_fat_id'];
export const TEST_MODE_EVENT = 'star:lead-test-mode';

const storage = () => {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

// Where the visitor came from, kept from the first page of their visit
// (src/main.jsx calls this at start), so a lead shows the campaign that
// brought them even if they filled the form three pages later.
export function rememberSource() {
  if (typeof window === 'undefined') return;
  const store = storage();
  if (!store || store.getItem(SOURCE_KEY)) return;
  const params = new URLSearchParams(window.location.search);
  const source = {};
  for (const key of SOURCE_PARAMS) {
    const value = params.get(key);
    if (value) source[key] = value.slice(0, 200);
  }
  if (document.referrer && !document.referrer.startsWith(window.location.origin)) source.referrer = document.referrer.slice(0, 300);
  source.landing_page = window.location.href.slice(0, 300);
  try {
    store.setItem(SOURCE_KEY, JSON.stringify(source));
  } catch {
    // Storage full or blocked: the lead just goes without its source.
  }
}

function readSource() {
  try {
    return JSON.parse(storage()?.getItem(SOURCE_KEY) || '{}');
  } catch {
    return {};
  }
}

// The message the team reads: what the visitor wrote, then the form's other
// answers, the page and where the visitor came from.
function composeMessage(formLabel, message, details) {
  const lines = [];
  if (message?.trim()) lines.push(message.trim(), '');
  for (const [label, value] of details) if (value) lines.push(`${label}: ${value}`);
  lines.push(`Form: ${formLabel}`, `Page: ${window.location.href}`);
  const source = readSource();
  const sourceLines = Object.entries(source).map(([key, value]) => `${key}: ${value}`);
  if (sourceLines.length) lines.push('', 'Visit source', ...sourceLines);
  return lines.join('\n');
}

const captchaCode = () => Math.random().toString(36).slice(2, 7).toUpperCase();

// One Contact Form 7 submission through its REST API, as the form's own
// script on the old site does. Rejects unless Contact Form 7 says the email
// went out.
async function sendToCf7(form, values) {
  const body = new FormData();
  body.set('_wpcf7', String(form.id));
  body.set('_wpcf7_version', CF7_VERSION);
  body.set('_wpcf7_locale', 'en_US');
  body.set('_wpcf7_unit_tag', `wpcf7-f${form.id}-o1`);
  body.set('_wpcf7_container_post', '0');
  for (const [key, field] of Object.entries(form.fields)) {
    let value = values[key];
    if (value == null || value === '') {
      // A field this site's form doesn't ask for, but WordPress requires.
      if (form.required.includes(key) && key !== 'file') value = 'Not asked on this form';
      else continue;
    }
    if (value instanceof Blob) body.set(field, value, value.name);
    else body.set(field, String(value));
  }
  // The forms' text captcha compares the typed code with the code it showed,
  // both sent with the form, so it is filled in the same way here.
  const code = captchaCode();
  body.set('random-text-cf7', code);
  body.set('input-captcha-cf7', code);
  for (const [key, value] of Object.entries(WP_ARMOUR_FIELDS)) body.set(key, value);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`${CF7_API_URL}/contact-forms/${form.id}/feedback`, { method: 'POST', body, signal: controller.signal });
    const result = await response.json().catch(() => ({}));
    if (result.status !== 'mail_sent') {
      const fields = (result.invalid_fields || []).map((f) => `${f.field}: ${f.message}`).join('; ');
      throw new Error(`Contact Form 7 ${form.id} answered ${result.status || response.status}${fields ? ` (${fields})` : ''}`);
    }
    return true;
  } finally {
    clearTimeout(timer);
  }
}

// Sends a lead. `form` is a form from src/data/leadForms.js; `values` holds
// that form's fields by their keys there (name, email, phone, company,
// message, position, file), plus:
// - label: what the team sees as the form's name ("Book a demo");
// - details: other answers, as [label, value] pairs, added to the message;
// - hubspot: 'demo', 'contact' or 'sample' to send it to that HubSpot form
//   as well (a sample also needs `doctype`, its automation type, and has
//   `sampleFile` once its document was saved to HubSpot: sampleUpload.js).
// Resolves { sent, test }: sent is true when Contact Form 7 or HubSpot took
// it. Never rejects.
export async function sendLead(form, { label, details = [], hubspot, doctype, sampleFile, ...values }) {
  if (!formsLive()) {
    console.info(`[test mode] "${label}" was not sent. It would go to Contact Form 7 form ${form.id}${hubspot ? ` and HubSpot (${hubspot})` : ''}.`);
    window.dispatchEvent(new CustomEvent(TEST_MODE_EVENT));
    return { sent: true, test: true };
  }

  const cf7Values = { ...values };
  if ('message' in form.fields) cf7Values.message = composeMessage(label, values.message, details);
  if ('time' in form.fields) cf7Values.time = new Date().toISOString();
  if ('page' in form.fields) cf7Values.page = window.location.href;

  const lead = { name: values.name, email: values.email, phone: values.phone, company: values.company, message: values.message };
  // HubSpot's ERP field takes the form's ERP answer ("ERP", "Your ERP").
  const erp = values.erp || details.find(([k, v]) => v && /\berp\b/i.test(k))?.[1] || '';
  // The HubSpot message (demo and sample): the visitor's own message, then
  // the form's other answers (volumes, automation type, the document's
  // name), as WordPress gets them.
  const message = [values.message?.trim(), ...details.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].filter(Boolean).join('\n');
  const demo = () => submitDemoRequest({ ...lead, erp, message });
  const sample = () => submitSampleRequest({ ...lead, erp, doctype, file: sampleFile, message });
  const toHubspot = { demo, contact: () => submitContactRequest(lead), sample }[hubspot];
  const [cf7, hs] = await Promise.allSettled([
    sendToCf7(form, cf7Values),
    toHubspot ? toHubspot() : Promise.resolve({ sent: false }),
  ]);
  if (cf7.status === 'rejected') console.warn(`"${label}" could not be sent to WordPress.`, cf7.reason);
  if (hs.status === 'rejected') console.warn(`"${label}" could not be sent to HubSpot.`, hs.reason);
  const sent = cf7.status === 'fulfilled' || (hs.status === 'fulfilled' && hs.value.sent);
  return { sent, test: false };
}
