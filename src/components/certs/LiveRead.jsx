import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../home/Icon';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { MAX_FILE_BYTES, checkWorkEmail } from '../../../server/mtrExtract.js';

// The visitor's own MTR, read for real. Used by CertDemo on the MTR page
// (demo.live). After a work email (personal addresses aren't accepted),
// confirmed with a 6-digit code sent to it (server/mtrApi.js) and then
// remembered in this browser for 30 days, the file goes to /api/mtr-extract
// (server/mtrExtract.js), which sends it to Star's extraction service and
// answers with the certificate fields, the chemistry and the mechanical
// results, each with its confidence where the service gives one. They are
// shown the way the samples are. If the reading isn't available or fails,
// the visitor can still send the file to the team (onSend).
//
// A finished record is a list of sections that open and close. Its contents
// list is drawn in the demo's left column (contentsSlot, from CertDemo).

const API_URL = '/api/mtr-extract/'; // trailing slash: the site adds one to every address
const EMAIL_KEY = 'star-mtr-work-email';
const EMAIL_DAYS = 30; // a confirmed work email is remembered for a month, then asked again
const RESEND_S = 30; // wait before another code can be sent
const IMG_EDGE = 2400; // longest side an image is sent at
const SLOW_S = 45; // a read usually takes 30 to 60 seconds
const TOP_GAP = 84; // room for the floating section bar (matches .lr-toc's top in CertPages.css)
const REVIEW_BELOW = 80; // confidence (%) under which a value goes to review
const STEPS = ['Upload the file', 'Read the document', 'Find the fields', 'Structure the record'];

class UserError extends Error {}

// Stored as { email, at, pass }: pass is the server's proof that the code
// was entered ('' when the server asks for no code). Anything older than
// EMAIL_DAYS, or in an older form, is cleared so the visitor is asked again.
const forget = () => {
  try {
    localStorage.removeItem(EMAIL_KEY);
  } catch {
    // No storage at all.
  }
};
const readStored = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(EMAIL_KEY) || 'null');
    if (saved?.email && typeof saved.pass === 'string' && Date.now() - saved.at < EMAIL_DAYS * 864e5) return saved;
  } catch {
    // Unreadable: cleared below.
  }
  forget();
  return null;
};
const store = (email, pass) => {
  try {
    localStorage.setItem(EMAIL_KEY, JSON.stringify({ email, at: Date.now(), pass }));
  } catch {
    // No storage: they'll be asked again next time.
  }
};
const post = async (body, signal) => {
  const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal });
  return { res, out: await res.json().catch(() => null) };
};

export const kindOf = (file) =>
  file.type === 'application/pdf' || /\.pdf$/i.test(file.name) ? 'pdf' : /^image\/(jpeg|png)$/.test(file.type) || /\.(jpe?g|png)$/i.test(file.name) ? 'image' : null;

// A PDF goes as it is (the service takes up to MAX_FILE_BYTES); a large
// image is redrawn smaller as a JPEG so it fits.
export const liveTooBig = (file) => kindOf(file) === 'pdf' && file.size > MAX_FILE_BYTES;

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
      name = `${name.replace(/\.(png|jpe?g)$/i, '')}.jpg`;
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

const fieldsOf = (result) => result.groups.flatMap((g) => g.fields);
// "ASTM A240" -> ["ASTM", "A240"]; a name without a standards body stays whole.
const splitSpec = (s) => {
  const m = /^(ASTM|ASME|EN|DIN|JIS|ISO|API|AISI|SAE|AS|BS|GB|IS|NACE|AWS|UNS|CSA|GOST|KS)\b[\s/-]*(.+)$/i.exec(s);
  return m ? [m[1].toUpperCase(), m[2]] : [null, s];
};
const toReview = (f) => Boolean(f.check) || (f.conf != null && f.conf < REVIEW_BELOW);

// The record as the JSON an ERP or quality system would take in.
function recordOf(name, result) {
  const record = { document: name };
  for (const f of fieldsOf(result)) {
    let at = record;
    for (const key of f.path.slice(0, -1)) {
      if (!at[key]) at[key] = {};
      at = at[key];
    }
    at[f.path[f.path.length - 1]] = f.list ?? f.num ?? f.value;
  }
  if (result.pages) record.pages = result.pages;
  record.for_review = fieldsOf(result).filter(toReview).map((f) => f.label);
  if (result.tables?.length) {
    record.tables = result.tables.map((t) => ({
      columns: t.cols.map((c) => `${c.label}${c.scale ? ` (printed × ${c.scale})` : ''}${c.alt?.length ? ` (also read as ${c.alt.join(', ')})` : ''}`),
      ...(t.units?.some(Boolean) ? { units: t.units } : {}),
      rows: t.rows.map((r) => r.map((c) => c.value)),
    }));
  }
  if (result.text?.length) record.text = result.text.map((l) => l.text);
  return JSON.stringify(record, null, 2);
}

function stageOf(s) {
  if (s < 3) return 'Uploading…';
  if (s < 12) return 'Reading document…';
  if (s < SLOW_S) return 'Finding fields…';
  return 'Still reading…';
}

export default function LiveRead({ demo, file, contentsSlot, onSend, onAnother, onPhase }) {
  const kind = kindOf(file);
  const [email, setEmail] = useState(() => readStored()?.email || '');
  const [emailError, setEmailError] = useState('');
  const [phase, setPhase] = useState(() => (checkWorkEmail(readStored()?.email).ok ? 'reading' : 'gate'));
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [ticket, setTicket] = useState('');
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const codeRef = useRef(null);
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null); // { text, retry }
  const [secs, setSecs] = useState(0);
  const [view, setView] = useState('record');
  const [copied, setCopied] = useState(false);
  const sections = useMemo(() => (result ? sectionsOf(result) : []), [result]);
  const [open, setOpen] = useState(() => new Set()); // ids of the open sections
  const [goTo, setGoTo] = useState(null); // { id } of the section to bring into view
  const reduce = usePrefersReducedMotion();
  const [url, setUrl] = useState('');
  const request = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  useEffect(() => onPhase?.(phase), [phase, onPhase]);

  // A new record opens on what people look for first; the rest stays closed.
  useEffect(() => setOpen(new Set(sections.filter((s) => s.first).map((s) => s.id))), [sections]);

  // From the contents list: once the section is open, bring it into view and
  // move the focus to its heading.
  useEffect(() => {
    if (!goTo) return;
    const el = document.getElementById(goTo.id);
    if (!el) return;
    // Under the page's floating section bar; near the end of the record, only
    // as far as keeps the whole contents list in view.
    const toc = contentsSlot?.querySelector('.lr-toc');
    let by = el.getBoundingClientRect().top - TOP_GAP;
    if (toc) by = Math.min(by, contentsSlot.parentElement.getBoundingClientRect().bottom - toc.offsetHeight - TOP_GAP - 28);
    window.scrollBy({ top: by, behavior: reduce ? 'auto' : 'smooth' });
    el.querySelector('.lr-toggle')?.focus({ preventScroll: true });
  }, [goTo, reduce, contentsSlot]);

  const read = async (mail, pass) => {
    request.current?.abort();
    const ctrl = new AbortController();
    request.current = ctrl;
    setFailure(null);
    setResult(null);
    setPhase('reading');
    const fail = (text, retry = true) => {
      setFailure({ text, retry });
      setPhase('failed');
    };
    try {
      const { base64, filename } = await encode(file, kind);
      const { res, out } = await post({ email: mail, pass, filename, base64 }, ctrl.signal);
      if (ctrl.signal.aborted) return;
      if (out?.field === 'email') {
        // A pass the server no longer takes (or none): confirm the email again.
        if (out.needCode) forget();
        setEmailError(out.error);
        setPhase('gate');
        return;
      }
      if (res.status === 503 || (res.status === 404 && !out)) {
        fail('Live reading isn’t available right now. Send the file to our team and we’ll walk you through what Star finds.', false);
        return;
      }
      if (!res.ok || !out?.ok) throw new UserError(out?.error || 'We couldn’t read that file just now. Try again in a minute.');
      if (!out.groups?.length) {
        fail('Star couldn’t find MTR fields in that file. Check that it’s a mill test report, or send it to our team.', false);
        return;
      }
      setResult(out);
      setView('record');
      setPhase('done');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      fail(err instanceof UserError ? err.message : 'We couldn’t reach the reader. Check your connection and try again.');
    }
  };

  // Start at once when the email is already known; abort on unmount or a new file.
  useEffect(() => {
    const saved = readStored();
    if (checkWorkEmail(saved?.email).ok) read(saved.email, saved.pass);
    return () => request.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file]);

  // The clock while reading.
  useEffect(() => {
    if (phase !== 'reading') return undefined;
    setSecs(0);
    const begin = Date.now();
    const id = setInterval(() => setSecs((Date.now() - begin) / 1000), 250);
    return () => clearInterval(id);
  }, [phase]);

  // The wait before another code can be sent.
  useEffect(() => {
    if (resendIn <= 0) return undefined;
    const id = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [resendIn]);

  useEffect(() => {
    if (phase === 'code') codeRef.current?.focus();
  }, [phase]);

  // Ask the server to email a code. It answers verify: false when codes
  // aren't switched on, and then the email alone is enough.
  const askCode = async (mail) => {
    setBusy(true);
    try {
      const { res, out } = await post({ action: 'code', email: mail });
      if (out?.ok && out.verify === false) {
        store(mail, '');
        read(mail, '');
        return;
      }
      if (!res.ok || !out?.ok) {
        if (phase === 'code') setCodeError(out?.error || 'We couldn’t send the code just now. Try again in a minute.');
        else setEmailError(out?.error || 'We couldn’t send the code just now. Try again in a minute.');
        return;
      }
      setTicket(out.ticket);
      setCode('');
      setCodeError('');
      setResendIn(RESEND_S);
      setPhase('code');
    } catch {
      const text = 'We couldn’t reach the server. Check your connection and try again.';
      if (phase === 'code') setCodeError(text);
      else setEmailError(text);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (busy) return;
    const who = checkWorkEmail(email);
    if (!who.ok) {
      setEmailError(who.error);
      emailRef.current?.focus();
      return;
    }
    setEmailError('');
    setEmail(who.email);
    askCode(who.email);
  };

  const confirm = async (e) => {
    e.preventDefault();
    if (busy) return;
    const digits = code.replace(/\D/g, '');
    if (digits.length !== 6) {
      setCodeError('Enter the 6-digit code from the email.');
      codeRef.current?.focus();
      return;
    }
    setBusy(true);
    try {
      const { out } = await post({ action: 'verify', email, code: digits, ticket });
      if (!out?.ok) {
        setCodeError(out?.error || 'That code isn’t right. Check the email and try again.');
        if (out?.expired) setResendIn(0);
        codeRef.current?.focus();
        return;
      }
      store(email, out.pass);
      read(email, out.pass);
    } catch {
      setCodeError('We couldn’t reach the server. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  };

  const fileMeta = `Your ${demo.short} · ${kind === 'pdf' ? 'PDF' : 'Image'}`;

  if (phase === 'code') {
    return (
      <form className="md-gate" onSubmit={confirm} noValidate>
        <span className="md-gate-ic"><Icon name="mail" /></span>
        <h4>Check your email</h4>
        <p>We sent a 6-digit code to <b>{email}</b>. Enter it and Star reads <b>{file.name}</b>.</p>
        <label className="md-gate-l" htmlFor="md-gate-code">Verification code</label>
        <div className="md-gate-row">
          <input
            ref={codeRef}
            id="md-gate-code"
            className="md-gate-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="000000"
            value={code}
            aria-invalid={codeError ? 'true' : undefined}
            aria-describedby={codeError ? 'md-gate-err' : 'md-gate-hint'}
            onChange={(e) => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setCodeError(''); }}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>Verify and read</button>
        </div>
        {codeError && <p className="md-gate-err" id="md-gate-err" role="alert">{codeError}</p>}
        <p className="md-gate-note" id="md-gate-hint"><Icon name="clock" />The code expires in 10 minutes. Check spam if it isn’t in your inbox.</p>
        <div className="md-gate-links">
          <button type="button" className="md-gate-alt" disabled={busy || resendIn > 0} onClick={() => askCode(email)}>
            {resendIn > 0 ? `Send a new code in ${resendIn}s` : 'Send a new code'}
          </button>
          <button type="button" className="md-gate-alt" onClick={() => { setPhase('gate'); setCodeError(''); setTicket(''); }}>Use a different email</button>
        </div>
      </form>
    );
  }

  if (phase === 'gate') {
    return (
      <form className="md-gate" onSubmit={submit} noValidate>
        <span className="md-gate-ic"><Icon name="doc" /></span>
        <h4>Read your {demo.short} live</h4>
        <p>Enter your work email and we’ll send a code to confirm it. Then Star reads <b>{file.name}</b>. Personal addresses such as Gmail or Outlook aren’t accepted.</p>
        <label className="md-gate-l" htmlFor="md-gate-email">Work email</label>
        <div className="md-gate-row">
          <input
            ref={emailRef}
            id="md-gate-email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            value={email}
            aria-invalid={emailError ? 'true' : undefined}
            aria-describedby={emailError ? 'md-gate-err' : undefined}
            onChange={(e) => { setEmail(e.target.value); setEmailError(''); }}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Email me a code'}</button>
        </div>
        {emailError && <p className="md-gate-err" id="md-gate-err" role="alert">{emailError}</p>}
        <p className="md-gate-note"><Icon name="shield" />Your file is used only for this reading.</p>
        <button type="button" className="md-gate-alt" onClick={onSend}>Send it to our team instead</button>
      </form>
    );
  }

  const done = phase === 'done';
  const failed = phase === 'failed';
  const fields = result ? fieldsOf(result) : [];
  const review = fields.filter(toReview);
  const scored = fields.filter((f) => f.conf != null);
  const avg = scored.length ? Math.round(scored.reduce((n, f) => n + f.conf, 0) / scored.length) : null;
  const status = done ? (review.length ? `${review.length} to review` : 'Ready') : failed ? 'Not read' : stageOf(secs);
  const bar = done ? 100 : failed ? 0 : Math.min(94, (secs / 50) * 100);
  const step = done ? STEPS.length : secs < 3 ? 0 : secs < 12 ? 1 : 2;
  const json = done ? recordOf(file.name, result) : '';
  const meta = done
    ? [`${fields.length} fields`, result.seconds ? `${result.seconds} s` : null, result.pages ? `${result.pages} ${result.pages === 1 ? 'page' : 'pages'}` : null].filter(Boolean).join(' · ')
    : failed
      ? 'Not read'
      : `${secs.toFixed(0)} s`;

  const toggle = (id) => setOpen((was) => {
    const now = new Set(was);
    if (!now.delete(id)) now.add(id);
    return now;
  });
  const visit = (id) => {
    setView('record');
    setOpen((was) => new Set(was).add(id));
    setGoTo({ id });
  };
  const allOpen = sections.length > 0 && sections.every((s) => open.has(s.id));
  const toggleAll = () => setOpen(new Set(allOpen ? [] : sections.map((s) => s.id)));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // No clipboard (refused, or an insecure page): nothing to do.
    }
  };
  const download = () => {
    const href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = href;
    a.download = `${file.name.replace(/\.[^.]+$/, '')}-star.json`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  const docView = (reading) => (
    <div className={`lr-doc${reading ? ' is-reading' : ''}`}>
      {url && (kind === 'image'
        ? <img src={url} alt={`Your file, ${file.name}`} />
        : (
          <object data={`${url}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" aria-label={`Your file, ${file.name}`}>
            <span className="lr-doc-fb"><Icon name="doc" /><b>{file.name}</b><a href={url} target="_blank" rel="noopener noreferrer">Open the file</a></span>
          </object>
        ))}
      {reading && <i className="md-own-beam" aria-hidden="true" />}
    </div>
  );

  return (
    <>
      <div className="md-right-h">
        <div>
          <b>{done ? 'Extraction result' : 'Extracted fields'}</b>
          <span>{meta}</span>
        </div>
        {done && (
          <div className="md-view lr-tabs" role="group" aria-label="Result view">
            {[['record', 'Record'], ['source', 'Text & tables'], ['doc', 'Document'], ['json', 'JSON']].map(([v, label]) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{label}</button>
            ))}
          </div>
        )}
      </div>

      <div className={`md-run${done ? ' is-done' : ''}${done && review.length ? ' is-review' : ''}${failed ? ' is-failed' : ''}`}>
        <span className="md-run-doc"><Icon name="doc" /></span>
        <div className="md-run-txt">
          <b>{file.name}</b>
          <small>{done ? `Read live by Star${result.classification ? ` · ${result.classification}` : ''}` : fileMeta}</small>
        </div>
        <span className="md-run-st">
          {done ? <Icon name={review.length ? 'alert' : 'check'} /> : failed ? <Icon name="alert" /> : <i className="md-spin" aria-hidden="true" />}
          {status}
        </span>
        <span className="md-run-bar" aria-hidden="true"><i style={{ width: `${bar}%` }} /></span>
      </div>
      <p className="md-sr" aria-live="polite">
        {done ? `Done. ${fields.length} fields read from ${file.name}.` : failed ? failure?.text : 'Reading your file.'}
      </p>

      {failed && (
        <div className="md-fail" role="alert">
          <span><Icon name="alert" /></span>
          <p>{failure?.text}</p>
        </div>
      )}

      {!done && !failed && (
        <div className="lr-wait">
          {docView(true)}
          <ol className="lr-steps" aria-label="Progress">
            {STEPS.map((label, i) => (
              <li key={label} className={i < step ? 'is-done' : i === step ? 'is-on' : undefined}>
                <span aria-hidden="true">{i < step ? <Icon name="check" /> : i === step ? <i className="md-spin" /> : null}</span>
                {label}
              </li>
            ))}
          </ol>
        </div>
      )}

      {done && contentsSlot && createPortal(<Contents sections={sections} live={view === 'record'} onVisit={visit} />, contentsSlot)}
      {done && view === 'record' && (
        <Record result={result} sections={sections} fields={fields} review={review} avg={avg} open={open} onToggle={toggle} allOpen={allOpen} onToggleAll={toggleAll} />
      )}
      {done && view === 'source' && <Source result={result} />}
      {done && view === 'doc' && docView(false)}
      {done && view === 'json' && (
        <div className="lr-json">
          <div className="lr-json-bar">
            <span>{file.name.replace(/\.[^.]+$/, '')}-star.json</span>
            <button type="button" onClick={copy}><Icon name={copied ? 'check' : 'copy'} />{copied ? 'Copied' : 'Copy'}</button>
          </div>
          <pre className="md-json" tabIndex={0} aria-label="The record as JSON">{json}</pre>
        </div>
      )}

      {done && (
        <div className={`md-verdict is-${review.length ? 'review' : 'ok'} is-in`}>
          <span><Icon name={review.length ? 'alert' : 'check'} /></span>
          <div>
            <b>{review.length ? `${review.length} ${review.length === 1 ? 'field goes' : 'fields go'} to review` : 'Every field read'}</b>
            <small>
              {review.length
                ? `${review.length > 5 ? `${review.slice(0, 4).map((f) => f.label).join(', ')} and ${review.length - 4} more` : review.map((f) => f.label).join(', ')} ${review.some((f) => f.check) ? 'need checking against the certificate' : `read with under ${REVIEW_BELOW}% confidence`}, so a person checks ${review.length === 1 ? 'it' : 'them'} before release. ${review.length === 1 ? 'It’s' : 'Each is'} marked in amber above.`
                : `Each scored value came back with ${REVIEW_BELOW}% confidence or more.`}
            </small>
            {review.length > 0 && <p className="lr-flow">Your workflow will be defined with your requirements.</p>}
          </div>
        </div>
      )}
      {!done && !failed && secs >= SLOW_S && <p className="md-own-slow">Most {demo.short}s take 30 to 60 seconds to read.</p>}

      <div className="md-again">
        {done && (
          <button type="button" className="is-main" onClick={download}>
            <Icon name="download" />Download JSON
          </button>
        )}
        {failed && failure?.retry && (
          <button type="button" onClick={() => read(checkWorkEmail(email).email, readStored()?.pass || '')}>
            <Icon name="play" />Try again
          </button>
        )}
        {(done || failed) && (
          <button type="button" onClick={onAnother}>
            <Icon name="doc" />Read another {demo.short}
          </button>
        )}
        <button type="button" onClick={onSend}>
          Send it to our team<Icon name="right" />
        </button>
      </div>
    </>
  );
}

// A value's confidence: a thin meter with the score, "Review" under the
// threshold, or nothing where the service gives no score.
function Conf({ f, bar = false }) {
  if (f.conf == null) return null;
  const flag = toReview(f);
  return (
    <span className={`lr-conf${flag ? ' is-review' : ''}`}>
      {bar && <i aria-hidden="true"><i style={{ '--c': f.conf / 100 }} /></i>}
      {flag ? `Review · ${f.conf}%` : `${f.conf}%`}
    </span>
  );
}

// A number counting up to its value when the record appears.
function Count({ to }) {
  const reduce = usePrefersReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce || !to) {
      setN(to);
      return undefined;
    }
    let frame;
    const begin = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - begin) / 700);
      setN(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, reduce]);
  return n;
}

const TOP = ['heat', 'grade', 'ctype'];
const symOf = (f) => (f.path?.[f.path.length - 1] || f.label).replace(/_\d+$/, '');
const nameOf = (f) => f.label.replace(/\s*\([^)]*\)\s*$/, '');
const KIND_BY_TITLE = { Certificate: 'cert', 'Chemical composition': 'chem', 'Mechanical properties': 'mech' };
const kindOfGroup = (g) => g.kind || KIND_BY_TITLE[g.title] || 'more';
const withUnit = (f) => (f.unit ? (f.unit === '%' ? `${f.value}%` : `${f.value} ${f.unit}`) : f.value);
const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

// The record's sections, in order: each part of the certificate, with a
// certificate of several heats giving each heat one section (its chemistry,
// mechanical results and tests together). `first` ones start open.
const HEAT_TITLE = /^(.*?) · Heat (.+)$/;
function sectionsOf(result) {
  const cert = result.groups.filter((g) => kindOfGroup(g) === 'cert');
  const list = [];
  if (cert.length) list.push({ title: 'Material identity', kind: 'cert', parts: cert, first: true });
  for (const g of result.groups) {
    const kind = kindOfGroup(g);
    if (kind === 'cert' || (!g.fields.length && !g.tables?.length)) continue;
    const m = HEAT_TITLE.exec(g.title);
    if (!m) {
      list.push({ title: g.title, kind, parts: [g], first: kind === 'chem' || kind === 'mech' });
      continue;
    }
    const at = list.find((s) => s.heat === m[2]);
    if (at) at.parts.push(g);
    else list.push({ title: `Heat ${m[2]}`, heat: m[2], kind: 'heat', parts: [g], first: !list.some((s) => s.heat) });
  }
  return list.map((s, i) => ({ ...s, id: `mtr-part-${i + 1}`, meta: metaOf(s), low: s.parts.flatMap((g) => g.fields).filter(toReview).length }));
}

function metaOf({ kind, parts }) {
  const n = parts.reduce((sum, g) => sum + g.fields.length, 0);
  const rows = parts.reduce((sum, g) => sum + (g.tables || []).reduce((t, x) => t + x.rows.length, 0), 0);
  if (kind === 'heat') {
    const of = (k) => parts.filter((g) => kindOfGroup(g) === k).reduce((sum, g) => sum + g.fields.length, 0);
    return [of('chem') && count(of('chem'), 'element', 'elements'), of('mech') && count(of('mech'), 'result', 'results')].filter(Boolean).join(' · ') || count(n, 'field', 'fields');
  }
  if (kind === 'chem') return count(n, 'element', 'elements');
  if (kind === 'mech') return count(n, 'result', 'results');
  if (kind === 'specs') return count(n, 'standard', 'standards');
  if (rows) return count(rows, 'row', 'rows');
  if (kind === 'other' || kind === 'unclear') return count(n, 'reading', 'readings');
  return count(n, 'field', 'fields');
}

// The contents list beside the record: a click opens that section and brings
// it into view; the one being read is marked as the page scrolls.
function Contents({ sections, live, onVisit }) {
  const [at, setAt] = useState(null);
  const picked = useRef(null); // the section just clicked stays marked until the visitor scrolls
  const listRef = useRef(null);

  useEffect(() => {
    if (!live) {
      setAt(null);
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      let now = picked.current || sections[0]?.id;
      if (!picked.current) for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 130) now = s.id;
      }
      setAt(now);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onHand = (e) => { if (!e.target.closest?.('.lr-toc')) picked.current = null; };
    const HAND = ['wheel', 'touchmove', 'pointerdown', 'keydown'];
    update();
    HAND.forEach((t) => window.addEventListener(t, onHand, { passive: true }));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      HAND.forEach((t) => window.removeEventListener(t, onHand));
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections, live]);

  // Keep the marked line in sight when the list itself scrolls.
  useEffect(() => {
    const list = listRef.current;
    const on = list?.querySelector('[aria-current]');
    if (!on || list.scrollHeight <= list.clientHeight) return;
    const top = on.offsetTop - list.offsetTop;
    if (top < list.scrollTop + 8) list.scrollTop = top - 8;
    else if (top + on.offsetHeight > list.scrollTop + list.clientHeight - 8) list.scrollTop = top + on.offsetHeight - list.clientHeight + 8;
  }, [at]);

  return (
    <nav className="lr-toc" aria-label="Extracted information">
      <p className="lr-toc-h">Extracted information<small>{count(sections.length, 'section', 'sections')}</small></p>
      <ul ref={listRef}>
        {sections.map((s) => (
          <li key={s.id}>
            <button type="button" aria-current={at === s.id ? 'true' : undefined} onClick={() => { picked.current = s.id; setAt(s.id); onVisit(s.id); }}>
              <span><b>{s.title}</b>{s.low > 0 ? <i>{s.low} to review</i> : <small>{s.meta}</small>}</span>
              <Icon name="arr" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// The record: the headline numbers, then its sections, each opening and
// closing under its own heading.
function Record({ result, sections, fields, review, avg, open, onToggle, allOpen, onToggleAll }) {
  return (
    <div className="lr">
      <dl className="lr-kpis" style={{ '--i': 0 }}>
        <div><dt>Fields extracted</dt><dd><Count to={fields.length} /></dd></div>
        <div><dt>Avg. confidence</dt><dd>{avg == null ? '–' : <><Count to={avg} /><small>%</small></>}</dd></div>
        <div className={review.length ? 'is-warn' : 'is-ok'}><dt>For review</dt><dd><Count to={review.length} /></dd></div>
        <div><dt>Read time</dt><dd>{result.seconds ? <><Count to={result.seconds} /><small> s</small></> : '–'}</dd></div>
      </dl>
      <SectionBar n={sections.length} allOpen={allOpen} onToggleAll={onToggleAll} />
      {sections.map((s, i) => (
        <Section key={s.id} {...s} i={i + 2} quiet={s.kind === 'unclear'} on={open.has(s.id)} onToggle={() => onToggle(s.id)}>
          {s.parts.map((g) => (s.kind === 'heat' ? (
            <div key={g.title} className="lr-part">
              <h6>{HEAT_TITLE.exec(g.title)?.[1] || g.title}</h6>
              <Part g={g} />
            </div>
          ) : <Part key={g.title} g={g} />))}
        </Section>
      ))}
    </div>
  );
}

function SectionBar({ n, allOpen, onToggleAll }) {
  return (
    <div className="lr-bar" style={{ '--i': 1 }}>
      <span>{count(n, 'section', 'sections')}</span>
      <button type="button" onClick={onToggleAll}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
    </div>
  );
}

// A section that opens and closes under its own heading.
function Section({ id, title, meta, low = 0, quiet = false, i, on, onToggle, children }) {
  return (
    <section id={id} className={`lr-card lr-sec${on ? ' is-open' : ''}${quiet ? ' is-quiet' : ''}`} style={{ '--i': Math.min(i, 8) }}>
      <h5 className="lr-h">
        <button type="button" className="lr-toggle" aria-expanded={on} aria-controls={`${id}-body`} onClick={onToggle}>
          <span className="lr-toggle-t">{title}</span>
          <small>{meta}</small>
          {low > 0 && <i className="lr-low">{low} to review</i>}
          <Icon name="arr" />
        </button>
      </h5>
      <div className="lr-sec-b" id={`${id}-body`} hidden={!on}>{children}</div>
    </section>
  );
}

// One part of the record in the form that suits it: the identity, the
// standards as a register, the chemistry as element tiles, the mechanical
// results, lists of coils and items as tables, the parties with their
// addresses, the tests and remarks, and the remaining readings as lists.
function Part({ g }) {
  const kind = kindOfGroup(g);
  if (kind === 'cert') {
    const top = TOP.map((k) => g.fields.find((f) => f.k === k)).filter(Boolean);
    const spec = g.fields.find((f) => f.k === 'spec'); // older results kept the specs with the certificate
    const rest = g.fields.filter((f) => !TOP.includes(f.k) && f.k !== 'spec');
    return (
      <>
        {top.length > 0 && (
          <div className="lr-id">
            {top.map((f) => {
              const list = f.list || (f.k === 'heat' && f.value.includes(', ') ? f.value.split(', ') : null);
              return (
                <div key={f.k} className={`lr-id-main${toReview(f) ? ' is-review' : ''}${list && f.k === 'heat' ? ' is-wide' : ''}`}>
                  <span>{list && f.k === 'heat' ? 'Heat numbers' : f.label}</span>
                  {list ? (
                    <ul className={`lr-grades${f.k === 'heat' ? ' is-mono' : ''}`}>
                      {list.map((x, i) => <li key={x} className={i === 0 && f.k !== 'heat' ? 'is-first' : undefined}>{x}</li>)}
                    </ul>
                  ) : (
                    <b className={f.k === 'heat' ? 'is-mono' : undefined}>{f.value}</b>
                  )}
                  <Conf f={f} />
                </div>
              );
            })}
          </div>
        )}
        {spec && <Standards fields={(spec.list || [spec.value]).map((v) => ({ k: v, label: v, value: v, conf: spec.conf }))} />}
        {rest.length > 0 && <FieldGrid fields={rest} />}
      </>
    );
  }
  if (kind === 'specs') return <Standards fields={g.fields} />;
  if (kind === 'chem') {
    const unit = g.fields[0].unit;
    return (
      <>
        <p className="lr-unit">
          Values in {unit === '%' || !unit ? 'weight %' : unit}
          {g.fields.some((f) => f.scale) && `. The certificate prints them multiplied by ${[...new Set(g.fields.map((f) => f.scale).filter(Boolean))].sort((a, b) => a - b).map((n) => n.toLocaleString('en-US')).join(' or ')}, so each is converted here.`}
          {g.fields.some((f) => f.check) && '. Those marked in amber may be printed with a multiplier, so check them against the certificate.'}
        </p>
        <ul className="lr-chem">
          {g.fields.map((f, i) => (
            <li key={f.k} className={toReview(f) ? 'is-review' : undefined} style={{ '--j': i }} title={f.label}>
              <span className="lr-el">{symOf(f)}</span>
              <b>{f.value}{f.unit && f.unit !== '%' && <small> {f.unit}</small>}</b>
              <span className="lr-el-name">{nameOf(f)}</span>
              {f.scale && <span className="lr-limit">Printed {f.printed}</span>}
              {f.limit && <span className="lr-limit">Spec {f.limit}</span>}
              {f.conf != null ? <Conf f={f} bar /> : <span className="lr-conf is-na">No score</span>}
            </li>
          ))}
        </ul>
      </>
    );
  }
  if (kind === 'mech') {
    return (
      <>
        {g.items?.length > 0 && <p className="lr-unit">{g.items.length === 1 ? 'Item' : 'Items'} {g.items.join(', ')}</p>}
        <ul className="lr-mech">
          {g.fields.map((f) => (
            <li key={f.k} className={toReview(f) ? 'is-review' : undefined}>
              <span>{f.label}</span>
              <b>{f.value}{f.unit && <small>{f.unit === '%' ? '%' : ` ${f.unit}`}</small>}</b>
              {(f.limit || f.conf != null) && (
                <span className="lr-mech-foot">
                  {f.limit && <span className="lr-limit">Spec {f.limit}</span>}
                  <Conf f={f} />
                </span>
              )}
            </li>
          ))}
        </ul>
      </>
    );
  }
  if (g.tables?.length) return g.tables.map((t, i) => <DataTable key={i} table={t} />);
  if (kind === 'parties' || kind === 'tests') {
    const plain = g.fields.filter((f) => !f.block && !f.country);
    const blocks = g.fields.filter((f) => f.block);
    const countries = g.fields.filter((f) => f.country);
    return (
      <>
        {plain.length > 0 && <FieldGrid fields={plain} />}
        {kind === 'parties' && blocks.length > 0 && (
          <ul className="lr-addr">
            {blocks.map((f) => (
              <li key={f.k} className={toReview(f) ? 'is-review' : undefined}>
                <span className="lr-addr-h">{f.label}<Conf f={f} /></span>
                <address>{f.value}</address>
              </li>
            ))}
          </ul>
        )}
        {kind === 'tests' && blocks.map((f) => (
          <div key={f.k} className={`lr-note${toReview(f) ? ' is-review' : ''}`}>
            <span className="lr-addr-h">{f.label}<Conf f={f} /></span>
            <p>{f.value}</p>
          </div>
        ))}
        {countries.length > 0 && (
          <div className="lr-ctry">
            <span className="lr-addr-h">Countries named on the certificate</span>
            <ul>
              {countries.map((f) => (
                <li key={f.k} className={toReview(f) ? 'is-review' : undefined}>
                  {f.value}<Conf f={f} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </>
    );
  }
  if (kind === 'other' || kind === 'unclear') {
    return (
      <>
        {kind === 'unclear' && <p className="lr-unit">Read with under 50% confidence, or not readable as a standard</p>}
        <table className="lr-kv">
          <tbody>
            {g.fields.map((f) => (
              <tr key={f.k} className={toReview(f) ? 'is-review' : undefined}>
                <th scope="row">{f.label}</th>
                <td>{withUnit(f)}</td>
                <td className="lr-kv-c">{f.conf != null ? `${f.conf}%` : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    );
  }
  return <FieldGrid fields={g.fields} />;
}

// The standards as a register: body, number, revision and class, each with
// its confidence; those under the threshold are marked.
function Standards({ fields }) {
  return (
    <ul className="lr-std">
      {fields.map((f) => {
        const [body, code] = f.body ? [f.body, f.code] : splitSpec(f.label);
        return (
          <li key={f.k} className={toReview(f) ? 'is-review' : undefined}>
            <a href="#standards" title={f.conf != null ? `${f.value} · ${f.conf}% confidence` : f.value}>
              {body && <small>{body}</small>}
              <b>{code}</b>
              {f.rev && <span className="lr-std-rev">/{f.rev}</span>}
              {f.extra && <span className="lr-std-x">{f.extra}</span>}
            </a>
            {f.conf != null && <i>{f.conf}%</i>}
          </li>
        );
      })}
    </ul>
  );
}

function FieldGrid({ fields }) {
  return (
    <dl className="lr-grid">
      {fields.map((f) => (
        <div key={f.k} className={`${toReview(f) ? 'is-review' : ''}${f.block ? ' is-block' : ''}`.trim() || undefined}>
          <dt>{f.label}<Conf f={f} /></dt>
          <dd>{withUnit(f)}</dd>
        </div>
      ))}
    </dl>
  );
}

// A table as the service read it: the headings, a row of units if there is
// one, and each cell with its confidence.
function DataTable({ table: t, scores = false }) {
  const units = t.units?.some(Boolean) ? t.units : t.cols.some((c) => c.unit) ? t.cols.map((c) => c.unit || '') : null;
  return (
    <div className="lr-table-wrap" tabIndex={0}>
      <table className="lr-table">
        <thead>
          <tr>{t.cols.map((c, ci) => <th key={ci} scope="col">{c.label || `Column ${ci + 1}`}{c.scale && <small className="lr-th-alt">printed × {c.scale.toLocaleString('en-US')}</small>}{c.alt?.length > 0 && <small className="lr-th-alt">also read as {c.alt.join(', ')}</small>}</th>)}</tr>
          {units && <tr className="lr-table-u">{units.map((u, ci) => <th key={ci} scope="col">{u}</th>)}</tr>}
        </thead>
        <tbody>
          {t.rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((cell, ci) => (
                <td key={ci} className={cell.value && cell.conf != null && cell.conf < REVIEW_BELOW ? 'is-review' : undefined}>
                  {cell.value || '—'}
                  {scores && cell.conf != null && cell.value && <small>{cell.conf}%</small>}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// The tables exactly as the service read them, and the page's text line by
// line, so nothing it returned is out of sight.
function Source({ result }) {
  const tables = result.tables || [];
  const text = result.text || [];
  const pages = new Set(text.map((l) => l.page)).size > 1;
  const name = (t, i) => (t.kind === 'chem' ? 'Chemistry table' : t.kind === 'mech' ? 'Mechanical table' : t.kind === 'items' ? 'Item table' : `Table ${i + 1}`);
  const parts = [
    ...tables.map((t, i) => ({
      id: `mtr-table-${i + 1}`,
      title: name(t, i),
      meta: `${count(t.cols.length, 'column', 'columns')} · ${count(t.rows.length, 'row', 'rows')}`,
      body: <DataTable table={t} scores />,
    })),
    ...(text.length ? [{
      id: 'mtr-text',
      title: 'Text read from the document',
      meta: `${count(text.length, 'line', 'lines')}${pages ? ` · ${new Set(text.map((l) => l.page)).size} pages` : ''}`,
      body: (
        <ol className="lr-text">
          {text.map((l, i) => (
            <li key={i} className={toReview(l) ? 'is-review' : undefined}>
              <span>{pages ? <em>p{l.page}</em> : null}{l.text}</span>
              {l.conf != null && <small>{l.conf}%</small>}
            </li>
          ))}
        </ol>
      ),
    }] : []),
  ];
  const [open, setOpen] = useState(() => new Set(parts.slice(0, 1).map((p) => p.id))); // the first starts open
  const allOpen = parts.every((p) => open.has(p.id));
  const toggle = (id) => setOpen((was) => {
    const now = new Set(was);
    if (!now.delete(id)) now.add(id);
    return now;
  });
  if (!parts.length) return <p className="lr-none">The service sent no tables or page text for this file.</p>;
  return (
    <div className="lr">
      <SectionBar n={parts.length} allOpen={allOpen} onToggleAll={() => setOpen(new Set(allOpen ? [] : parts.map((p) => p.id)))} />
      {parts.map(({ body, ...p }, i) => (
        <Section key={p.id} {...p} i={i + 2} on={open.has(p.id)} onToggle={() => toggle(p.id)}>{body}</Section>
      ))}
    </div>
  );
}
