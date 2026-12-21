import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Braces,
  Check,
  Copy,
  FileImage,
  FileText,
  FlaskConical,
  Gauge,
  ListChecks,
  Lock,
  Mail,
  RotateCcw,
  TriangleAlert,
} from 'lucide-react';
import { usePrefersReducedMotion } from '../../hooks/useMotion';
import { fly } from '../landing/fly';
import { MAX_FILE_BYTES, checkWorkEmail } from '../../../server/mtrExtract.js';

// The extraction demo after the workflow, as a small app: documents down
// the left (a drop for the visitor's own MTR, and two samples), the page in
// the middle, read by a scan that boxes each value it finds, and the
// fields on the right, each with its confidence, filling as the values fly
// across from the page; or the record as JSON.
//
// The samples are illustrations: their values are made up and they never
// leave the browser. A visitor's own MTR is read for real: after a work
// email (personal addresses aren't accepted), the file goes to
// /api/mtr-extract (server/mtrExtract.js), which sends it to Star's
// extraction service and answers with the fields, shown the way a sample's
// are, beside the visitor's own page.

const OPEN_MS = 650;
const READ_MS = 1900;
const STRUCT_MS = 600; // scoring and structuring, after the read
const REVIEW_BELOW = 80; // confidence (%) under which a value goes to review
const MAX_BYTES = 10 * 1024 * 1024; // what can be dropped; images are shrunk to fit MAX_FILE_BYTES
// With the trailing slash: the site adds one to every address (vercel.json
// trailingSlash), so without it each request would take a redirect first.
const API_URL = '/api/mtr-extract/';
const EMAIL_KEY = 'star-mtr-work-email';
const IMG_EDGE = 2400; // longest side an image is sent at
const SLOW_S = 45; // a read usually takes 30 to 60 seconds
const KINDS = { 'application/pdf': 'pdf', 'image/jpeg': 'image', 'image/png': 'image' };

// Each sample's fields in the order they're shown: the value, the
// confidence, its label on the certificate (short) and its place in the
// JSON record (path).
const SAMPLES = [
  {
    id: 'plate',
    name: 'Plate MTR.pdf',
    kind: 'pdf',
    meta: 'Digital PDF · 1 page',
    size: '248 KB',
    groups: [
      {
        title: 'Certificate',
        fields: [
          { k: 'spec', label: 'Specification', short: 'Specification', value: 'ASTM A572', conf: 99, path: ['specification'] },
          { k: 'grade', label: 'Grade', short: 'Grade', value: '50', conf: 99, path: ['grade'] },
          { k: 'heat', label: 'Heat number', short: 'Heat no.', value: '••••••', conf: 98, path: ['heat_number'] },
          { k: 'product', label: 'Product', short: 'Product', value: 'Plate, 0.75 in', conf: 97, path: ['product'] },
        ],
      },
      {
        title: 'Chemical composition',
        fields: [
          { k: 'C', label: 'Carbon (C)', short: 'C', value: '0.19', unit: '%', conf: 99, path: ['chemistry_pct', 'C'], num: 0.19 },
          { k: 'Mn', label: 'Manganese (Mn)', short: 'Mn', value: '1.12', unit: '%', conf: 99, path: ['chemistry_pct', 'Mn'], num: 1.12 },
          { k: 'P', label: 'Phosphorus (P)', short: 'P', value: '0.012', unit: '%', conf: 98, path: ['chemistry_pct', 'P'], num: 0.012 },
          { k: 'S', label: 'Sulfur (S)', short: 'S', value: '0.008', unit: '%', conf: 98, path: ['chemistry_pct', 'S'], num: 0.008 },
          { k: 'Si', label: 'Silicon (Si)', short: 'Si', value: '0.22', unit: '%', conf: 97, path: ['chemistry_pct', 'Si'], num: 0.22 },
        ],
      },
      {
        title: 'Mechanical properties',
        fields: [
          { k: 'yield', label: 'Yield strength', short: 'Yield (ksi)', value: '58', unit: 'ksi', conf: 98, path: ['mechanical', 'yield_ksi'], num: 58 },
          { k: 'tensile', label: 'Tensile strength', short: 'Tensile (ksi)', value: '74', unit: 'ksi', conf: 98, path: ['mechanical', 'tensile_ksi'], num: 74 },
          { k: 'elong', label: 'Elongation (2 in)', short: 'Elong. (%)', value: '19', unit: '%', conf: 96, path: ['mechanical', 'elongation_2in_pct'], num: 19 },
        ],
      },
    ],
  },
  {
    id: 'scan',
    name: 'Scanned MTR.jpg',
    kind: 'image',
    meta: 'Phone scan · skewed',
    size: '1.9 MB',
    scan: true,
    note: 'smudged on the scan',
    groups: [
      {
        title: 'Certificate',
        fields: [
          { k: 'spec', label: 'Specification', short: 'Specification', value: 'ASTM A500', conf: 96, path: ['specification'] },
          { k: 'grade', label: 'Grade', short: 'Grade', value: 'C', conf: 94, path: ['grade'] },
          { k: 'heat', label: 'Heat number', short: 'Heat no.', value: '••••••', conf: 93, path: ['heat_number'] },
          { k: 'product', label: 'Product', short: 'Product', value: 'Tube, 4 × 4 × 0.25 in', conf: 91, path: ['product'] },
        ],
      },
      {
        title: 'Chemical composition',
        fields: [
          { k: 'C', label: 'Carbon (C)', short: 'C', value: '0.21', unit: '%', conf: 95, path: ['chemistry_pct', 'C'], num: 0.21 },
          { k: 'Mn', label: 'Manganese (Mn)', short: 'Mn', value: '0.84', unit: '%', conf: 94, path: ['chemistry_pct', 'Mn'], num: 0.84 },
          { k: 'P', label: 'Phosphorus (P)', short: 'P', value: '0.011', unit: '%', conf: 92, path: ['chemistry_pct', 'P'], num: 0.011 },
          { k: 'S', label: 'Sulfur (S)', short: 'S', value: '0.006', unit: '%', conf: 91, path: ['chemistry_pct', 'S'], num: 0.006 },
          { k: 'Cu', label: 'Copper (Cu)', short: 'Cu', value: '0.31', unit: '%', conf: 72, path: ['chemistry_pct', 'Cu'], num: 0.31, smudge: true },
        ],
      },
      {
        title: 'Mechanical properties',
        fields: [
          { k: 'yield', label: 'Yield strength', short: 'Yield (ksi)', value: '57', unit: 'ksi', conf: 93, path: ['mechanical', 'yield_ksi'], num: 57 },
          { k: 'tensile', label: 'Tensile strength', short: 'Tensile (ksi)', value: '68', unit: 'ksi', conf: 92, path: ['mechanical', 'tensile_ksi'], num: 68 },
          { k: 'elong', label: 'Elongation (2 in)', short: 'Elong. (%)', value: '27', unit: '%', conf: 88, path: ['mechanical', 'elongation_2in_pct'], num: 27 },
        ],
      },
    ],
  },
];

const fieldsOf = (sample) => sample.groups.flatMap((g) => g.fields);
const toReview = (f) => f.conf != null && f.conf < REVIEW_BELOW;

// The record the fields make, as the JSON an ERP or document system would
// take in.
function recordOf(sample) {
  const record = { document: sample.name };
  for (const f of fieldsOf(sample)) {
    let at = record;
    for (const key of f.path.slice(0, -1)) {
      if (!at[key]) at[key] = {};
      at = at[key];
    }
    at[f.path[f.path.length - 1]] = f.list ?? f.num ?? f.value;
  }
  if (sample.pages) record.pages = sample.pages;
  record.for_review = fieldsOf(sample).filter(toReview).map((f) => f.label);
  return JSON.stringify(record, null, 2);
}

// The JSON in colour: keys, strings and numbers.
function highlight(json) {
  const out = [];
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?)/g;
  let last = 0;
  let m;
  while ((m = re.exec(json))) {
    if (m.index > last) out.push(json.slice(last, m.index));
    if (m[1]) {
      out.push(
        <span key={m.index} className={m[2] ? 'xd-j-key' : 'xd-j-str'}>
          {m[1]}
        </span>,
        m[2] || ''
      );
    } else {
      out.push(
        <span key={m.index} className="xd-j-num">
          {m[3]}
        </span>
      );
    }
    last = re.lastIndex;
  }
  out.push(json.slice(last));
  return out;
}

function sizeOf(bytes) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function kindOf(file) {
  return KINDS[file.type] || (/\.pdf$/i.test(file.name) ? 'pdf' : /\.(jpe?g|png)$/i.test(file.name) ? 'image' : null);
}

const readStored = () => {
  try {
    return localStorage.getItem(EMAIL_KEY) || '';
  } catch {
    return '';
  }
};

// The file as base64 for the request. A large image is redrawn smaller (as
// a JPEG) so it fits; a PDF goes as it is.
async function encode(file, kind) {
  let blob = file;
  let name = file.name;
  if (kind === 'image' && file.size > 1.2 * 1024 * 1024) {
    try {
      const bmp = await createImageBitmap(file);
      const k = Math.min(1, IMG_EDGE / Math.max(bmp.width, bmp.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bmp.width * k);
      canvas.height = Math.round(bmp.height * k);
      canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
      blob = await new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.86));
      name = name.replace(/\.(png|jpe?g)$/i, '') + '.jpg';
    } catch {
      blob = file;
    }
  }
  if (!blob || blob.size > MAX_FILE_BYTES) throw new UserError(kind === 'pdf' ? 'That PDF is over 3 MB.' : 'That image is too large to send.');
  const base64 = await new Promise((done, fail) => {
    const r = new FileReader();
    r.onload = () => done(String(r.result).split(',')[1] || '');
    r.onerror = () => fail(new UserError('That file couldn’t be opened.'));
    r.readAsDataURL(blob);
  });
  return { base64, filename: name };
}

class UserError extends Error {}

const KindIcon = ({ kind, size = 18 }) => (kind === 'image' ? <FileImage size={size} /> : <FileText size={size} />);

const GROUP_ICONS = [FileText, FlaskConical, Gauge];

// What happens to a file, step by step, shown in the documents panel as
// the sample's read.
const PIPELINE = ['Open the file', 'Find each value', 'Score confidence', 'Structure the record'];
const FRESH_MS = 900; // how long a value's tag shows on the page once it's read

// A page in miniature, for the documents list.
function Thumb({ kind, scan }) {
  return (
    <span className={`xd-thumb${scan ? ' xd-thumb--scan' : ''}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
      <span className={`xd-thumb-type xd-thumb-type--${kind}`}>{kind === 'pdf' ? 'PDF' : 'JPG'}</span>
    </span>
  );
}

// A value's confidence, tagged on the page beside it.
const Tag = ({ f }) => (
  <span className={`xd-tag${toReview(f) ? ' xd-tag--review' : ''}`} aria-hidden="true">
    {toReview(f) ? `Review · ${f.conf}%` : `${f.conf}%`}
  </span>
);

// The certificate: the fields where they sit on the page, each boxed (and
// tagged with its confidence) as the scan reads it.
function Paper({ sample, cell, reading, readT, runId, paperRef }) {
  const [cert, chem, mech] = sample.groups;
  return (
    <div key={runId} ref={paperRef} className={`xd-paper${sample.scan ? ' xd-paper--scan' : ''}`}>
      <div className="xd-paper-head">
        <span className="xd-paper-kicker">Material test report</span>
        <span className="xd-paper-from" aria-hidden="true">
          <span className="xd-paper-logo" />
          <span className="xd-paper-lines">
            <span className="xd-line" style={{ width: '62%' }} />
            <span className="xd-line" style={{ width: '40%' }} />
          </span>
        </span>
      </div>
      <dl className="xd-paper-meta">
        {cert.fields.map((f) => (
          <div key={f.k} {...cell(f)}>
            <dt>{f.short}</dt>
            <dd>{f.value}</dd>
            <Tag f={f} />
          </div>
        ))}
      </dl>
      <p className="xd-paper-sec">Chemical composition (%)</p>
      <div className="xd-grid" style={{ '--n': chem.fields.length }}>
        {chem.fields.map((f) => (
          <div key={f.k} {...cell(f)}>
            <span className="xd-th">{f.short}</span>
            <span className="xd-td">{f.value}</span>
            <Tag f={f} />
          </div>
        ))}
      </div>
      <p className="xd-paper-sec">Mechanical properties</p>
      <div className="xd-grid" style={{ '--n': mech.fields.length }}>
        {mech.fields.map((f) => (
          <div key={f.k} {...cell(f)}>
            <span className="xd-th">{f.short}</span>
            <span className="xd-td">{f.value}</span>
            <Tag f={f} />
          </div>
        ))}
      </div>
      <div className="xd-paper-cert" aria-hidden="true">
        <span className="xd-line" />
        <span className="xd-line" style={{ width: '78%' }} />
      </div>
      <div className="xd-paper-foot">
        <span className="xd-line" style={{ width: '34%' }} />
        <span className="xd-stamp">Certified</span>
      </div>
      {reading && (
        <>
          <span className="xd-scanned" style={{ height: `${readT * 100}%` }} aria-hidden="true" />
          <span className="xd-beam" style={{ top: `${readT * 100}%` }} aria-hidden="true" />
        </>
      )}
    </div>
  );
}

export default function ExtractionDemo({ cta }) {
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef(null);
  const layerRef = useRef(null);
  const inputRef = useRef(null);
  const viewerRef = useRef(null);
  const paperRef = useRef(null);
  const copiedTimer = useRef(0);
  const flown = useRef(new Set());
  // phase: idle, run (opening then reading a sample), done; and for a
  // visitor's file: gate (asking for a work email), reading, failed. `real`
  // is set while a visitor's result is shown; `result` keeps it.
  const [state, setState] = useState({ phase: 'idle', sample: SAMPLES[0], runId: 0, file: null, real: false, result: null });
  const [email, setEmail] = useState(readStored);
  const [emailError, setEmailError] = useState(null);
  const [failure, setFailure] = useState(null);
  const [waited, setWaited] = useState(0);
  const rawFile = useRef(null);
  const request = useRef(null);
  const [elapsed, setElapsed] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState('fields');
  const [focus, setFocus] = useState(null);
  const [copied, setCopied] = useState(false);
  // Each sample's outcome once it's been read: 'ok', or how many to review.
  const [history, setHistory] = useState({});
  // How far down the page each field sits (0 to 1), so it's read as the
  // scan passes it.
  const [depth, setDepth] = useState({});
  // The values whose flight has landed: a field shows its value then, or at
  // once where nothing flies (a narrow card, reduced motion).
  const [landed, setLanded] = useState(() => new Set());

  const { phase, sample, runId, file } = state;
  const stateRef = useRef(state);
  stateRef.current = state;

  // The run's clock, frame by frame, until the sample's been read.
  useEffect(() => {
    if (phase !== 'run') return undefined;
    const start = performance.now();
    let frame = 0;
    const tick = () => {
      const t = performance.now() - start;
      if (t >= OPEN_MS + READ_MS + STRUCT_MS) {
        setState((s) => (s.runId === runId ? { ...s, phase: 'done' } : s));
        return;
      }
      setElapsed(t);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, runId]);

  // Seconds since a visitor's file was sent.
  useEffect(() => {
    if (phase !== 'reading') return undefined;
    setWaited(0);
    const start = Date.now();
    const id = setInterval(() => setWaited(Math.round((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(id);
  }, [phase, runId]);

  useEffect(() => () => request.current?.abort(), []);

  useLayoutEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;
    const next = {};
    for (const el of paper.querySelectorAll('[data-k]')) {
      next[el.dataset.k] = (el.offsetTop + el.offsetHeight / 2) / paper.offsetHeight + (el.offsetLeft / paper.offsetWidth) * 0.12;
    }
    setDepth(next);
  }, [runId, sample]);

  useEffect(() => {
    if (phase !== 'done') return;
    const n = fieldsOf(sample).filter(toReview).length;
    setHistory((h) => ({ ...h, [sample.id]: n || 'ok' }));
  }, [phase, sample]);

  // A dropped image is shown from memory; let it go when it's replaced.
  useEffect(() => () => file?.url && URL.revokeObjectURL(file.url), [file]);
  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  // Where the page sits below the documents (narrow screens), it's brought
  // up to be watched.
  const showViewer = () =>
    requestAnimationFrame(() => {
      const viewer = viewerRef.current;
      if (viewer && viewer.getBoundingClientRect().top > window.innerHeight * 0.55) {
        viewer.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    });

  const runSample = (next) => {
    request.current?.abort();
    setError(null);
    setView('fields');
    setFocus(null);
    setElapsed(0);
    flown.current = new Set();
    setLanded(new Set());
    const flying = !reduced && (rootRef.current?.offsetWidth ?? 0) >= 760;
    setState((s) => ({ ...s, phase: reduced ? 'done' : 'run', sample: next, runId: s.runId + 1, flying, real: false }));
    showViewer();
  };

  const pickFile = (picked) => {
    if (!picked) return;
    const kind = kindOf(picked);
    if (!kind) {
      setError('Use a PDF, JPG or PNG file.');
      return;
    }
    if (picked.size > MAX_BYTES || (kind === 'pdf' && picked.size > MAX_FILE_BYTES)) {
      setError(kind === 'pdf' ? 'That PDF is over 3 MB.' : 'That file is over 10 MB.');
      return;
    }
    request.current?.abort();
    setError(null);
    setFocus(null);
    setFailure(null);
    rawFile.current = picked;
    const run = stateRef.current.runId + 1;
    const known = checkWorkEmail(email).ok;
    setState((s) => ({
      ...s,
      phase: known ? 'reading' : 'gate',
      runId: run,
      real: false,
      result: null,
      file: { name: picked.name, size: sizeOf(picked.size), kind, url: URL.createObjectURL(picked) },
    }));
    if (known) readOwn(picked, kind, email, run);
    showViewer();
  };

  // Sends the visitor's file to be read and shows what comes back.
  const readOwn = async (picked, kind, mail, run) => {
    request.current?.abort();
    const ctrl = new AbortController();
    request.current = ctrl;
    setFailure(null);
    const fail = (text, retry = true) => {
      if (stateRef.current.runId !== run) return;
      setFailure({ text, retry });
      setState((s) => (s.runId === run ? { ...s, phase: 'failed' } : s));
    };
    try {
      const { base64, filename } = await encode(picked, kind);
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: mail, filename, base64 }),
        signal: ctrl.signal,
      });
      const out = await res.json().catch(() => null);
      if (stateRef.current.runId !== run) return;
      if (out?.field === 'email') {
        setEmailError(out.error);
        setState((s) => (s.runId === run ? { ...s, phase: 'gate' } : s));
        return;
      }
      if (res.status === 503 || (res.status === 404 && !out)) {
        // No reader on this server (not set up, or no /api route at all).
        fail('Live reading isn’t available here right now. Try a sample, or bring your MTRs to a proof review.', false);
        return;
      }
      if (!res.ok || !out?.ok) throw new UserError(out?.error || 'We couldn’t read that file just now. Try again in a minute.');
      const result = {
        id: 'own',
        name: picked.name,
        kind,
        size: sizeOf(picked.size),
        pages: out.pages,
        seconds: out.seconds,
        groups: out.groups,
      };
      setView('fields');
      setFocus(null);
      setLanded(new Set());
      setState((s) => (s.runId === run ? { ...s, phase: 'done', sample: result, real: true, result } : s));
    } catch (err) {
      if (err?.name === 'AbortError') return;
      fail(err instanceof UserError ? err.message : 'We couldn’t reach the reader. Check your connection and try again.');
    }
  };

  const submitEmail = (e) => {
    e.preventDefault();
    const who = checkWorkEmail(email);
    if (!who.ok) {
      setEmailError(who.error);
      return;
    }
    setEmailError(null);
    setEmail(who.email);
    try {
      localStorage.setItem(EMAIL_KEY, who.email);
    } catch {
      // No storage: they'll be asked again next time.
    }
    setState((s) => ({ ...s, phase: 'reading' }));
    if (rawFile.current && file) readOwn(rawFile.current, file.kind, who.email, runId);
  };

  const retryOwn = () => {
    if (!rawFile.current || !file) return;
    setState((s) => ({ ...s, phase: 'reading' }));
    readOwn(rawFile.current, file.kind, email, runId);
  };

  const openOwn = () => {
    if (state.result) {
      request.current?.abort();
      setView('fields');
      setFocus(null);
      setState((s) => ({ ...s, phase: 'done', sample: s.result, real: true }));
    } else if (phase === 'failed' || phase === 'gate' || phase === 'reading') {
      showViewer();
    } else if (rawFile.current) {
      setState((s) => ({ ...s, phase: checkWorkEmail(email).ok ? 'reading' : 'gate' }));
      if (checkWorkEmail(email).ok) readOwn(rawFile.current, file.kind, email, runId);
    }
  };

  const opening = phase === 'run' && elapsed < OPEN_MS;
  const structuring = phase === 'run' && elapsed >= OPEN_MS + READ_MS;
  const reading = phase === 'run' && !opening && !structuring;
  const readT = phase === 'done' || structuring ? 1 : reading ? (elapsed - OPEN_MS) / READ_MS : 0;
  // The pipeline step under way: none before a run, all four after.
  const step =
    phase === 'done'
      ? PIPELINE.length
      : phase === 'reading'
        ? waited < 3
          ? 0
          : 1
        : opening
          ? 0
          : reading
            ? 1
            : structuring
              ? (elapsed < OPEN_MS + READ_MS + STRUCT_MS / 2 ? 2 : 3)
              : -1;
  const readAt = (f) => OPEN_MS + (depth[f.k] ?? 1) * READ_MS;
  const isRead = (f) => (phase === 'run' || phase === 'done') && (depth[f.k] ?? 1) <= readT;
  const isFresh = (f) => phase === 'run' && isRead(f) && elapsed - readAt(f) < FRESH_MS;
  const isShown = (f) => isRead(f) && (phase === 'done' || !state.flying || landed.has(f.k));
  const fields = fieldsOf(sample);
  const read = fields.filter(isRead);
  const shown = fields.filter(isShown);
  const review = fields.filter(toReview);
  const reviewShown = shown.filter(toReview).length;
  const scored = shown.filter((f) => f.conf != null);
  const avg = scored.length ? Math.round(scored.reduce((n, f) => n + f.conf, 0) / scored.length) : null;
  const done = phase === 'done';
  // own: the visitor's file is in hand but there are no fields to show yet.
  const own = phase === 'gate' || phase === 'reading' || phase === 'failed';
  const real = state.real && done;
  const showFile = own || real;
  const live = own || real;
  const idle = phase === 'idle';
  const other = SAMPLES.find((s) => s.id !== sample.id);

  // Each value, as it's read, flies from the page to its field (where the
  // two sit side by side).
  useEffect(() => {
    if (phase !== 'run' || !state.flying) return;
    const root = rootRef.current;
    const paper = paperRef.current;
    if (!root || !paper || !layerRef.current) return;
    for (const f of read) {
      if (flown.current.has(f.k)) continue;
      flown.current.add(f.k);
      const from = paper.querySelector(`[data-k="${f.k}"]`);
      const to = root.querySelector(`[data-row="${f.k}"] .xd-row-value`);
      const land = () => setLanded((l) => new Set(l).add(f.k));
      if (!from || !to) {
        land();
        continue;
      }
      const { done: arrived } = fly(root, layerRef.current, {
        className: `xd-flight${toReview(f) ? ' is-review' : ''}`,
        text: f.unit ? `${f.value} ${f.unit}` : f.value,
        from,
        to,
        duration: 760,
        lift: 36,
      });
      const run = runId;
      arrived.then(() => {
        if (stateRef.current.runId === run) land();
      });
    }
  });

  const hover = (f) =>
    isRead(f)
      ? {
          onMouseEnter: () => setFocus(f.k),
          onMouseLeave: () => setFocus(null),
          onClick: () => setFocus((k) => (k === f.k ? null : f.k)),
        }
      : {};
  const cell = (f) => {
    const on = isRead(f);
    const flag = on && toReview(f);
    return {
      'data-k': f.k,
      className: `xd-cell${on ? ' is-read' : ''}${flag ? ' is-review' : ''}${focus === f.k ? ' is-focus' : ''}${isFresh(f) || flag || focus === f.k ? ' is-tagged' : ''}${f.smudge ? ' is-smudged' : ''}`,
      ...hover(f),
    };
  };

  const json = done ? recordOf(sample) : '';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      // No clipboard (an insecure page, or refused): nothing to do.
    }
  };

  const status =
    phase === 'gate'
      ? { tone: 'own', text: 'Waiting for your email' }
      : phase === 'reading'
        ? { tone: 'run', text: `Reading · ${waited}s` }
        : phase === 'failed'
          ? { tone: 'warn', text: 'Not read' }
          : idle
      ? { tone: 'idle', text: 'Waiting' }
      : opening
        ? { tone: 'run', text: `Opening ${Math.round((elapsed / OPEN_MS) * 100)}%` }
        : reading
          ? { tone: 'run', text: `Reading ${read.length}/${fields.length}` }
          : structuring
            ? { tone: 'run', text: 'Structuring' }
            : { tone: review.length ? 'warn' : 'ok', text: review.length ? `${review.length} for review` : 'All fields read' };

  const onDrag = {
    onDragEnter: (e) => {
      if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
      e.preventDefault();
      setDragging(true);
    },
    onDragOver: (e) => {
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    },
    onDragLeave: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setDragging(false);
    },
    onDrop: (e) => {
      e.preventDefault();
      setDragging(false);
      pickFile(e.dataTransfer?.files?.[0]);
    },
  };

  const docState = (s) => {
    if (!own && sample.id === s.id && phase === 'run') return <span className="xd-spin" aria-label="Reading" />;
    const h = history[s.id];
    if (h === 'ok') return <Check size={14} strokeWidth={2.8} className="xd-doc-ok" aria-label="Read" />;
    if (h) return <span className="xd-doc-flag" aria-label={`${h} for review`}>{h}</span>;
    return <ArrowRight size={14} className="xd-doc-go" aria-hidden="true" />;
  };

  return (
    <div ref={rootRef} className={`xd xd--${phase}${dragging ? ' is-dragging' : ''}${showFile ? ' is-own' : ''}`} {...onDrag}>
      <div className="xd-window">
        <span className="xd-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <p className="xd-window-title">MTR extraction</p>
        {!live && <span className="xd-illus">Illustrative</span>}
        <span className={`xd-mode${live ? ' is-live' : ''}`}>
          <span className="xd-mode-dot" aria-hidden="true" />
          {live ? 'Live extraction' : 'Demo mode'}
        </span>
      </div>

      <div className="xd-app">
        {/* Documents: the drop, the visitor's file, the samples. */}
        <aside className="xd-rail" aria-label="Documents">
          <div className="xd-col-head">
            <p className="xd-col-title">Documents</p>
            <span className="xd-count">{SAMPLES.length + (file ? 1 : 0)}</span>
          </div>
          <div className="xd-rail-body">
            <button type="button" className={`xd-upload${error ? ' is-error' : ''}`} onClick={() => inputRef.current?.click()}>
              <span className="xd-upload-ic" aria-hidden="true">
                <ArrowUp size={18} strokeWidth={2.4} />
              </span>
              <span className="xd-upload-text">
                <span className="xd-upload-title">
                  <span className="xd-pointer">Drop your MTR here</span>
                  <span className="xd-touch">Upload your MTR</span>
                </span>
                <span className="xd-upload-hint">
                  <span className="xd-pointer">or </span>
                  <u>choose a file</u> · PDF, JPG, PNG up to 10 MB
                </span>
              </span>
            </button>
            <input
              ref={inputRef}
              className="xd-input"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(e) => {
                pickFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            {error && (
              <p className="xd-upload-error" role="alert">
                <TriangleAlert size={13} aria-hidden="true" />
                {error}
              </p>
            )}

            {file && (
              <div className="xd-docs-group">
                <p className="xd-rail-label">Your file</p>
                <ul className="xd-docs">
                  <li>
                    <button type="button" className={`xd-doc${showFile ? ' is-on' : ''}`} onClick={openOwn}>
                      <Thumb kind={file.kind} />
                      <span className="xd-doc-text">
                        <span className="xd-doc-name">{file.name}</span>
                        <span className="xd-doc-meta">
                          {file.size} ·{' '}
                          {phase === 'reading' ? 'reading…' : state.result ? 'read by Star' : phase === 'failed' ? 'not read' : 'ready to read'}
                        </span>
                      </span>
                      <span className="xd-doc-state">
                        {phase === 'reading' ? (
                          <span className="xd-spin" aria-label="Reading" />
                        ) : state.result ? (
                          fieldsOf(state.result).filter(toReview).length ? (
                            <span className="xd-doc-flag" aria-label="For review">
                              {fieldsOf(state.result).filter(toReview).length}
                            </span>
                          ) : (
                            <Check size={14} strokeWidth={2.8} className="xd-doc-ok" aria-label="Read" />
                          )
                        ) : (
                          <ArrowRight size={14} className="xd-doc-go" aria-hidden="true" />
                        )}
                      </span>
                    </button>
                  </li>
                </ul>
              </div>
            )}

            <div className="xd-docs-group">
              <p className="xd-rail-label">Samples</p>
              <ul className="xd-docs">
                {SAMPLES.map((s) => {
                  const on = !showFile && !idle && sample.id === s.id;
                  return (
                    <li key={s.id}>
                      <button type="button" className={`xd-doc${on ? ' is-on' : ''}`} onClick={() => runSample(s)} aria-pressed={on}>
                        <Thumb kind={s.kind} scan={s.scan} />
                        <span className="xd-doc-text">
                          <span className="xd-doc-name">{s.name}</span>
                          <span className="xd-doc-meta">{s.meta}</span>
                        </span>
                        <span className="xd-doc-state">{docState(s)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="xd-pipe-wrap">
              <p className="xd-rail-label">Pipeline</p>
              <ol className="xd-pipe">
                {PIPELINE.map((label, i) => {
                  const st = i < step ? 'done' : i === step ? 'on' : 'off';
                  const detail =
                    phase === 'reading'
                      ? i === 0
                        ? file.size
                        : i === 1 && step === 1
                          ? `${waited}s · usually 30–60s`
                          : null
                      : i === 1 && step >= 1
                      ? `${read.length} of ${fields.length} values`
                      : i === 2 && step >= 2
                        ? `Avg. ${avg}% · ${review.length} for review`
                        : i === 3 && step >= 3
                          ? 'Fields and JSON ready'
                          : i === 0 && step >= 0
                            ? sample.size
                            : null;
                  return (
                    <li key={label} className={`xd-pipe-step is-${st}`}>
                      <span className="xd-pipe-dot" aria-hidden="true">
                        {st === 'done' && <Check size={10} strokeWidth={3.4} />}
                      </span>
                      <span className="xd-pipe-text">
                        <span className="xd-pipe-label">{label}</span>
                        {detail && <span className="xd-pipe-detail">{detail}</span>}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <p className="xd-privacy">
            <Lock size={12} aria-hidden="true" />
            Samples stay in your browser. Your own MTR is sent securely to Star to be read.
          </p>
        </aside>

        {/* The page being read. */}
        <figure ref={viewerRef} className="xd-viewer" aria-label={showFile ? 'Your file' : 'The certificate'}>
          <div className="xd-col-head">
            <p className="xd-viewer-title">
              <span className="xd-viewer-ic" aria-hidden="true">
                <KindIcon kind={showFile ? file.kind : sample.kind} size={14} />
              </span>
              <span className="xd-viewer-name">{showFile ? file.name : idle ? 'No document open' : sample.name}</span>
            </p>
            <span className={`xd-status xd-status--${status.tone}`} aria-live="polite">
              {status.tone === 'run' && <span className="xd-status-pulse" aria-hidden="true" />}
              {status.tone === 'ok' && <Check size={12} strokeWidth={3} aria-hidden="true" />}
              {status.tone === 'warn' && <TriangleAlert size={12} aria-hidden="true" />}
              {status.tone === 'own' && <Mail size={11} aria-hidden="true" />}
              {status.text}
            </span>
            {phase === 'run' && (
              <span className="xd-open-bar" style={{ '--p': opening ? elapsed / OPEN_MS : 1 }} aria-hidden="true" />
            )}
          </div>
          <div className="xd-canvas">
            {showFile ? (
              <div className={`xd-own-doc xd-own-doc--${file.kind}${phase === 'reading' ? ' is-reading' : ''}`}>
                <div className="xd-own-page">
                  {file.kind === 'image' ? (
                    <img src={file.url} alt="" />
                  ) : (
                    <iframe src={`${file.url}#toolbar=0&navpanes=0&view=FitH`} title={file.name} tabIndex={-1} />
                  )}
                  {phase === 'reading' && <span className="xd-own-scan" aria-hidden="true" />}
                </div>
                <span className={`xd-own-tag is-${phase === 'reading' ? 'run' : real ? 'ok' : 'idle'}`}>
                  {phase === 'reading' ? (
                    <span className="xd-status-pulse" aria-hidden="true" />
                  ) : real ? (
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  ) : (
                    <Lock size={12} aria-hidden="true" />
                  )}
                  {phase === 'reading'
                    ? 'Star is reading your MTR'
                    : real
                      ? `Read by Star${sample.seconds ? ` in ${sample.seconds}s` : ''}`
                      : phase === 'failed'
                        ? 'Not read'
                        : 'Not sent yet'}
                </span>
              </div>
            ) : (
              <Paper sample={sample} cell={cell} reading={reading} readT={readT} runId={runId} paperRef={paperRef} />
            )}
            {idle && (
              <div className="xd-empty">
                <p className="xd-empty-title">Read a certificate</p>
                <p className="xd-empty-text">Pick a sample, or drop an MTR anywhere on this window.</p>
                <button type="button" className="mt-btn mt-btn--primary xd-empty-btn" onClick={() => runSample(SAMPLES[0])}>
                  Read the plate MTR
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </figure>

        {/* What was read. */}
        <section className="xd-insp" aria-label="Extracted fields">
          <div className="xd-col-head">
            <p className="xd-col-title">Extracted fields</p>
            <div className="xd-view" role="group" aria-label="Show the fields as">
              <button type="button" className={view === 'fields' ? 'is-on' : ''} onClick={() => setView('fields')} disabled={!done} aria-pressed={view === 'fields'}>
                <ListChecks size={13} aria-hidden="true" />
                Fields
              </button>
              <button type="button" className={view === 'json' ? 'is-on' : ''} onClick={() => setView('json')} disabled={!done} aria-pressed={view === 'json'}>
                <Braces size={13} aria-hidden="true" />
                JSON
              </button>
            </div>
          </div>

          {/* The fields always hold the panel's height, so the JSON or a
              visitor's file shows in their place without moving the page. */}
          <div className="xd-insp-body">
            <div className={`xd-fields${own || (done && view === 'json') ? ' is-hidden' : ''}`}>
              <div className="xd-kpis">
                <div className="xd-kpi">
                  <span className="xd-kpi-label">Fields read</span>
                  <span className="xd-kpi-value">
                    {shown.length}
                    <small>/{fields.length}</small>
                  </span>
                  <span className="xd-kpi-bar" style={{ '--p': fields.length ? shown.length / fields.length : 0 }} aria-hidden="true" />
                </div>
                <div className="xd-kpi">
                  <span className="xd-kpi-label">Avg. confidence</span>
                  <span className="xd-kpi-value">
                    {avg ?? '–'}
                    {avg != null && <small>%</small>}
                  </span>
                </div>
                <div className={`xd-kpi${reviewShown ? ' is-warn' : ''}`}>
                  <span className="xd-kpi-label">For review</span>
                  <span className="xd-kpi-value">{idle ? '–' : reviewShown}</span>
                </div>
              </div>

              {sample.groups.map((g, gi) => {
                const Icon = GROUP_ICONS[gi] || FileText;
                return (
                  <div key={g.title} className="xd-group">
                    <p className="xd-group-title">
                      <span className="xd-group-ic" aria-hidden="true">
                        <Icon size={13} />
                      </span>
                      {g.title}
                      <span className="xd-group-count">
                        {g.fields.filter(isShown).length}/{g.fields.length}
                      </span>
                    </p>
                    <ul>
                      {g.fields.map((f) => {
                        const on = isShown(f);
                        return (
                          <li key={f.k} data-row={f.k} className={`xd-row${on ? ' is-read' : ''}${focus === f.k ? ' is-focus' : ''}`} {...hover(f)}>
                            <span className="xd-row-label">{f.label}</span>
                            <span className="xd-row-value">
                              {on ? (
                                <>
                                  {f.value}
                                  {f.unit && <small> {f.unit}</small>}
                                </>
                              ) : (
                                <span className="xd-skel" aria-hidden="true" />
                              )}
                            </span>
                            <span className="xd-row-conf">
                              {on &&
                                (toReview(f) ? (
                                  <span className="xd-flag">
                                    <TriangleAlert size={11} aria-hidden="true" />
                                    Review
                                  </span>
                                ) : f.conf == null ? (
                                  <span className="xd-conf-na" title="Read from the table; no separate score">
                                    Read
                                  </span>
                                ) : (
                                  <span className="xd-meter" style={{ '--c': f.conf / 100 }}>
                                    <span className="xd-meter-track" aria-hidden="true">
                                      <span />
                                    </span>
                                    {f.conf}%
                                  </span>
                                ))}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            {phase === 'gate' && (
              <form className="xd-own xd-gate" onSubmit={submitEmail} noValidate>
                <span className="xd-own-ic xd-own-ic--v" aria-hidden="true">
                  <Mail size={22} />
                </span>
                <p className="xd-own-title">Read your MTR, live</p>
                <p className="xd-own-text">
                  Enter your work email and Star will read <b>{file.name}</b>: heat number, specs, chemistry and mechanicals. It takes about a minute.
                </p>
                <label className="xd-gate-field">
                  <span>Work email</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    aria-invalid={emailError ? 'true' : undefined}
                    aria-describedby={emailError ? 'xd-gate-err' : undefined}
                    required
                  />
                </label>
                {emailError && (
                  <p id="xd-gate-err" className="xd-gate-error" role="alert">
                    <TriangleAlert size={13} aria-hidden="true" />
                    {emailError}
                  </p>
                )}
                <button type="submit" className="mt-btn mt-btn--primary xd-btn-sm xd-gate-btn">
                  Read my MTR
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <p className="xd-gate-note">
                  Business email only. See our <a href="/privacy-policy/">privacy policy</a>.
                </p>
              </form>
            )}

            {phase === 'reading' && (
              <div className="xd-own" aria-live="polite">
                <span className="xd-own-ic xd-own-ic--v" aria-hidden="true">
                  <span className="xd-spin" />
                </span>
                <p className="xd-own-title">Reading your MTR</p>
                <p className="xd-own-text">
                  Star is finding each value on <b>{file.name}</b> and scoring how sure it is. This usually takes 30 to 60 seconds.
                </p>
                <span className="xd-read-bar" aria-hidden="true">
                  <span style={{ '--p': Math.min(0.94, waited / (SLOW_S * 1.15)) }} />
                </span>
                <p className="xd-read-time">
                  {waited}s{waited > SLOW_S ? ' · nearly there' : ''}
                </p>
              </div>
            )}

            {phase === 'failed' && (
              <div className="xd-own" role="alert">
                <span className="xd-own-ic xd-own-ic--warn" aria-hidden="true">
                  <TriangleAlert size={22} />
                </span>
                <p className="xd-own-title">That one didn’t go through</p>
                <p className="xd-own-text">{failure?.text}</p>
                <div className="xd-own-actions">
                  {failure?.retry !== false && (
                    <button type="button" className="mt-btn mt-btn--primary xd-btn-sm" onClick={retryOwn}>
                      <RotateCcw size={15} aria-hidden="true" />
                      Try again
                    </button>
                  )}
                  <a className={failure?.retry === false ? 'mt-btn mt-btn--primary xd-btn-sm' : 'xd-next'} href={cta.href}>
                    Book a proof review
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}

            {!own && done && view === 'json' && (
              <div className="xd-json-wrap">
                <button type="button" className="xd-copy" onClick={copy}>
                  {copied ? <Check size={13} strokeWidth={2.6} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <pre className="xd-json" tabIndex={0} aria-label="The record as JSON">
                  <code>
                    {json.split('\n').map((line, i) => (
                      <span key={i} className="xd-jl">
                        <span className="xd-jn" aria-hidden="true">
                          {i + 1}
                        </span>
                        {highlight(line)}
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            )}
          </div>

          <div className="xd-insp-foot">
            <p className="xd-foot-text">
              {done && review.length > 0 && (
                <>
                  <b>{review.map((f) => f.label).join(', ')}</b> goes to review{sample.note ? `, ${sample.note}` : ''}.
                </>
              )}
              {done && !review.length && (
                <>
                  <b>All {fields.length} fields</b> read with high confidence.
                </>
              )}
              {phase === 'run' && 'Each value lands here as it’s found.'}
              {idle && 'Fields fill in as the page is read.'}
              {phase === 'gate' && 'Your file is sent only after you confirm.'}
              {phase === 'reading' && 'Values land here once the page is read.'}
              {phase === 'failed' && 'Or run one of the samples.'}
            </p>
            {phase !== 'run' && phase !== 'reading' && phase !== 'gate' && (
              <button type="button" className="xd-next" onClick={() => runSample(done ? other : SAMPLES[0])}>
                {done ? `Try the ${other.id === 'scan' ? 'scanned' : 'plate'} MTR` : 'Run a sample'}
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      </div>

      <div ref={layerRef} className="xd-flights" aria-hidden="true" />
      <div className="xd-dropping" aria-hidden="true">
        <span>
          <ArrowUp size={18} strokeWidth={2.4} />
          Drop to add your MTR
        </span>
      </div>
    </div>
  );
}
