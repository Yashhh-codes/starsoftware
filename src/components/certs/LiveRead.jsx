import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { MAX_FILE_BYTES, checkWorkEmail } from '../../../server/mtrExtract.js';

// The visitor's own MTR, read for real. Used by CertDemo on the MTR page
// (demo.live). After a work email (personal addresses aren't accepted,
// remembered in this browser), the file goes to /api/mtr-extract
// (server/mtrExtract.js), which sends it to Star's extraction service and
// answers with the certificate fields, the chemistry and the mechanical
// results, each with its confidence where the service gives one. They are
// shown the way the samples are. If the reading isn't available or fails,
// the visitor can still send the file to the team (onSend).

const API_URL = '/api/mtr-extract/'; // trailing slash: the site adds one to every address
const EMAIL_KEY = 'star-mtr-work-email';
const EMAIL_DAYS = 30; // a work email is remembered for a month, then asked again
const IMG_EDGE = 2400; // longest side an image is sent at
const SLOW_S = 45; // a read usually takes 30 to 60 seconds
const REVIEW_BELOW = 80; // confidence (%) under which a value goes to review

class UserError extends Error {}

// Stored as { email, at }. Anything older than EMAIL_DAYS, or in the old
// plain-string form, is cleared so the visitor is asked again.
const readStored = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(EMAIL_KEY) || 'null');
    if (saved?.email && Date.now() - saved.at < EMAIL_DAYS * 864e5) return saved.email;
    localStorage.removeItem(EMAIL_KEY);
  } catch {
    try {
      localStorage.removeItem(EMAIL_KEY);
    } catch {
      // No storage at all.
    }
  }
  return '';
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
const toReview = (f) => f.conf != null && f.conf < REVIEW_BELOW;
const shown = (f) => (f.unit && f.unit !== '%' ? `${f.value} ${f.unit}` : f.unit === '%' ? `${f.value}%` : f.value);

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
  return JSON.stringify(record, null, 2);
}

function stageOf(s) {
  if (s < 3) return 'Uploading…';
  if (s < 12) return 'Reading document…';
  if (s < SLOW_S) return 'Finding fields…';
  return 'Still reading…';
}

export default function LiveRead({ demo, file, onSend, onAnother, onPhase }) {
  const kind = kindOf(file);
  const [email, setEmail] = useState(readStored);
  const [emailError, setEmailError] = useState('');
  const [phase, setPhase] = useState(() => (checkWorkEmail(readStored()).ok ? 'reading' : 'gate'));
  const [result, setResult] = useState(null);
  const [failure, setFailure] = useState(null); // { text, retry }
  const [secs, setSecs] = useState(0);
  const [view, setView] = useState('fields');
  const [url, setUrl] = useState('');
  const request = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);

  useEffect(() => onPhase?.(phase), [phase, onPhase]);

  const read = async (mail) => {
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
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: mail, filename, base64 }),
        signal: ctrl.signal,
      });
      const out = await res.json().catch(() => null);
      if (ctrl.signal.aborted) return;
      if (out?.field === 'email') {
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
      setView('fields');
      setPhase('done');
    } catch (err) {
      if (err?.name === 'AbortError') return;
      fail(err instanceof UserError ? err.message : 'We couldn’t reach the reader. Check your connection and try again.');
    }
  };

  // Start at once when the email is already known; abort on unmount or a new file.
  useEffect(() => {
    const known = checkWorkEmail(readStored());
    if (known.ok) read(known.email);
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

  const submit = (e) => {
    e.preventDefault();
    const who = checkWorkEmail(email);
    if (!who.ok) {
      setEmailError(who.error);
      emailRef.current?.focus();
      return;
    }
    setEmailError('');
    setEmail(who.email);
    try {
      localStorage.setItem(EMAIL_KEY, JSON.stringify({ email: who.email, at: Date.now() }));
    } catch {
      // No storage: they'll be asked again next time.
    }
    read(who.email);
  };

  const fileMeta = `Your ${demo.short} · ${kind === 'pdf' ? 'PDF' : 'Image'}`;

  if (phase === 'gate') {
    return (
      <form className="md-gate" onSubmit={submit} noValidate>
        <span className="md-gate-ic"><Icon name="doc" /></span>
        <h4>Read your {demo.short} live</h4>
        <p>Enter your work email and Star reads <b>{file.name}</b> now. Personal addresses such as Gmail or Outlook aren’t accepted.</p>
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
          <button type="submit" className="btn btn-primary">Read my {demo.short}</button>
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
  const status = done ? `Done · ${fields.length} fields read` : failed ? 'Not read' : stageOf(secs);
  const bar = done ? 100 : failed ? 0 : Math.min(94, (secs / 50) * 100);

  return (
    <>
      <div className="md-right-h">
        <div>
          <b>Extracted fields</b>
          <span>{done ? `${fields.length} fields · ${result.seconds ? `${result.seconds} s` : 'read live'}` : failed ? 'Not read' : `${secs.toFixed(0)} s`}</span>
        </div>
        {done && (
          <div className="md-view" role="group" aria-label="Result view">
            {['fields', 'json'].map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{v === 'json' ? 'JSON' : 'Fields'}</button>
            ))}
          </div>
        )}
      </div>

      <div className={`md-run${done ? ' is-done' : ''}${failed ? ' is-failed' : ''}`}>
        <span className="md-run-doc"><Icon name="doc" /></span>
        <div className="md-run-txt">
          <b>{file.name}</b>
          <small>{fileMeta}</small>
        </div>
        <span className="md-run-st">
          {done ? <Icon name="check" /> : failed ? <Icon name="alert" /> : <i className="md-spin" aria-hidden="true" />}
          {status}
        </span>
        <span className="md-run-bar" aria-hidden="true"><i style={{ width: `${bar}%` }} /></span>
      </div>
      <p className="md-sr" aria-live="polite">
        {done ? `Done. ${fields.length} fields read from ${file.name}.` : failed ? failure?.text : 'Reading your file.'}
      </p>

      {failed ? (
        <div className="md-fail" role="alert">
          <span><Icon name="alert" /></span>
          <p>{failure?.text}</p>
        </div>
      ) : (
        <div className="md-result md-result--live">
          <div className="md-own-view" aria-hidden="true">
            {url && (kind === 'image'
              ? <img src={url} alt="" />
              : <object data={`${url}#toolbar=0&navpanes=0&view=FitH`} type="application/pdf" tabIndex={-1}><span className="md-own-pdf"><Icon name="doc" />{file.name}</span></object>)}
            {!done && <i className="md-own-beam" />}
          </div>
          {done && view === 'json' ? (
            <pre className="md-json" tabIndex={0}>{recordOf(file.name, result)}</pre>
          ) : (
            <div className="md-fields">
              {done
                ? result.groups.map((g) => (
                  <div className="md-g" key={g.title}>
                    <p className="md-g-h">{g.title}</p>
                    {g.fields.map((f) => (
                      <div key={f.k} className={`md-f is-in${toReview(f) ? ' is-review' : ''}`}>
                        <span>{f.label}</span>
                        <b>{shown(f)}</b>
                        <i>{toReview(f) ? 'Review' : f.conf != null ? `${f.conf}%` : 'Read'}</i>
                      </div>
                    ))}
                  </div>
                ))
                : ['Certificate', 'Chemical composition', 'Mechanical properties'].map((t) => (
                  <div className="md-g" key={t}>
                    <p className="md-g-h">{t}</p>
                    {[0, 1, 2].map((n) => (
                      <div key={n} className="md-f is-wait"><span><i className="md-skel" /></span><b><i className="md-skel" /></b><em className="md-chip-wait" /></div>
                    ))}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {done && (
        <div className={`md-verdict is-${review.length ? 'review' : 'ok'} is-in`}>
          <span><Icon name={review.length ? 'alert' : 'check'} /></span>
          <div>
            <b>{review.length ? `${review.length} ${review.length === 1 ? 'field' : 'fields'} to review` : 'Every field read'}</b>
            <small>{review.length ? `Values read with under ${REVIEW_BELOW}% confidence go to a person to check.` : `Each value came back with ${REVIEW_BELOW}% confidence or more.`}</small>
          </div>
        </div>
      )}
      {!done && !failed && secs >= SLOW_S && <p className="md-own-slow">Most {demo.short}s take 30 to 60 seconds to read.</p>}

      <div className="md-again">
        {failed && failure?.retry && (
          <button type="button" onClick={() => read(checkWorkEmail(email).email)}>
            <Icon name="play" />Try again
          </button>
        )}
        {(done || failed) && (
          <button type="button" onClick={onAnother}>
            <Icon name="upload" />Read another {demo.short}
          </button>
        )}
        <button type="button" onClick={onSend}>
          Send it to our team<Icon name="right" />
        </button>
      </div>
    </>
  );
}
