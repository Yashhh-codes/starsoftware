import { CONTACT_FORM_ID, HUBSPOT_FORM_ID, HUBSPOT_PORTAL_ID, HUBSPOT_SENDS_PHONE, SAMPLE_FORM_ID, SAMPLE_TYPES } from '../data/demo';

const TIMEOUT_MS = 8000;

// "Ada Lovelace King" -> first name "Ada", last name "Lovelace King".
export function splitName(name) {
  const [first = '', ...rest] = name.trim().split(/\s+/);
  return { first, last: rest.join(' ') };
}

const contact = (field, value) => ({ objectTypeId: '0-1', name: field, value });

// Sends fields to a HubSpot form through its submission API (no key needed).
// Resolves { sent: false } when the form has no ID yet; rejects if HubSpot
// refuses or doesn't answer in time.
async function submitForm(formId, fields) {
  if (!HUBSPOT_PORTAL_ID || !formId) return { sent: false };

  // HubSpot's visitor cookie, when its tracking code is on the site, ties
  // the request to the visitor's earlier page views.
  const hutk = document.cookie.match(/(?:^|;\s*)hubspotutk=([^;]+)/)?.[1];
  const context = { pageUri: window.location.href, pageName: document.title, ...(hutk ? { hutk } : {}) };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${formId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields, context }),
      signal: controller.signal,
    });
    if (!response.ok) throw Object.assign(new Error(`HubSpot answered ${response.status}`), { status: response.status });
    return { sent: true };
  } finally {
    clearTimeout(timer);
  }
}

const nameFields = (name) => {
  const { first, last } = splitName(name);
  return [contact('firstname', first), ...(last ? [contact('lastname', last)] : [])];
};

// Company and ERP, when the visitor gave them (both forms have the fields,
// not required: erp is the team's own "ERP" contact property).
const extras = ({ company, erp }) => [
  ...(company ? [contact('company', company)] : []),
  ...(erp ? [contact('erp', erp)] : []),
];

// A demo request: name, email, (once the HubSpot form has the field, see
// HUBSPOT_SENDS_PHONE) the phone number, company, ERP and message.
export function submitDemoRequest({ name, email, phone, company, erp, message }) {
  const fields = [...nameFields(name), contact('email', email), ...extras({ company, erp })];
  if (HUBSPOT_SENDS_PHONE && phone) fields.push(contact('phone', phone));
  if (message) fields.push(contact('message', message));
  return submitForm(HUBSPOT_FORM_ID, fields);
}

// A "Talk to us" message, to its own HubSpot form once it has an ID.
export function submitContactRequest({ name, email, phone, company, message }) {
  return submitForm(CONTACT_FORM_ID, [
    ...nameFields(name),
    contact('email', email),
    contact('phone', phone),
    contact('company', company),
    contact('message', message),
  ]);
}

// A "Send a sample" request. The automation type must be one of the HubSpot
// form's choices; any other (a page's own type, such as sales orders) goes
// as "Other", and the message still names it. `file`, once the sample was
// saved to HubSpot (src/utils/sampleUpload.js), fills the form's file field
// (sample_document); if HubSpot won't take it there, the request goes again
// without it, and the message still says where the file is.
export async function submitSampleRequest({ name, email, company, erp, message, doctype, file }) {
  const fields = [...nameFields(name), contact('email', email), ...extras({ company, erp })];
  if (message) fields.push(contact('message', message));
  if (doctype) fields.push(contact('document_automation', SAMPLE_TYPES.includes(doctype) ? doctype : 'Other'));
  if (!file?.url) return submitForm(SAMPLE_FORM_ID, fields);
  try {
    return await submitForm(SAMPLE_FORM_ID, [...fields, contact('sample_document', file.url)]);
  } catch (error) {
    if (error.status !== 400) throw error;
    return submitForm(SAMPLE_FORM_ID, fields);
  }
}
