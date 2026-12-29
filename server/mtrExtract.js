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
const ownPart = (v) => tidyText(v).split(/\s+(?=[A-Z][A-Za-z.]*(?:\s[A-Za-z.]+){0,2}\s?:\s)/)[0];
const norm = (v) => clean(v).toLowerCase().replace(/[^a-z0-9.]+/g, ' ').trim();
const slugOf = (v) => clean(v).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
// "PROD_SPECIFICATION" -> "Product specification".
const WORDS = { PROD: 'product', STND: 'standard', STD: 'standard', NO: 'number', DESC: 'description', QTY: 'quantity', WGT: 'weight', PCS: 'pieces', CERT: 'certificate', DOC: 'document', ASTM: 'ASTM', EN: 'EN', PO: 'PO', ID: 'ID' };
const labelOf = (type) => {
  const s = clean(type).split('_').filter(Boolean).map((w) => WORDS[w.toUpperCase()] || w.toLowerCase()).join(' ');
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

// The tables as the service read them, every row, with each cell's reading
// confidence.
function tablesOf(raw) {
  return raw.map((t, i) => {
    const heads = (t.header_cell?.length ? t.header_cell : t.full_header_cell || []).slice().sort((a, b) => a.col_position - b.col_position);
    const cols = heads.map((h) => ({ col: h.col_position, label: clean(h.value_text || h.header_blob), type: clean(h.column_typ).toUpperCase(), unit: unitOf(h.column_unit) }));
    const byRow = new Map();
    for (const c of t.row_cell || []) {
      if (!byRow.has(c.row_position)) byRow.set(c.row_position, new Map());
      const conf = c.text_confidence == null ? null : pct(c.text_confidence > 1 ? c.text_confidence / 100 : c.text_confidence);
      byRow.get(c.row_position).set(c.col_position, { value: tidyText(c.value_text), conf });
    }
    const colIds = cols.length ? cols.map((c) => c.col) : [...new Set((t.row_cell || []).map((c) => c.col_position))].sort((a, b) => a - b);
    const rows = [...byRow.keys()].sort((a, b) => a - b).map((r) => colIds.map((c) => byRow.get(r).get(c) || { value: '', conf: null }));
    const kind = cols.some((c) => c.type === 'CHEMICAL_ELEMENT') ? 'chem' : cols.some((c) => c.type.startsWith('MECH_')) ? 'mech' : 'other';
    return { id: heads[0]?.table_identifier || (t.row_cell || [])[0]?.table_identifier || `t${i}`, kind, cols, rows };
  }).filter((t) => t.rows.length);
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

export function shape(raw, filename) {
  const pages = Array.isArray(raw?.data) ? raw.data : [];
  const ex = (key) => pages.flatMap((p) => (Array.isArray(p?.expenseData?.[key]) ? p.expenseData[key] : []));
  const summary = ex('summary_info');
  const props = ex('property');
  const tables = tablesOf(ex('table_info'));
  const best = bestOf(summary);
  const shown = []; // every value put on screen, so a reading is listed once
  const used = new Set(); // summary readings already placed
  const take = (type) => {
    for (const s of summary) if (s.type === type) used.add(s);
    return best[type];
  };
  const cellConf = (type, value) => {
    for (const t of tables) {
      const ci = t.cols.findIndex((c) => c.type === type || norm(c.label).split(' ')[0] === norm(type));
      if (ci < 0) continue;
      const hit = t.rows.map((r) => r[ci]).find((c) => c && tidyNum(c.value) === tidyNum(value));
      if (hit) return hit.conf;
    }
    return null;
  };

  // The heats: the service can split one heat over several property blocks
  // (one with the chemistry, another with the chemistry and the mechanicals),
  // and a certificate can carry several heats. Blocks are joined per heat.
  const heats = new Map();
  for (const p of props) {
    const h = clean(p.heat_no) || '—';
    if (!heats.has(h)) heats.set(h, []);
    heats.get(h).push(p);
  }
  const heatList = [...heats.keys()];
  const many = heatList.filter((h) => h !== '—').length > 1;
  const allOf = (blocks, key) => blocks.flatMap((p) => (Array.isArray(p[key]) ? p[key] : []));

  // Certificate
  const cert = [];
  const add = (f) => {
    cert.push(f);
    shown.push(norm(f.value));
  };
  for (const [type, k, label, path] of CERT) {
    let hit = take(type);
    if (!hit && type === 'HEAT_NO' && heatList[0] && heatList[0] !== '—') hit = { value: many ? heatList.join(', ') : heatList[0], conf: null };
    if (!hit && type === 'GRADE') {
      const g = [...new Set(props.flatMap((p) => p.prod_grd || []).map(clean).filter(Boolean))].join(', ');
      if (g) hit = { value: g, conf: null };
      else {
        // Read from the specification line ("ASTM A516/A516M-17 Grade 70").
        const line = summary.find((s) => /PROD_SPECIFICATION|OTHER/.test(s.type) && /\bGr(?:ade|\.)\s*[A-Z0-9]/i.test(s.valueText || ''));
        const m = line && /\bGr(?:ade|\.)\s*([A-Z0-9][A-Z0-9.\-/]*)/i.exec(line.valueText);
        if (m) hit = { value: m[1], conf: null };
      }
    }
    if (hit) add({ k, label, value: ownPart(hit.value), conf: hit.conf, path: [path] });
  }

  const standards = [
    ...summary.filter((s) => s.type === 'DOC_STANDARD' && s.source === 'STANDARD_MATCHING').map((s) => clean(s.valueText)),
    ...props.flatMap((p) => p.spec_stand || []).map(clean),
  ].filter((s) => /^(ASTM|ASME|AMS|EN|NACE|API|ISO|JIS|DIN|AISI|SAE)\s?[A-Z]{0,2}\s?\d/i.test(s) && s.length <= 18);
  const specs = [...new Set(standards.filter((s) => !CERT_TYPE.test(s)))];
  const BODY = ['ASTM', 'ASME', 'EN', 'AMS', 'NACE', 'API', 'ISO'];
  const bodyRank = (x) => {
    const i = BODY.indexOf(x.split(/\s/)[0].toUpperCase());
    return i < 0 ? 99 : i;
  };
  specs.sort((a, b) => bodyRank(a) - bodyRank(b));
  if (specs.length) {
    const sc = summary.filter((s) => /STND|STD/.test(s.type) && !CERT_TYPE.test(clean(s.valueText))).map((s) => pct(s.boundaryBox?.confidence) ?? 0);
    cert.splice(1, 0, {
      k: 'spec',
      label: 'Specifications',
      value: specs.length > 2 ? `${specs[0]} +${specs.length - 1} more` : specs.join(', '),
      conf: sc.length ? Math.max(...sc) : null,
      path: ['specifications'],
      list: specs,
    });
    shown.push(...specs.map(norm));
  }
  // The certificate's type: the most specific reading (3.1 over a bare EN 10204).
  const types = standards.filter((s) => CERT_TYPE.test(s)).sort((a, b) => b.length - a.length);
  if (types.length) {
    const tc = summary.filter((s) => CERT_TYPE.test(clean(s.valueText))).map((s) => pct(s.boundaryBox?.confidence) ?? 0);
    add({ k: 'ctype', label: 'Certificate type', value: types[0].replace(/\)+$/, ''), conf: tc.length ? Math.max(...tc) : null, path: ['certificate_type'] });
  }
  // The product and the shipment, where the certificate states them.
  const product = summary.find((s) => /^product/i.test(clean(s.labelText)) && clean(s.valueText));
  if (product) {
    used.add(product);
    const value = ownPart(product.valueText);
    if (value) add({ k: 'product', label: 'Product', value, conf: pct(product.boundaryBox?.confidence), path: ['product'] });
  }
  const ptype = [...new Set(props.flatMap((p) => p.prod_typ || []).map(clean).filter(Boolean))].join(', ');
  if (ptype && !shown.includes(norm(ptype))) add({ k: 'ptype', label: 'Product type', value: ptype, conf: null, path: ['product_type'] });
  for (const [type, k, label] of [['SIZE', 'size', 'Size'], ['QUANTITY', 'qty', 'Quantity'], ['WEIGHT', 'weight', 'Weight']]) {
    const hit = take(type);
    if (hit) add({ k, label, value: ownPart(hit.value), conf: hit.conf, path: [slugOf(label)] });
  }

  // Chemistry and mechanicals, per heat, with the spec limits where the
  // certificate gives them, and the confidence of the matching summary reading
  // or else of the table cell the value came from.
  const chemConf = {};
  for (const s of summary.filter((x) => x.type === 'CHEMICAL_ELEMENT')) {
    used.add(s);
    const el = clean(s.labelText).split(/[\s%(]/)[0].toUpperCase();
    const c = pct(s.boundaryBox?.confidence);
    if (el && c != null && (chemConf[el] == null || c > chemConf[el])) chemConf[el] = c;
  }
  const groups = [{ kind: 'cert', title: 'Certificate', fields: cert }];
  const mechOrder = Object.values(MECH).map(([, slug]) => slug);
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
      chem.push({
        k: `chem-${kh}${el}`,
        label: ELEMENTS[el] ? `${ELEMENTS[el]} (${sym})` : sym,
        value: tidyNum(c.chm_val),
        unit: clean(c.chm_unit) || '%',
        limit: limitOf(c.chm_min, c.chm_max),
        conf: chemConf[el] ?? cellConf(el, c.chm_val),
        path: [...base, 'chemistry_pct', sym],
        num: num(c.chm_val),
      });
    }
    chem.sort((a, b) => {
      const ia = ORDER.indexOf(a.path[a.path.length - 1].toUpperCase());
      const ib = ORDER.indexOf(b.path[b.path.length - 1].toUpperCase());
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    if (chem.length) groups.push({ kind: 'chem', title: `Chemical composition${suffix}`, heat: many ? h : undefined, fields: chem });

    const seenM = new Set();
    const mech = [];
    for (const m of allOf(blocks, 'mech_arr')) {
      const key = clean(m.parameter).toUpperCase();
      const [label, slug] = MECH[key] || [labelOf(clean(m.parameter).replace(/^MECH_/, '')), slugOf(clean(m.parameter).replace(/^MECH_/, ''))];
      const coil = clean(m.coil_no);
      const id = `${slug}-${clean(m.dir)}-${coil}-${tidyNum(m.result)}`;
      if (!clean(m.result) || seenM.has(id)) continue;
      seenM.add(id);
      const unit = unitOf(m.uom);
      mech.push({
        k: `mech-${kh}${slugOf(id)}`,
        label: `${label}${m.dir && m.dir !== 'L' ? ` (${m.dir})` : ''}${coil ? ` · coil ${coil}` : ''}`,
        value: tidyNum(m.result),
        unit,
        limit: limitOf(m.min_val, m.max_val),
        conf: cellConf(key, m.result),
        path: [...base, 'mechanical', `${slug}${unit ? `_${unit === '%' ? 'pct' : unit.toLowerCase().replace(/[^a-z]/g, '')}` : ''}${coil ? `_${slugOf(coil)}` : ''}`],
        num: num(m.result),
        rank: mechOrder.indexOf(slug) < 0 ? 99 : mechOrder.indexOf(slug),
      });
    }
    mech.sort((a, b) => a.rank - b.rank);
    mech.forEach((f) => delete f.rank);
    if (mech.length) groups.push({ kind: 'mech', title: `Mechanical properties${suffix}`, heat: many ? h : undefined, fields: mech });

    const impact = looseFields(allOf(blocks, 'impact_arr'), many ? `impact_${slugOf(h)}` : 'impact', `imp-${kh}`);
    if (impact.length) groups.push({ kind: 'more', title: `Impact tests${suffix}`, fields: impact });
    const ht = looseFields(allOf(blocks, 'ht_treat_arr'), many ? `heat_treatment_${slugOf(h)}` : 'heat_treatment', `ht-${kh}`);
    if (ht.length) groups.push({ kind: 'more', title: `Heat treatment${suffix}`, fields: ht });
  }

  // Columns of a mechanical table the service doesn't name (a Charpy impact
  // test, a hardness), every row, under their own heading.
  const mechGroup = groups.find((g) => g.kind === 'mech');
  for (const t of tables.filter((x) => x.kind === 'mech')) {
    t.cols.forEach((c, ci) => {
      if (c.type.startsWith('MECH_') || c.type === 'CHEMICAL_ELEMENT' || !c.label) return;
      const [, name, unit] = /^(.*?)\s*\(([^)]+)\)\s*$/.exec(c.label) || [null, c.label, c.unit];
      const fields = t.rows.map((r, ri) => ({ cell: r[ci], ri })).filter(({ cell }) => cell?.value).map(({ cell, ri }) => ({
        k: `mech-col-${slugOf(c.label)}-${ri}`,
        label: `${name}${t.rows.length > 1 ? ` (row ${ri + 1})` : ''}`,
        value: cell.value,
        unit,
        conf: cell.conf,
        path: ['mechanical', `${slugOf(c.label)}${t.rows.length > 1 ? `_${ri + 1}` : ''}`],
        num: num(cell.value),
      }));
      if (!fields.length) return;
      if (mechGroup) mechGroup.fields.push(...fields);
      else groups.push({ kind: 'mech', title: 'Mechanical properties', fields });
    });
  }

  // Shipment: pieces and weights per heat and coil.
  const ship = looseFields(ex('pre_rcpt_itm_info'), 'shipment', 'ship');
  const coils = ex('coil_agnst_heat').filter((c) => clean(c.coil_no));
  ship.push(...looseFields(coils, 'coils', 'coil'));
  if (ship.length) groups.push({ kind: 'more', title: 'Shipment', fields: ship });
  for (const [key, title] of [['prodVal_agnst_heat', 'Product values'], ['coa_result', 'COA results']]) {
    const f = looseFields(ex(key), slugOf(title), slugOf(key));
    if (f.length) groups.push({ kind: 'more', title, fields: f });
  }

  // Every other reading the service made, unless its value is already on
  // screen (whole, or inside a longer value).
  const other = [];
  const seenOther = new Set();
  for (const s of summary) {
    if (used.has(s) || s.type === 'CHEMICAL_ELEMENT') continue;
    const value = ownPart(s.valueText);
    const n = norm(value);
    if (!n || seenOther.has(`${s.type}|${n}`) || shown.some((v) => v.includes(n))) continue;
    seenOther.add(`${s.type}|${n}`);
    const label = s.type === 'OTHER' && clean(s.labelText) ? clean(s.labelText).replace(/:$/, '') : labelOf(s.type);
    const twin = summary.filter((x) => x.type === s.type && norm(ownPart(x.valueText)) === n).map((x) => pct(x.boundaryBox?.confidence) ?? 0);
    other.push({ k: `other-${slugOf(s.type)}-${other.length}`, label, value, conf: twin.length ? Math.max(...twin) : null, path: ['other', slugOf(label)] });
  }
  if (other.length) groups.push({ kind: 'more', title: 'Other fields read', fields: other });

  // The page's text, line by line, as read.
  const text = pages.flatMap((p) => (p?.expenseData?.textract_info || []).filter((b) => b.BlockType === 'LINE' && clean(b.Text)).map((b) => ({ text: clean(b.Text), conf: b.Confidence == null ? null : Math.round(b.Confidence), page: p.page || 1 })));

  return {
    filename,
    pages: pages.length,
    classification: pages[0]?.document_classification || null,
    seconds: Math.round(Number(raw?.duration_seconds) || 0),
    groups: groups.filter((g) => g.fields.length),
    tables: tables.map(({ kind, cols, rows }) => ({ kind, cols: cols.map(({ label, type, unit }) => ({ label, type, unit })), rows })),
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
