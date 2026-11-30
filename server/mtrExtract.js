// The MTR extraction behind the "Try it" demo on /mtr-automation.
//
// The browser sends the visitor's work email and their file (base64); this
// checks both, gets a token from the extraction service (cached until it
// nearly expires), sends the file, and answers with only what the demo
// shows: the certificate fields, the chemistry and the mechanical results,
// each with its confidence where the service gives one.
//
// The credentials are read from the environment, never sent to the
// browser:
//   MTR_AUTH_URL, MTR_EXTRACT_URL, MTR_CLIENT, MTR_CLIENT_ID, MTR_CLIENT_SECRET
// Optional: MTR_CUST_ID (default STAR_TEST), MTR_CUST_ENV (default DEV),
// MTR_MODEL_ID (default 39).
//
// Framework-free: api/mtr-extract.js (Vercel) and the dev server in
// vite.config.js both call handleMtrExtract.

export const MAX_FILE_BYTES = 3 * 1024 * 1024; // keeps the request under hosting body limits
const TIMEOUT_MS = 110_000;
const RATE = { windowMs: 60 * 60 * 1000, perIp: 6, perEmail: 4 };

// Personal and throwaway mail providers; a work email is required.
const FREE_DOMAINS = new Set(
  `gmail.com googlemail.com yahoo.com yahoo.co.in yahoo.co.uk yahoo.ca ymail.com rocketmail.com hotmail.com hotmail.co.uk hotmail.ca
  outlook.com outlook.in live.com live.ca msn.com aol.com icloud.com me.com mac.com proton.me protonmail.com pm.me gmx.com gmx.net gmx.de
  mail.com zoho.com zohomail.com yandex.com yandex.ru mail.ru inbox.com rediffmail.com qq.com 163.com 126.com sina.com naver.com
  hey.com fastmail.com tutanota.com tuta.io web.de t-online.de orange.fr wanadoo.fr libero.it comcast.net verizon.net att.net
  sbcglobal.net bellsouth.net cox.net charter.net shaw.ca rogers.com sympatico.ca btinternet.com sky.com
  mailinator.com guerrillamail.com 10minutemail.com tempmail.com temp-mail.org yopmail.com trashmail.com getnada.com sharklasers.com
  dispostable.com maildrop.cc throwawaymail.com mintemail.com fakeinbox.com`.split(/\s+/).filter(Boolean)
);

const EMAIL_RE = /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i;

export function checkWorkEmail(raw) {
  const email = String(raw || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) return { ok: false, error: 'Enter a valid email address.' };
  const domain = email.split('@')[1];
  if (FREE_DOMAINS.has(domain)) return { ok: false, error: 'Use your work email. Personal addresses like Gmail or Outlook aren’t accepted.' };
  return { ok: true, email };
}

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

// ------------------------------------------------------------ token
let cached = { token: null, until: 0 };
async function token(env, fresh = false) {
  if (!fresh && cached.token && Date.now() < cached.until) return cached.token;
  const res = await fetch(env.MTR_AUTH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ client: env.MTR_CLIENT, client_id: env.MTR_CLIENT_ID, client_secret: env.MTR_CLIENT_SECRET }),
    signal: AbortSignal.timeout(15_000),
  });
  const json = await res.json().catch(() => ({}));
  const t = json?.data?.access_token;
  if (!res.ok || !t) throw new Error(`auth ${res.status}: ${json?.StatusMessage || 'no token'}`);
  const life = Number(json.data.expires_in) || 1800;
  cached = { token: t, until: Date.now() + (life - 120) * 1000 };
  return t;
}

// The service can send bare NaN or Infinity (Python's JSON), which
// JSON.parse refuses; they're read as null.
export function parseLoose(text) {
  try {
    return JSON.parse(text);
  } catch {
    try {
      return JSON.parse(text.replace(/([:[,]\s*)-?(?:NaN|Infinity)(?=\s*[,}\]])/g, '$1null'));
    } catch {
      return null;
    }
  }
}

async function extract(env, { base64, filename, email }) {
  const body = {
    base64,
    filename,
    doc_id: `web-${Date.now().toString(36)}`,
    mdl_id: Number(env.MTR_MODEL_ID) || 39,
    cust_id: env.MTR_CUST_ID || 'STAR_TEST',
    cust_env: env.MTR_CUST_ENV || 'DEV',
    reqNo: '1',
    enhanceDoc: false,
    expectedDocType: [],
    skipMismatchedPages: false,
    classifyDoc: true,
    ocrEngine: 'aws',
    validateTable: false,
    user_id: email,
  };
  const send = async (t) =>
    fetch(env.MTR_EXTRACT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  let res = await send(await token(env));
  if (res.status === 401 || res.status === 403) res = await send(await token(env, true));
  const json = parseLoose(await res.text());
  if (!res.ok || !json?.Status) throw new Error(`extract ${res.status}: ${json?.StatusMessage || 'no data'}`);
  return json;
}

// ------------------------------------------------------------ shaping
const ELEMENTS = {
  C: 'Carbon', MN: 'Manganese', P: 'Phosphorus', S: 'Sulfur', SI: 'Silicon', CR: 'Chromium', NI: 'Nickel', MO: 'Molybdenum',
  CU: 'Copper', N: 'Nitrogen', CO: 'Cobalt', V: 'Vanadium', NB: 'Niobium', CB: 'Columbium', TI: 'Titanium', AL: 'Aluminum',
  B: 'Boron', W: 'Tungsten', SN: 'Tin', CE: 'Carbon equivalent', CEQ: 'Carbon equivalent', PB: 'Lead', ZR: 'Zirconium', CA: 'Calcium',
  FE: 'Iron', AS: 'Arsenic', SB: 'Antimony', BI: 'Bismuth', TA: 'Tantalum', H: 'Hydrogen', O: 'Oxygen', ZN: 'Zinc', MG: 'Magnesium',
};
const ORDER = Object.keys(ELEMENTS);
const MECH = {
  MECH_YIELD: ['Yield strength', 'yield'],
  MECH_TENSILE: ['Tensile strength', 'tensile'],
  MECH_ELONGATION: ['Elongation', 'elongation'],
  MECH_RA: ['Reduction of area', 'reduction_of_area'],
  MECH_REDUCTION: ['Reduction of area', 'reduction_of_area'],
  MECH_HARDNESS: ['Hardness', 'hardness'],
  MECH_IMPACT: ['Impact', 'impact'],
  MECH_DFAR: ['DFARS compliant', 'dfars'],
  MECH_GRAIN: ['Grain size', 'grain_size'],
};
const CERT = [
  ['HEAT_NO', 'heat', 'Heat number', 'heat_number'],
  ['GRADE', 'grade', 'Grade', 'grade'],
  ['CERTIFICATE_NO', 'cert', 'Certificate no.', 'certificate_number'],
  ['MILL_NAME', 'mill', 'Mill', 'mill'],
  ['PO_NO', 'po', 'PO number', 'po_number'],
  ['DATE', 'date', 'Date', 'date'],
  ['COUNTRY_OF_MELT', 'melt', 'Country of melt', 'country_of_melt'],
  ['HEAT_TREATMENT', 'ht', 'Heat treatment', 'heat_treatment'],
];

const pct = (c) => (c == null || Number.isNaN(+c) ? null : Math.round(Math.max(0, Math.min(1, +c)) * 100));
const clean = (v) => String(v ?? '').replace(/[,;:]+\s*$/, '').replace(/\s+/g, ' ').trim();
const num = (v) => {
  const s = clean(v);
  if (!/^-?\.?\d/.test(s) || /[^\d.\-]/.test(s)) return null;
  const n = parseFloat(s);
  return Number.isFinite(n) ? n : null;
};
const tidyNum = (v) => (/^\.\d/.test(clean(v)) ? `0${clean(v)}` : clean(v));

// The best reading of each summary type: highest confidence with a value.
function bestOf(summary) {
  const best = {};
  for (const s of summary) {
    const value = clean(s.valueText);
    if (!value) continue;
    const conf = pct(s.boundaryBox?.confidence);
    const cur = best[s.type];
    if (!cur || (conf ?? 0) > (cur.conf ?? 0)) best[s.type] = { value, conf };
  }
  return best;
}

export function shape(raw, filename) {
  const pages = Array.isArray(raw?.data) ? raw.data : [];
  const summary = pages.flatMap((p) => p?.expenseData?.summary_info || []);
  const props = pages.flatMap((p) => p?.expenseData?.property || []);
  const best = bestOf(summary);
  const first = props[0] || {};

  // Certificate
  const cert = [];
  for (const [type, k, label, path] of CERT) {
    let hit = best[type];
    if (!hit && type === 'HEAT_NO' && first.heat_no) hit = { value: clean(first.heat_no), conf: null };
    if (!hit && type === 'GRADE' && first.prod_grd?.length) hit = { value: clean(first.prod_grd[0]), conf: null };
    if (hit) cert.push({ k, label, value: hit.value, conf: hit.conf, path: [path] });
  }
  const specs = [
    ...new Set(
      [...summary.filter((s) => s.type === 'DOC_STANDARD' && s.source === 'STANDARD_MATCHING').map((s) => clean(s.valueText)), ...(first.spec_stand || []).map(clean)].filter(
        (s) => /^(ASTM|ASME|AMS|EN|NACE|API|ISO|JIS|DIN|AISI|SAE)\s?[A-Z]{0,2}\s?\d/i.test(s) && s.length <= 18
      )
    ),
  ];
  const BODY = ['ASTM', 'ASME', 'EN', 'AMS', 'NACE', 'API', 'ISO'];
  const bodyRank = (x) => {
    const i = BODY.indexOf(x.split(/\s/)[0].toUpperCase());
    return i < 0 ? 99 : i;
  };
  specs.sort((a, b) => bodyRank(a) - bodyRank(b));
  if (specs.length) {
    const sc = summary.filter((s) => /STND|STD|DOC_STANDARD/.test(s.type)).map((s) => pct(s.boundaryBox?.confidence) ?? 0);
    cert.splice(1, 0, {
      k: 'spec',
      label: 'Specifications',
      value: specs.length > 2 ? `${specs[0]} +${specs.length - 1} more` : specs.join(', '),
      conf: sc.length ? Math.max(...sc) : null,
      path: ['specifications'],
      list: specs,
    });
  }

  // Chemistry: the property table, with the confidence of the matching
  // summary reading where there is one.
  const chemConf = {};
  for (const s of summary.filter((x) => x.type === 'CHEMICAL_ELEMENT')) {
    const el = clean(s.labelText).split(/[\s%(]/)[0].toUpperCase();
    const c = pct(s.boundaryBox?.confidence);
    if (el && c != null && (chemConf[el] == null || c > chemConf[el])) chemConf[el] = c;
  }
  const seenEl = new Set();
  const chem = [];
  for (const c of first.chem_arr || []) {
    const el = clean(c.chm_nm).toUpperCase();
    if (!el || seenEl.has(el) || !clean(c.chm_val)) continue;
    seenEl.add(el);
    const sym = el.length > 1 ? el[0] + el.slice(1).toLowerCase() : el;
    chem.push({
      k: `chem-${el}`,
      label: ELEMENTS[el] ? `${ELEMENTS[el]} (${sym})` : sym,
      value: tidyNum(c.chm_val),
      unit: clean(c.chm_unit) || '%',
      conf: chemConf[el] ?? null,
      path: ['chemistry_pct', sym],
      num: num(c.chm_val),
    });
  }
  chem.sort((a, b) => {
    const ia = ORDER.indexOf(a.path[1].toUpperCase());
    const ib = ORDER.indexOf(b.path[1].toUpperCase());
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  // Mechanical
  const seenM = new Set();
  const mech = [];
  for (const m of first.mech_arr || []) {
    const key = clean(m.parameter).toUpperCase();
    const [label, slug] = MECH[key] || [clean(m.parameter).replace(/^MECH_/, '').replace(/_/g, ' ').toLowerCase().replace(/^./, (x) => x.toUpperCase()), clean(m.parameter).replace(/^MECH_/, '').toLowerCase()];
    const id = `${slug}-${clean(m.dir)}`;
    if (!clean(m.result) || seenM.has(id)) continue;
    seenM.add(id);
    const unit = clean(m.uom);
    mech.push({
      k: `mech-${id}`,
      label: m.dir && m.dir !== 'L' ? `${label} (${m.dir})` : label,
      value: tidyNum(m.result),
      unit: unit ? unit.toLowerCase() === 'ksi' ? 'ksi' : unit : undefined,
      conf: null,
      path: ['mechanical', unit ? `${slug}_${unit === '%' ? 'pct' : unit.toLowerCase().replace(/[^a-z]/g, '')}` : slug],
      num: num(m.result),
    });
  }

  const mechOrder = Object.values(MECH).map(([, slug]) => slug);
  const rank = (f) => {
    const i = mechOrder.indexOf(f.k.replace(/^mech-/, '').replace(/-[^-]*$/, ''));
    return i < 0 ? 99 : i;
  };
  mech.sort((a, b) => rank(a) - rank(b));

  const groups = [
    { title: 'Certificate', fields: cert },
    { title: 'Chemical composition', fields: chem },
    { title: 'Mechanical properties', fields: mech },
  ].filter((g) => g.fields.length);

  return {
    filename,
    pages: pages.length,
    classification: pages[0]?.document_classification || null,
    seconds: Math.round(Number(raw?.duration_seconds) || 0),
    groups,
  };
}

// ------------------------------------------------------------ handler
// Returns { status, body } for the adapter to send.
export async function handleMtrExtract({ body, ip, env }) {
  if (!env.MTR_AUTH_URL || !env.MTR_EXTRACT_URL || !env.MTR_CLIENT_ID || !env.MTR_CLIENT_SECRET) {
    return { status: 503, body: { ok: false, error: 'Live extraction isn’t set up on this server yet.' } };
  }
  const who = checkWorkEmail(body?.email);
  if (!who.ok) return { status: 400, body: { ok: false, error: who.error, field: 'email' } };

  const filename = clean(body?.filename).slice(0, 120) || 'document.pdf';
  if (!/\.(pdf|jpe?g|png)$/i.test(filename)) return { status: 400, body: { ok: false, error: 'Use a PDF, JPG or PNG file.' } };
  const base64 = String(body?.base64 || '').replace(/^data:[^,]+,/, '');
  if (!base64 || !/^[A-Za-z0-9+/=\s]+$/.test(base64)) return { status: 400, body: { ok: false, error: 'The file didn’t come through. Try again.' } };
  if (base64.length * 0.75 > MAX_FILE_BYTES) return { status: 413, body: { ok: false, error: 'That file is over 3 MB.' } };

  if (limited(`ip:${ip || 'unknown'}`, RATE.perIp) || limited(`em:${who.email}`, RATE.perEmail)) {
    return { status: 429, body: { ok: false, error: 'You’ve tried a few files already. Give it an hour, or book a proof review.' } };
  }

  try {
    const raw = await extract(env, { base64, filename, email: who.email });
    const out = shape(raw, filename);
    if (!out.groups.length) {
      return { status: 422, body: { ok: false, error: 'No MTR values were found in that file. Is it a mill test report?' } };
    }
    return { status: 200, body: { ok: true, ...out } };
  } catch (err) {
    const timeout = err?.name === 'TimeoutError' || err?.name === 'AbortError';
    console.error('[mtr-extract]', timeout ? 'timeout' : err?.message);
    return {
      status: timeout ? 504 : 502,
      body: { ok: false, error: timeout ? 'Reading took too long this time. Try again, or try a smaller file.' : 'We couldn’t read that file just now. Try again in a minute.' },
    };
  }
}
