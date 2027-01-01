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

// A mill certificate's own type (EN 10204 2.2, 3.1, 3.2), as opposed to the
// material's specification.
const CERT_TYPE = /^EN\s?10204\b/i;
const unitOf = (u) => {
  const s = clean(u);
  if (!s) return undefined;
  if (/^ksi$/i.test(s)) return 'ksi';
  if (/^mpa$/i.test(s)) return 'MPa';
  return s;
};
// OCR often reads "lb" as "Ib".
const tidyText = (v) => clean(v).replace(/\bIbs?\b/g, (m) => m.replace('I', 'l'));
// A reading can run on into the next label on the line ("6 pcs Weight: 35,280
// lb"): it's cut there, since that next value is read on its own.
const partsOf = (v) => tidyText(v).split(/\s+(?=[A-Z][A-Za-z.]*(?:\s[A-Za-z.]+){0,2}\s?:\s)/);
const ownPart = (v) => partsOf(v)[0];
const norm = (v) => clean(v).toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim();
const slugOf = (v) => clean(v).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
const ACRONYM = new Set(['ASTM', 'ASME', 'AMS', 'NACE', 'ISO', 'IEC', 'EN', 'UNS', 'PO', 'ID', 'DFARS', 'DFAR', 'API', 'AWS', 'SAE', 'AISI', 'RoHS', 'COA', 'MTR', 'HT']);
const WORDS = { PROD: 'product', PRD: 'product', INFO: 'description', NM: 'name', STND: 'standard', STD: 'standard', NO: 'no.', NUM: 'no.', DESC: 'description', QTY: 'quantity', WGT: 'weight', PCS: 'pieces', CERT: 'certificate', DOC: 'document', MECH: '', CHEM: 'chemistry' };
const LABELS = { MECH_GRAIN: 'Grain size', MECH_DFAR: 'DFARS compliant', MILL_ORDER_NO: 'Mill order no.', CUSTOMER_NO: 'Customer no.', PROD_SPECIFICATION: 'Product specification', DOC_STANDARD: 'Document standard', OTHER: 'Other' };
// "PROD_SPECIFICATION" -> "Product specification"; "REMARKS" -> "Remarks".
const labelOf = (type) => {
  const t = clean(type);
  if (LABELS[t.toUpperCase()]) return LABELS[t.toUpperCase()];
  const words = t.split(/[_\s]+/).filter(Boolean).map((w) => {
    const up = w.toUpperCase();
    if (ACRONYM.has(up) || [...ACRONYM].includes(w)) return [...ACRONYM].find((a) => a.toUpperCase() === up) || up;
    if (up in WORDS) return WORDS[up];
    return w.toLowerCase();
  }).filter(Boolean);
  const s = words.join(' ');
  return s ? s[0].toUpperCase() + s.slice(1) : 'Other';
};
// A limit from a min and a max ("0" or empty means none).
const limitOf = (min, max) => {
  const lo = num(min) ? tidyNum(min) : null;
  const hi = num(max) ? tidyNum(max) : null;
  return lo && hi ? `${lo}–${hi}` : hi ? `≤ ${hi}` : lo ? `≥ ${lo}` : undefined;
};
// Position, ids and other bookkeeping the service sends with each value.
const SKIP_KEY = /(^|_)(cell_id|identifier|id)$|^(left|top|width|height|geometry|polygon|confidence|source)$/i;
// A table cell holding a unit rather than a value ("KSI", "%", "No.", "% 4D").
const UNIT_CELL = /^(ksi|mpa|psi|%|hr[bc]|hb|hv|bhn|no\.?|ft[-\s]?lbs?|j|joules?|in|mm|lbs?|kgs?|°?[fc])(?=\s|$|\d)/i;
const unitLike = (v) => UNIT_CELL.test(clean(v)) || !/\d/.test(clean(v));
// A column naming the item a row belongs to (a product, coil or heat).
const ID_COL = /\b(product|coil|heat|lot|piece|item|sample|tag)\s*(id|no\.?|#|number)?\b|^id$/i;
// A column holding a heat number ("Heat No.", "Material Heat No.").
const HEAT_COL = /\bheat\s*(identification\s*)?(no\b|number|num\b|id\b|#)|^heat$/i;
// A result in words, rather than a number.
const WORD_RESULT = /^(pass(ed)?|fail(ed)?|ok|yes|accept(ed|able)?|satisfactory|conforms?|complies|nil|none|free)$/i;

// A chemistry column can be printed at 10, 100 or 1,000 times its weight %,
// with the multiplier under the element ("Mn × 100", "P 1/1000", "S 10-3").
const MULT = (text) => {
  const s = clean(text);
  const pow = /10\s*(?:\^|\*\*)?\s*[-−–⁻]\s*([1-4¹²³⁴])(?!\d)/.exec(s);
  if (pow) return 10 ** ('¹²³⁴'.indexOf(pow[1]) + 1 || Number(pow[1]));
  const m = /(?:\b1\s*\/|(?<!ma)[x×✕*])\s*(10{1,4})(?![\d.])/i.exec(s) || /^(?:[A-Z][a-z]?\s+)?(10{1,4})$/.exec(s);
  if (m) return Number(m[1]);
  const dec = /(?:^|[\sx×✕*])0?\.(0{0,3})1(?!\d)/i.exec(s);
  return dec && /[x×✕*]/i.test(s) ? 10 ** (dec[1].length + 1) : null;
};
// "135" printed at × 100 is 1.35: the point is moved, so no digit changes.
function unscale(text, scale) {
  const m = /^(-?)(\d*)\.?(\d*)$/.exec(clean(text));
  if (!m || !scale) return null;
  const places = Math.round(Math.log10(scale));
  const int = m[2].padStart(places + 1, '0');
  return `${m[1]}${int.slice(0, -places).replace(/^0+(?=\d)/, '')}.${int.slice(-places)}${m[3]}`;
}

// Words that only ever name a field. A reading made of nothing else ("Customer
// Name", "Certificate No.", "Year") is a label with an empty box, not a value.
const LABEL_WORDS = new Set('customer customers purchaser buyer supplier name names certificate cert no nos number date month day year m d y of issue order control job heat lot contract invoice specification product size quantity address tel fax signature country melt'.split(' '));
const labelOnly = (v) => {
  const words = clean(v).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ');
  return Boolean(words[0]) && words.every((w) => LABEL_WORDS.has(w));
};

// The tables as the service read them, every row, with each cell's reading
// confidence; a row of units is kept apart, as the columns' units.
function tablesOf(raw) {
  const seen = new Map();
  return raw.map((t, i) => {
    const heads = (t.header_cell?.length ? t.header_cell : t.full_header_cell || []).slice().sort((a, b) => a.col_position - b.col_position);
    const full = new Map((t.full_header_cell || []).map((h) => [h.col_position, clean(h.value_text || h.header_blob)]));
    const cols = heads.map((h) => {
      const label = clean(h.value_text || h.header_blob);
      const other = [full.get(h.col_position), clean(h.header_blob)].filter((x) => x && norm(x) !== norm(label));
      const type = clean(h.column_typ).toUpperCase();
      const scale = type === 'CHEMICAL_ELEMENT' ? [h.header_blob, h.value_text, ...(t.full_header_cell || []).filter((x) => x.col_position === h.col_position).map((x) => x.value_text || x.header_blob)].map(MULT).find(Boolean) : undefined;
      // Not another reading: the multiplier itself, or the heading repeated.
      const again = (x) => (scale && MULT(x) === scale) || norm(x).split(norm(label)).join('').trim() === '';
      return { col: h.col_position, label, type, unit: unitOf(h.column_unit), alt: [...new Set(other)].filter((x) => !again(x)), scale };
    });
    const byRow = new Map();
    for (const c of t.row_cell || []) {
      if (!byRow.has(c.row_position)) byRow.set(c.row_position, new Map());
      const conf = c.text_confidence == null ? null : pct(c.text_confidence > 1 ? c.text_confidence / 100 : c.text_confidence);
      byRow.get(c.row_position).set(c.col_position, { value: tidyText(c.value_text), conf });
    }
    const colIds = cols.length ? cols.map((c) => c.col) : [...new Set((t.row_cell || []).map((c) => c.col_position))].sort((a, b) => a - b);
    let rows = [...byRow.keys()].sort((a, b) => a - b).map((r) => colIds.map((c) => byRow.get(r).get(c) || { value: '', conf: null }));
    // A row of multipliers read as a row of values rather than as headings.
    const chemAt = cols.map((c, ci) => (c.type === 'CHEMICAL_ELEMENT' ? ci : -1)).filter((ci) => ci >= 0);
    for (const r of rows) {
      const cells = chemAt.filter((ci) => r[ci]?.value);
      if (cells.length >= 3 && rows.length > 1 && cells.every((ci) => MULT(r[ci].value))) for (const ci of cells) cols[ci].scale ??= MULT(r[ci].value);
    }
    // A row of units under the headings.
    let units = null;
    const filled = (r) => r.filter((c) => c.value);
    const ui = rows.findIndex((r) => filled(r).length >= 2 && filled(r).every((c) => unitLike(c.value)) && rows.some((o) => o !== r && filled(o).some((c) => /\d/.test(c.value))));
    if (ui >= 0) {
      units = rows[ui].map((c) => c.value);
      rows = rows.filter((_, ri) => ri !== ui);
      cols.forEach((c, ci) => {
        const m = UNIT_CELL.exec(units[ci] || '');
        if (!c.unit && m && !/^no\.?$/i.test(m[0])) c.unit = unitOf(m[0]);
        const rest = m ? clean(units[ci].slice(m[0].length)) : '';
        if (rest && /\d/.test(rest)) c.note = rest; // "% 4D": elongation over 4 diameters
      });
    }
    const kind = cols.some((c) => c.type === 'CHEMICAL_ELEMENT') ? 'chem' : cols.some((c) => c.type.startsWith('MECH_')) ? 'mech' : 'items';
    // A weight unit on a column that isn't a weight is a misread: dropped.
    for (const c of cols) if (c.unit && /^(lbs?|kgs?)$/i.test(c.unit) && c.type !== 'WEIGHT' && !/weight|wt/i.test(c.label)) c.unit = undefined;
    const sig = JSON.stringify([cols.map((c) => c.label), rows.map((r) => r.map((c) => c.value))]);
    if (seen.has(sig)) {
      // The same table read again on another page: one copy, keeping any
      // other reading of its headings.
      const kept = seen.get(sig);
      kept.cols.forEach((c, ci) => {
        for (const a of cols[ci]?.alt || []) if (!c.alt.some((x) => norm(x) === norm(a))) c.alt.push(a);
      });
      return null;
    }
    const table = { id: heads[0]?.table_identifier || (t.row_cell || [])[0]?.table_identifier || `t${i}`, kind, cols, units, rows };
    seen.set(sig, table);
    return table;
  }).filter((t) => t && t.rows.length);
}

// Any other record the service returns (impact tests, heat treatment, COA
// results): each named value, without the bookkeeping.
function looseFields(list, prefix, kprefix) {
  const out = [];
  list.forEach((obj, i) => {
    if (!obj || typeof obj !== 'object') return;
    for (const [key, v] of Object.entries(obj)) {
      if (SKIP_KEY.test(key) || v == null || typeof v === 'object') continue;
      const value = tidyText(v);
      if (!value) continue;
      out.push({ k: `${kprefix}-${i}-${key}`, label: `${labelOf(key)}${list.length > 1 ? ` (${i + 1})` : ''}`, value, conf: null, path: [prefix, String(i + 1), key] });
    }
  });
  return out;
}

// The same list as a table (a column per key, a row per entry) once it is long
// enough to read as one: 24 coils with their weights are rows, not 144 boxes.
const TABLE_FROM = 3;
function rowsTable(list) {
  const rows = list.filter((o) => o && typeof o === 'object');
  if (rows.length < TABLE_FROM) return null;
  const text = (o, key) => (o[key] == null || typeof o[key] === 'object' ? '' : tidyText(o[key]));
  const keys = [...new Set(rows.flatMap((o) => Object.keys(o)))].filter((key) => !SKIP_KEY.test(key) && rows.some((o) => text(o, key)));
  if (keys.length < 2) return null;
  // What the row is about first (coil, heat), then its values.
  keys.sort((a, b) => Number(/coil|heat/i.test(b)) - Number(/coil|heat/i.test(a)));
  return { cols: keys.map((key) => ({ label: labelOf(key) })), rows: rows.filter((o) => keys.some((key) => text(o, key))).map((o) => keys.map((key) => ({ value: text(o, key) }))) };
}

// Standards named in a reading: "ASTM A193/20 CL 1", "AMS 5639/J, AMS 5647/K",
// "ISO/IEC 17025", "AMS-QQS-763/D".
const STD_RE = /\b(ASTM|ASME|AMS|NACE|EN|ISO(?:\/IEC)?|API|AWS|SAE|AISI|DIN|JIS|BS|MIL|ASNT)[\s-]*([A-Z]{0,4}[\s-]?\d[\dA-Z.-]*)(?:\s*\/\s*([A-Z0-9]{1,6}(?:-\d{2,4})?[a-z]?)(?![\w]))?((?:\s+(?:CL|CLASS|GR|GRADE|TYPE|TP)\.?(?:\s*[A-Z0-9][\w-]*)?)*)/gi;
function standardsIn(text) {
  const out = [];
  for (const m of String(text || '').matchAll(STD_RE)) {
    const body = m[1].toUpperCase();
    const code = m[2].toUpperCase().replace(/\s+/g, ' ').replace(/-$/, '');
    if (/^(STANDARD|STND)/.test(code)) continue;
    const extra = clean(m[4]).replace(/\s+(GR|GRADE)$/i, '').toUpperCase();
    out.push({ body, code, rev: m[3] || '', extra });
  }
  return out;
}

const PARTY = /ADDRESS|CUSTOMER|SHIP|SOLD|BILL|VENDOR|SUPPLIER|COMPANY|MILL_ORDER|ORDER_NO|CONSIGNEE|PURCHASER/i;
const TEST = /GRAIN|CORROS|REDUCTION|HEAT[_\s]?TREAT|PRAC|REMARK|EXTRA|COMPL|DFAR|ROHS|IGC|INTERGRAN|MACRO|MICRO|ULTRASON|HARDN|BEND|FLATTEN|HYDRO|PMI|RADIOG|MERCURY|MELT|FERRITE|IMPACT|CHARPY|INCLUSION/i;
const MONTH = 'jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec';
const COUNTRY = /^([A-Z]{2})\s?\(([^)]+)\)\.?$/;

export function shape(raw, filename) {
  const pages = Array.isArray(raw?.data) ? raw.data : [];
  const ex = (key) => pages.flatMap((p) => (Array.isArray(p?.expenseData?.[key]) ? p.expenseData[key] : []));
  const summary = ex('summary_info').filter((s) => !labelOnly(s.valueText));
  const props = ex('property');
  const tables = tablesOf(ex('table_info'));
  const best = bestOf(summary);
  const lines = pages.flatMap((p, pi) => (p?.expenseData?.textract_info || []).filter((b) => b.BlockType === 'LINE' && clean(b.Text)).map((b) => ({ text: clean(b.Text), conf: b.Confidence == null ? null : Math.round(b.Confidence), box: b.Geometry?.BoundingBox, page: pi })));
  // The value printed under a label, where the label stands alone on its line
  // ("Control No." with "67-6928-014" below it, in the same column).
  const under = (label, want = /\d/) => {
    for (const l of lines) {
      if (!l.box || !label.test(l.text)) continue;
      const below = lines.filter((o) => o.page === l.page && o.box && o.box.Top > l.box.Top && o.box.Top - l.box.Top < l.box.Height * 3.6 && Math.abs(o.box.Left - l.box.Left) < 0.02).sort((a, b) => a.box.Top - b.box.Top);
      for (const o of below) {
        if (labelOnly(o.text) || /\b(No|Date)\b\.?/i.test(o.text)) break;
        if (want.test(o.text)) return { value: o.text, conf: o.conf };
      }
    }
    return null;
  };
  const shown = []; // every value put on screen, so a reading is listed once
  const used = new Set(); // summary readings already placed
  const paths = new Set();
  const uniq = (path) => {
    let p = path;
    for (let n = 2; paths.has(p.join('.')); n += 1) p = [...path.slice(0, -1), `${path[path.length - 1]}_${n}`];
    paths.add(p.join('.'));
    return p;
  };
  // A group from a list of entries: every value a field, and the list as a
  // table when it is a long one.
  const loose = (title, list, prefix, kprefix) => {
    const fields = looseFields(list, prefix, kprefix).map(field);
    const table = rowsTable(list);
    return { kind: 'more', title, fields, tables: table ? [table] : undefined };
  };
  const field = (f) => {
    shown.push(norm(f.value));
    return { ...f, path: uniq(f.path) };
  };
  const take = (type) => {
    for (const s of summary) if (s.type === type) used.add(s);
    return best[type];
  };
  const unitValues = new Set(tables.flatMap((t) => (t.units || []).map(norm)).filter(Boolean));
  const cellConf = (type, value) => {
    for (const t of tables) {
      const ci = t.cols.findIndex((c) => c.type === type || norm(c.label).split(' ')[0] === norm(type));
      if (ci < 0) continue;
      const hit = t.rows.map((r) => r[ci]).find((c) => c && (tidyNum(c.value) === tidyNum(value) || (num(value) != null && num(c.value) === num(value))));
      if (hit) return hit.conf;
    }
    return null;
  };

  // The heats: the service can split one heat over several property blocks
  // and pages, and a certificate can carry several heats. Blocks are joined
  // per heat.
  const heats = new Map();
  for (const p of props) {
    const h = clean(p.heat_no) || '—';
    if (!heats.has(h)) heats.set(h, []);
    heats.get(h).push(p);
  }
  const heatList = [...heats.keys()];
  const many = heatList.filter((h) => h !== '—').length > 1;
  const allOf = (blocks, key) => blocks.flatMap((p) => (Array.isArray(p[key]) ? p[key] : []));

  // A certificate can print two numbers called a heat: the material's own
  // ("Material Heat No.") and a maker's number with heat only in its brackets
  // ("MFG No. (Heat Identification No.)"). When the service returns the maker's
  // number, the material's leads and the maker's is kept beside it, under the
  // name the certificate gives it.
  const heatCols = tables.flatMap((t) => t.cols.flatMap((c, ci) => {
    if (!HEAT_COL.test(c.label)) return [];
    const cells = t.rows.map((r) => r[ci]).filter((x) => /\d/.test(x?.value || ''));
    return cells.length ? [{ label: c.label, own: HEAT_COL.test(c.label.replace(/\([^)]*\)?/g, ' ')), cells }] : [];
  }));
  const heatFrom = (hit) => {
    const has = (c) => c.cells.some((x) => norm(x.value) === norm(hit.value));
    const maker = heatCols.find((c) => !c.own && has(c));
    const own = heatCols.filter((c) => c.own);
    if (!maker || !own.length || own.some(has)) return null;
    const cells = own.flatMap((c) => c.cells);
    const confs = cells.map((x) => x.conf).filter((x) => x != null);
    return { heat: { value: [...new Set(cells.map((x) => clean(x.value)))].join(', '), conf: confs.length ? Math.min(...confs) : null }, maker };
  };

  // Readings put on screen without the part that isn't theirs: not listed again.
  const handled = new Set();
  const trimmed = (type, value) => {
    for (const s of summary) if (s.type === type && clean(s.valueText) === value) handled.add(s);
  };

  // ---- Certificate
  const cert = [];
  for (const [type, k, label, path] of CERT) {
    let hit = take(type);
    if (!hit && type === 'HEAT_NO' && heatList[0] && heatList[0] !== '—') hit = { value: many ? heatList.join(', ') : heatList[0], conf: null };
    if (!hit && type === 'HEAT_NO') {
      const own = heatCols.find((c) => c.own) || heatCols[0];
      if (own) hit = { value: [...new Set(own.cells.map((x) => clean(x.value)))].join(', '), conf: own.cells[0].conf };
    }
    // The certificate's number and type stand together on some certificates.
    if (hit && type === 'CERTIFICATE_NO') {
      const value = clean(hit.value.replace(/\s+EN\s?10204\b.*$/i, ''));
      if (value !== hit.value) trimmed(type, hit.value);
      hit = { ...hit, value };
    }
    if (type === 'DATE') {
      const no = cert.find((f) => f.k === 'cert')?.value;
      if (hit && no && hit.value.includes(no) && hit.value !== no) {
        trimmed(type, hit.value);
        hit = { ...hit, value: clean(hit.value.replace(no, ' ')) };
      }
      // A date read without its month ("1, 2026") is completed from the page.
      const part = hit && /^(\d{1,2})\s*,\s*(\d{4})$/.exec(hit.value);
      if (part) {
        const re = new RegExp(`\\b(?:${MONTH})[a-z]*\\.?\\s*${part[1]}\\s*,\\s*${part[2]}\\b`, 'i');
        const full = lines.map((l) => ({ m: re.exec(l.text), conf: l.conf })).find((x) => x.m);
        hit = full ? { value: full.m[0], conf: full.conf } : { ...hit, conf: Math.min(hit.conf ?? 0, 50) };
      }
      if (!hit) hit = under(/^date\b/i, new RegExp(`^(?:${MONTH})[a-z]*\\.?\\s*\\d{1,2}\\s*,\\s*\\d{4}$|^\\d{4}[-/.]\\d{1,2}[-/.]\\d{1,2}$|^\\d{1,2}[-/.]\\d{1,2}[-/.]\\d{4}$`, 'i'));
    }
    const two = type === 'HEAT_NO' && hit ? heatFrom(hit) : null;
    if (two) {
      cert.push(field({ k, label, value: two.heat.value, conf: two.heat.conf, path: [path] }));
      cert.push(field({ k: 'heatid', label: two.maker.label, value: hit.value, conf: hit.conf, path: [slugOf(two.maker.label)] }));
      continue;
    }
    if (type === 'GRADE') {
      // Every grade the service read ("304/304L", "UNS S30400/S30403").
      const fix = (g) => clean(g).replace(/^UNS\s?([A-Z])/i, 'UNS $1');
      const list = [];
      for (const g of [hit?.value, ...props.flatMap((p) => p.prod_grd || [])].map(fix).filter(Boolean)) {
        if (!list.some((x) => x.replace(/\s/g, '').toUpperCase() === g.replace(/\s/g, '').toUpperCase())) list.push(g);
      }
      if (!list.length) {
        // Read from the specification line ("ASTM A516/A516M-17 Grade 70").
        const line = summary.find((s) => /PROD_SPECIFICATION|OTHER/.test(s.type) && /\bGr(?:ade|\.)\s*[A-Z0-9]/i.test(s.valueText || ''));
        const m = line && /\bGr(?:ade|\.)\s*([A-Z0-9][A-Z0-9.\-/]*)/i.exec(line.valueText);
        if (m) list.push(m[1]);
      }
      if (!list.length) {
        // A grade column in the certificate's own table.
        for (const t of tables) {
          const ci = t.cols.findIndex((c) => /^(steel )?grade$/i.test(clean(c.label)));
          if (ci >= 0) for (const r of t.rows) if (clean(r[ci]?.value) && !list.includes(clean(r[ci].value))) list.push(clean(r[ci].value));
        }
      }
      if (!list.length) {
        // A stainless grade after its JIS standard ("JIS G 4304 SUS304").
        for (const s of summary) {
          const m = /\bJIS\b.*?\b(SUS\s?\d{3}[A-Z0-9]*)/i.exec(clean(s.valueText));
          if (m && !list.includes(m[1])) list.push(m[1]);
        }
      }
      if (list.length) {
        const sorted = [...list.filter((g) => !/^UNS/i.test(g)), ...list.filter((g) => /^UNS/i.test(g))];
        cert.push(field({ k, label, value: sorted.join(', '), list: sorted.length > 1 ? sorted : undefined, conf: hit?.conf ?? null, path: [path] }));
        sorted.forEach((g) => shown.push(norm(g)));
      }
      continue;
    }
    if (hit) cert.push(field({ k, label, value: ownPart(hit.value), conf: hit.conf, path: [path] }));
  }
  // The certificate's type: the most specific reading (3.1 over a bare EN 10204).
  const typeReadings = summary.filter((s) => CERT_TYPE.test(clean(s.valueText)));
  const types = [...typeReadings.map((s) => clean(s.valueText)), ...props.flatMap((p) => p.spec_stand || []).map(clean).filter((s) => CERT_TYPE.test(s))]
    .map((s) => s.replace(/\)+$/, '')).sort((a, b) => b.length - a.length);
  if (types.length) {
    typeReadings.forEach((s) => used.add(s));
    const tc = typeReadings.map((s) => pct(s.boundaryBox?.confidence) ?? 0);
    cert.push(field({ k: 'ctype', label: 'Certificate type', value: types[0], conf: tc.length ? Math.max(...tc) : null, path: ['certificate_type'] }));
  }
  const product = summary.find((s) => /^product/i.test(clean(s.labelText)) && /^OTHER$/.test(s.type) && clean(s.valueText));
  if (product) {
    used.add(product);
    const value = ownPart(product.valueText);
    if (value) cert.push(field({ k: 'product', label: 'Product', value, conf: pct(product.boundaryBox?.confidence), path: ['product'] }));
  }
  const ptype = [...new Set(props.flatMap((p) => p.prod_typ || []).map(clean).filter(Boolean))].join(', ');
  if (ptype && !shown.includes(norm(ptype))) cert.push(field({ k: 'ptype', label: 'Product type', value: ptype, conf: null, path: ['product_type'] }));
  for (const [type, k, label] of [['SIZE', 'size', 'Size'], ['QUANTITY', 'qty', 'Quantity'], ['WEIGHT', 'weight', 'Weight']]) {
    let hit = take(type);
    if (hit && type === 'SIZE' && hit.value.length >= 6) {
      // A size cut inside a word ("E (L) SUS304W" of "45E (L) SUS304W"): the
      // table has it whole.
      const cell = tables.flatMap((t) => t.rows.flat()).find((c) => c?.value && c.value.indexOf(hit.value) > 0 && /\w$/.test(c.value.slice(0, c.value.indexOf(hit.value))) && /^\w/.test(hit.value));
      if (cell) hit = { value: cell.value, conf: cell.conf };
    }
    if (hit) cert.push(field({ k, label, value: ownPart(hit.value), conf: hit.conf, path: [slugOf(label)] }));
  }
  const groups = [{ kind: 'cert', title: 'Certificate', fields: cert }];

  // ---- Standards: every standard named anywhere, once, with its revision
  // and class, scored by the best reading that names it.
  const std = new Map();
  const addStd = (s, conf) => {
    if (s.body === 'EN' && /^10204/.test(s.code)) return;
    const key = `${s.body} ${s.code}`;
    const cur = std.get(key) || { body: s.body, code: s.code, rev: '', revConf: -1, extra: new Set(), conf: null };
    if (s.rev && (conf ?? 0) >= cur.revConf) {
      cur.rev = s.rev;
      cur.revConf = conf ?? 0;
    }
    if (s.extra) cur.extra.add(s.extra.replace(/^CLASS/, 'CL'));
    if (conf != null && (cur.conf == null || conf > cur.conf)) cur.conf = conf;
    std.set(key, cur);
  };
  for (const s of summary) {
    if (!/STND|STD|STANDARD/.test(s.type)) continue;
    const found = standardsIn(s.valueText);
    if (!found.length) continue;
    used.add(s);
    found.forEach((x) => addStd(x, pct(s.boundaryBox?.confidence)));
  }
  // A standard named only in a specification line ("JIS G 4304 SUS304").
  for (const s of summary) {
    if (!/SPECIFICATION|^OTHER$/.test(s.type)) continue;
    for (const x of standardsIn(s.valueText)) if (x.body === 'JIS' && !std.has(`${x.body} ${x.code}`)) addStd(x, pct(s.boundaryBox?.confidence));
  }
  const oddSpecs = []; // entries the service sent that name no standard we can read
  for (const p of props) {
    for (const sp of p.spec_stand || []) {
      const found = standardsIn(sp);
      if (found.length) found.forEach((x) => addStd(x, null));
      else if (clean(sp) && !CERT_TYPE.test(clean(sp)) && !oddSpecs.includes(clean(sp))) oddSpecs.push(clean(sp));
    }
  }
  const BODY = ['ASTM', 'ASME', 'AMS', 'EN', 'NACE', 'API', 'ISO', 'ISO/IEC'];
  const bodyRank = (b) => (BODY.indexOf(b) < 0 ? 99 : BODY.indexOf(b));
  const stdFields = [...std.values()]
    .sort((a, b) => bodyRank(a.body) - bodyRank(b.body) || a.code.localeCompare(b.code, 'en', { numeric: true }))
    .map((s) => {
      const extra = [...s.extra].filter(Boolean).join(', ');
      const name = `${s.body} ${s.code}`;
      return field({ k: `std-${slugOf(name)}`, label: name, body: s.body, code: s.code, rev: s.rev || undefined, extra: extra || undefined, value: `${name}${s.rev ? `/${s.rev}` : ''}${extra ? ` ${extra}` : ''}`, conf: s.conf, path: ['standards', name] });
    });
  if (stdFields.length) groups.push({ kind: 'specs', title: 'Standards and specification ranges', fields: stdFields });

  // ---- Chemistry and mechanicals, per heat, with the spec limits where the
  // certificate gives them, and the confidence of the matching summary
  // reading or else of the table cell the value came from.
  const chemConf = {};
  for (const s of summary.filter((x) => x.type === 'CHEMICAL_ELEMENT')) {
    used.add(s);
    const el = clean(s.labelText).split(/[\s%(]/)[0].toUpperCase();
    const c = pct(s.boundaryBox?.confidence);
    if (el && c != null && (chemConf[el] == null || c > chemConf[el])) chemConf[el] = c;
  }
  const mechOrder = Object.values(MECH).map(([, slug]) => slug);
  const mechTables = tables.filter((t) => t.kind === 'mech');
  // The item each mechanical row is for, from the table's id column.
  const idsIn = (t) => {
    const ci = t.cols.findIndex((c) => ID_COL.test(c.label) && !c.type.startsWith('MECH_'));
    return ci < 0 ? [] : t.rows.map((r) => r[ci]?.value).filter((v) => v && /\d/.test(v));
  };
  const itemIds = [...new Set(mechTables.flatMap(idsIn))];
  const properId = (coil) => itemIds.find((i) => norm(i) === norm(coil)) || clean(coil);

  // How the certificate prints an element: the cell's own text, and the
  // multiplier of its column.
  const printedAs = (el, value) => {
    const found = tables.flatMap((t) => t.cols.flatMap((c, ci) => (c.type === 'CHEMICAL_ELEMENT' && /^[A-Za-z]{1,3}/.exec(c.label)?.[0].toUpperCase() === el ? [{ scale: c.scale, cell: t.rows.map((r) => r[ci]?.value).find((v) => v && num(v) === num(value)) }] : [])));
    const own = found.find((f) => f.cell);
    const scales = [...new Set(found.map((f) => f.scale))];
    return { scale: own ? own.scale : scales.length === 1 ? scales[0] : undefined, text: own?.cell || clean(value).replace(/\.0+$/, '') };
  };

  for (const h of heatList) {
    const blocks = heats.get(h);
    const suffix = many ? ` · Heat ${h}` : '';
    const base = many ? ['heats', h] : [];
    const kh = many ? `${slugOf(h)}-` : '';

    const seenEl = new Set();
    const chem = [];
    for (const c of allOf(blocks, 'chem_arr')) {
      const el = clean(c.chm_nm).toUpperCase();
      if (!el || !clean(c.chm_val) || seenEl.has(el)) continue;
      seenEl.add(el);
      const sym = el.length > 1 ? el[0] + el.slice(1).toLowerCase() : el;
      const at = printedAs(el, c.chm_val);
      const real = at.scale ? unscale(at.text, at.scale) : null;
      if (real) shown.push(norm(at.text));
      chem.push(field({
        k: `chem-${kh}${el}`,
        label: ELEMENTS[el] ? `${ELEMENTS[el]} (${sym})` : sym,
        value: real || tidyNum(c.chm_val),
        printed: real ? at.text : undefined,
        scale: real ? at.scale : undefined,
        unit: clean(c.chm_unit) || '%',
        limit: real ? limitOf(unscale(c.chm_min, at.scale), unscale(c.chm_max, at.scale)) : limitOf(c.chm_min, c.chm_max),
        conf: chemConf[el] ?? cellConf(el, c.chm_val),
        path: [...base, 'chemistry_pct', sym],
        num: num(real || c.chm_val),
      }));
    }
    // Weight % can't add up to more than 100, and a multiplier that was read
    // for some elements only leaves the others as printed: checked by a person.
    const inPct = chem.filter((f) => f.unit === '%');
    const over = inPct.reduce((sum, f) => sum + (f.num || 0), 0) > 101;
    const some = chem.some((f) => f.scale);
    if (over || some) for (const f of inPct) if (over || !f.scale) f.check = true;
    chem.sort((a, b) => {
      const ia = ORDER.indexOf(a.path[a.path.length - 1].replace(/_\d+$/, '').toUpperCase());
      const ib = ORDER.indexOf(b.path[b.path.length - 1].replace(/_\d+$/, '').toUpperCase());
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    if (chem.length) groups.push({ kind: 'chem', title: `Chemical composition${suffix}`, heat: many ? h : undefined, fields: chem });

    // One result per test, value and item: the same result read twice (with
    // and without its item, or on two pages) is listed once, and a unit read
    // as a value ("KSI", "% 4D") is left in the table.
    const results = [];
    for (const m of allOf(blocks, 'mech_arr')) {
      const key = clean(m.parameter).toUpperCase();
      const value = tidyNum(m.result);
      if (!value || unitValues.has(norm(value)) || !(/\d/.test(value) || WORD_RESULT.test(value))) continue;
      const coil = clean(m.coil_no);
      const dup = results.find((r) => r.key === key && r.value === value && clean(r.m.dir) === clean(m.dir));
      if (dup) {
        // The same result for another coil of the heat: one line, both coils.
        if (coil && !dup.coils.some((c) => norm(c) === norm(coil))) dup.coils.push(coil);
        continue;
      }
      results.push({ key, value, coils: coil ? [coil] : [], m });
    }
    const mech = [];
    for (const { key, value, coils, m } of results) {
      const coil = coils.map(properId).join(', ');
      const [label, slug] = MECH[key] || [labelOf(clean(m.parameter).replace(/^MECH_/, '')), slugOf(clean(m.parameter).replace(/^MECH_/, ''))];
      const unit = unitOf(m.uom);
      const col = mechTables.flatMap((t) => t.cols).find((c) => c.type === key);
      const sameTest = results.filter((r) => r.key === key).length > 1;
      mech.push(field({
        k: `mech-${kh}${slugOf(`${slug}-${m.dir}-${coil}-${value}`)}`,
        label: `${label}${col?.note ? ` (${col.note})` : ''}${m.dir && m.dir !== 'L' ? ` (${m.dir})` : ''}${sameTest && coil ? ` · ${coil}` : ''}`,
        value,
        unit,
        item: coil || undefined,
        limit: limitOf(m.min_val, m.max_val),
        conf: cellConf(key, m.result),
        path: [...base, 'mechanical', `${slug}${unit ? `_${unit === '%' ? 'pct' : unit.toLowerCase().replace(/[^a-z]/g, '')}` : ''}`],
        num: num(value),
        rank: mechOrder.indexOf(slug) < 0 ? 99 : mechOrder.indexOf(slug),
      }));
    }
    // Columns of the mechanical tables not in the results above: a test the
    // service didn't list (reduction of area), or one it doesn't name (a
    // Charpy impact test), every row.
    if (h === heatList[0]) {
      for (const t of mechTables) {
        const ids = idsIn(t);
        t.cols.forEach((c, ci) => {
          if (c.type === 'CHEMICAL_ELEMENT' || !c.label || (ID_COL.test(c.label) && !c.type.startsWith('MECH_'))) return;
          const named = c.type.startsWith('MECH_');
          const [lslug, llabel] = named && MECH[c.type] ? [MECH[c.type][1], MECH[c.type][0]] : [slugOf(c.label), null];
          t.rows.forEach((r, ri) => {
            const cell = r[ci];
            if (!cell?.value || !/\d/.test(cell.value) || unitValues.has(norm(cell.value))) return;
            if (named && mech.some((f) => f.value === tidyNum(cell.value) && f.path.join('.').includes(`mechanical.${lslug}`))) return;
            const [, name, unit] = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(c.label) || [null, llabel || c.label, c.unit];
            const id = ids[ri] && t.rows.length > 1 ? ids[ri] : undefined;
            mech.push(field({
              k: `mech-col-${slugOf(c.label)}-${ri}`,
              label: `${llabel || name}${c.note ? ` (${c.note})` : ''}${id && ids.length > 1 ? ` · ${id}` : ''}`,
              value: cell.value,
              unit: unit || c.unit,
              item: ids[ri],
              conf: cell.conf,
              path: [...base, 'mechanical', `${lslug}${c.unit === '%' ? '_pct' : ''}`],
              num: num(cell.value),
              rank: named && mechOrder.includes(lslug) ? mechOrder.indexOf(lslug) : 99,
            }));
          });
        });
      }
    }
    mech.sort((a, b) => a.rank - b.rank);
    mech.forEach((f) => delete f.rank);
    const items = [...new Set(mech.flatMap((f) => (f.item ? f.item.split(', ') : [])))];
    if (mech.length) groups.push({ kind: 'mech', title: `Mechanical properties${suffix}`, heat: many ? h : undefined, items, fields: mech });

    const own = many ? h : undefined;
    const impact = loose(`Impact tests${suffix}`, allOf(blocks, 'impact_arr'), many ? `impact_${slugOf(h)}` : 'impact', `imp-${kh}`);
    if (impact.fields.length) groups.push({ ...impact, heat: own });
    const ht = loose(`Heat treatment${suffix}`, allOf(blocks, 'ht_treat_arr'), many ? `heat_treatment_${slugOf(h)}` : 'heat_treatment', `ht-${kh}`);
    if (ht.fields.length) groups.push({ ...ht, heat: own });
  }

  // ---- Items: tables of products, sizes and weights, as tables.
  const itemTables = tables.filter((t) => t.kind === 'items');
  if (itemTables.length) groups.push({ kind: 'items', title: 'Product items', fields: [], tables: itemTables.map(({ cols, rows }) => ({ cols: cols.map(({ label, unit }) => ({ label, unit })), rows })) });

  // ---- Shipment: pieces and weights per heat and coil.
  // A coil and heat already in the pieces and weights isn't listed again.
  const pieces = ex('pre_rcpt_itm_info');
  const pair = (o) => `${norm(o.coil_no)}|${norm(o.heat_no)}`;
  const listed = new Set(pieces.map(pair));
  const ship = loose('Shipment', pieces, 'shipment', 'ship');
  const coils = loose('Coils', ex('coil_agnst_heat').filter((c) => clean(c.coil_no) && !listed.has(pair(c))), 'coils', 'coil');
  if (ship.fields.length) groups.push(ship);
  if (coils.fields.length) groups.push(coils);
  for (const [key, title] of [['prodVal_agnst_heat', 'Product values'], ['coa_result', 'COA results']]) {
    const g = loose(title, ex(key), slugOf(title), slugOf(key));
    if (g.fields.length) groups.push(g);
  }
  // Anything else the service sends, now or later, shown under its own name
  // rather than left out.
  const KNOWN = new Set(['coa_result', 'coil_agnst_heat', 'pre_rcpt_itm_info', 'prodVal_agnst_heat', 'property', 'summary_info', 'table_info', 'textract_info']);
  const extraKeys = [...new Set(pages.flatMap((p) => Object.keys(p?.expenseData || {})).filter((k) => !KNOWN.has(k)))];
  for (const key of extraKeys) {
    const vals = pages.map((p) => p.expenseData[key]).filter((v) => v != null && v !== '');
    const list = vals.flatMap((v) => (Array.isArray(v) ? v : [v])).map((v) => (v && typeof v === 'object' ? v : { value: v }));
    const g = loose(labelOf(key), list, slugOf(key), `x-${slugOf(key)}`);
    if (g.fields.length) groups.push(g);
  }
  const PROP_KNOWN = new Set(['chem_arr', 'mech_arr', 'impact_arr', 'ht_treat_arr', 'prod_grd', 'prod_typ', 'spec_stand', 'heat_no', 'heat_cell_id']);
  // Single values (coil, product, thickness) make one entry per block; lists
  // are kept under their own key.
  const propRows = [];
  const propLists = [];
  for (const p of props) {
    const row = {};
    for (const [key, v] of Object.entries(p)) {
      if (PROP_KNOWN.has(key) || SKIP_KEY.test(key) || v == null || v === '') continue;
      if (typeof v !== 'object') row[key] = v;
      else propLists.push([key, (Array.isArray(v) ? v : [v]).map((x) => (x && typeof x === 'object' ? x : { [key]: x }))]);
    }
    if (Object.keys(row).length) propRows.push(row);
  }
  const details = loose('Product details', propRows, 'product_details', 'px');
  if (details.fields.length) groups.push(details);
  propLists.forEach(([key, list], i) => {
    const g = loose(labelOf(key), list, slugOf(key), `pl-${i}`);
    const same = groups.find((x) => x.title === g.title && x.kind === 'more');
    if (!g.fields.length) return;
    if (same) {
      same.fields.push(...g.fields);
      same.tables = undefined;
    } else groups.push(g);
  });

  // ---- Every other reading, sorted: parties and references, tests and
  // compliance, countries named, the rest, and unclear fragments. A reading
  // whose value is already on screen (whole, or inside a longer value) is
  // listed once.
  const parties = [];
  const tests = [];
  const countries = [];
  const other = [];
  const unclear = [];
  // Numbers printed under their own label, which the service joins or files
  // under something else ("Contact information: 67-6928-014 SK-4").
  const refs = [[/^control no\.?$/i, 'Control no.'], [/^order no\.?$/i, 'Order no.']].map(([re, label]) => ({ label, hit: under(re) })).filter((r) => r.hit);
  const joined = refs.map((r) => norm(r.hit.value)).join(' ');
  for (const s of summary) {
    const n = norm(s.valueText);
    if (used.has(s) || !n || !refs.length || !(n === joined || refs.some((r) => norm(r.hit.value) === n))) continue;
    used.add(s);
    handled.add(s);
  }
  for (const r of refs) if (!shown.includes(norm(r.hit.value))) parties.push(field({ k: `party-${parties.length}`, label: r.label, value: r.hit.value, conf: r.hit.conf, path: ['parties', slugOf(r.label)] }));
  const rest = summary.filter((s) => !used.has(s) && s.type !== 'CHEMICAL_ELEMENT' && clean(s.valueText));
  rest.sort((a, b) => clean(b.valueText).length - clean(a.valueText).length);
  const seen = new Set();
  const before = [...shown]; // values on screen before these readings
  const placed = []; // [label slug, value] of the readings placed below
  for (const s of rest) {
    let label = s.type === 'OTHER' && clean(s.labelText) ? clean(s.labelText) : labelOf(s.type);
    // An address keeps all it was read with (country, telephone).
    let value = /ADDRESS/i.test(s.type) ? tidyText(s.valueText) : ownPart(s.valueText);
    // A label read with the start of its value ("REMARKS: COMPLIES").
    const lm = /^([^:]{2,40}):\s*(.+)$/.exec(label);
    if (lm) {
      label = lm[1];
      value = `${lm[2]} ${value}`;
    }
    label = label.replace(/:$/, '');
    // The value's own heading read into it ("Material Standard JIS G 4304").
    const headed = /^(?:material|inspection|product) (?:standard|specification) (?=(?:ASTM|ASME|JIS|EN|DIN|ISO|AMS)\b)/i.exec(value);
    if (headed) {
      value = value.slice(headed[0].length);
      handled.add(s);
    }
    if (/ADDRESS/i.test(s.type)) {
      // A logo and the name beside it, read as one ("BENKAN KIKOH BENKAN KIKOH
      // Corporation"); a name alone isn't an address.
      const twice = /^(\S.{2,}?) (?=\1(?: |$))/.exec(value);
      if (twice) {
        value = value.slice(twice[0].length);
        handled.add(s);
      }
      if (!/\d|,/.test(value) && /\b(corporation|corp|inc|ltd|limited|company|co|gmbh|llc)\.?$/i.test(value)) label = 'Company';
    }
    // A piece of an address already listed whole ("Gunma: PREF. JAPAN").
    if (s.type === 'OTHER') {
      const whole = norm(`${label === labelOf('OTHER') ? '' : label} ${value}`);
      if (placed.some(([pl, pv]) => /address/.test(pl) && whole.length >= 8 && pv.length > whole.length && pv.includes(whole))) continue;
    }
    if (label === label.toUpperCase() && /[A-Z]{3}/.test(label)) label = labelOf(label.replace(/\s+/g, '_'));
    const n = norm(value);
    const ls = slugOf(label);
    if (!n || seen.has(`${ls}|${n}`) || before.some((v) => v === n || (n.length >= 4 && v.includes(n))) || placed.some(([pl, pv]) => pl === ls && (pv === n || (n.length >= 4 && pv.includes(n))))) continue;
    seen.add(`${ls}|${n}`);
    placed.push([ls, n]);
    const conf = pct(s.boundaryBox?.confidence);
    const country = COUNTRY.exec(value);
    const what = `${s.type} ${label}`;
    if (country) {
      countries.push(field({ k: `ctry-${country[1]}-${countries.length}`, label: country[2], value: `${country[2]} (${country[1]})`, conf, path: ['countries_named', country[1]] }));
    } else if (PARTY.test(what)) {
      parties.push(field({ k: `party-${parties.length}`, label, value, conf, block: /ADDRESS/i.test(what) || value.length > 60, path: ['parties', slugOf(label)] }));
    } else if (TEST.test(what) || /ROHS|DFAR|COMPLIES|NO WELD|MERCURY/i.test(value)) {
      tests.push(field({ k: `test-${tests.length}`, label, value, conf, block: value.length > 60, path: ['tests_and_compliance', slugOf(label)] }));
    } else if (conf != null && conf < 50) {
      unclear.push(field({ k: `unclear-${unclear.length}`, label, value, conf, path: ['unclear', slugOf(label)] }));
    } else {
      other.push(field({ k: `other-${other.length}`, label, value, conf, block: value.length > 60, path: ['other', slugOf(label)] }));
    }
  }
  // The page's text, line by line, as read.
  const text = lines.map((l) => ({ text: l.text, conf: l.conf, page: pages[l.page].page || 1 }));
  // Last check: a reading that still isn't on screen anywhere, whole (one
  // shortened above, or a second reading of the same field), is listed here.
  const onScreen = [...shown, ...tables.flatMap((t) => [...t.cols.map((c) => norm(c.label)), ...t.rows.flat().map((c) => norm(c?.value))]), ...text.map((l) => norm(l.text))].filter(Boolean);
  for (const s of summary) {
    if (handled.has(s)) continue;
    const value = tidyText(s.valueText);
    const n = norm(value);
    const there = (x) => !x || onScreen.some((v) => v === x || v.includes(x));
    // "6 pcs Weight: 35,280 lb" is there when both of its parts are.
    if (there(n) || partsOf(value).every((x) => there(norm(x)) || there(norm(x.replace(/^[^:]{1,40}:\s*/, ''))))) continue;
    onScreen.push(n);
    const label = s.type === 'OTHER' && clean(s.labelText) ? clean(s.labelText).replace(/:$/, '') : labelOf(s.type);
    other.push(field({ k: `other-${other.length}`, label, value, conf: pct(s.boundaryBox?.confidence), block: value.length > 60, path: ['other', slugOf(label)] }));
  }
  const byBlock = (a, b) => Number(Boolean(a.block)) - Number(Boolean(b.block));
  if (parties.length) groups.push({ kind: 'parties', title: 'Parties and references', fields: parties.sort(byBlock) });
  if (tests.length || countries.length) groups.push({ kind: 'tests', title: 'Tests and compliance', fields: tests.sort(byBlock), countries: countries.length ? countries : undefined });
  if (other.length) groups.push({ kind: 'other', title: 'Other readings', fields: other });
  for (const sp of oddSpecs) unclear.push(field({ k: `unclear-spec-${unclear.length}`, label: 'Specification (as sent)', value: sp, conf: null, path: ['unclear', 'specification_as_sent'] }));
  if (unclear.length) groups.push({ kind: 'unclear', title: 'Low-confidence readings', fields: unclear });

  // Countries live on the tests group but count as fields of their own.
  for (const g of groups) if (g.countries) g.fields = [...g.fields, ...g.countries.map((c) => ({ ...c, country: true }))];

  return {
    filename,
    pages: pages.length,
    classification: [...new Set(pages.flatMap((p) => [p?.document_classification, p?.document_sub_classification]).map(clean).filter(Boolean))].join(' · ') || null,
    seconds: Math.round(Number(raw?.duration_seconds) || 0),
    groups: groups.filter((g) => g.fields.length || g.tables?.length),
    tables: tables.map(({ kind, cols, units, rows }) => ({ kind, cols: cols.map(({ label, type, unit, alt, scale }) => ({ label, type, unit, alt: alt?.length ? alt : undefined, scale })), units, rows })),
    text,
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
