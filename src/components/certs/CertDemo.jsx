import React, { useCallback, useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { SampleForm } from '../home/SampleSection';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import LiveRead, { liveTooBig } from './LiveRead';

// The samples play back a stored result. A visitor's own file:
// - with demo.live (the MTR page) is read for real by LiveRead, through
//   /api/mtr-extract, after a work email; the "Send a sample" form stays as
//   the fallback ("Send it to our team");
// - otherwise (COA) opens the "Send a sample" form beside it, with the file
//   and document type filled in, so the team gets the request.
// Sample rows: [label, value, limit, confidence, 'ok' | 'review'].
//
// Every pick (sample button, Choose, drop, Run again) starts a run: the panel
// clears, the document is scanned, the status steps through STAGES and the
// fields fill in one by one, flagged rows last. A run lasts the sample's own
// `time`, so the header's timer stops on the time the sample states.
const MISSING = /^(not on certificate|not stated|missing)$/i;
const STAGES = ['Reading document…', 'Finding fields…', 'Checking against spec…', 'Done'];
const MAX_BYTES = 10 * 1024 * 1024;
const TYPES = { pdf: 'PDF', jpg: 'JPG', jpeg: 'JPG', png: 'PNG' };
const MIMES = { 'application/pdf': 'PDF', 'image/jpeg': 'JPG', 'image/png': 'PNG' };
// The send form's automation type for each demo.
const DOCTYPE = { MTR: 'Mill test report (MTR)', COA: 'Certificate of analysis (COA)' };

const seconds = (time) => parseFloat(time) || 2.6;
const sizeLabel = (b) => (b >= 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

// When each field appears and where each stage starts, in ms from the start.
function plan(sample) {
  const total = seconds(sample.time) * 1000;
  const rows = sample.groups.flatMap(([, r]) => r);
  const ok = rows.filter((r) => r[4] !== 'review');
  const flagged = rows.filter((r) => r[4] === 'review');
  const read = total * 0.2;
  const found = total * (flagged.length ? 0.76 : 0.88);
  const checked = total * 0.96;
  const at = new Map();
  ok.forEach((r, k) => at.set(r, read + ((k + 0.6) * (found - read)) / ok.length));
  flagged.forEach((r, k) => at.set(r, found + ((k + 0.6) * (checked - found)) / flagged.length));
  return { total, rows, at, marks: [read, found, total] };
}

function Preview({ demo, sample, hits, scanning, pos }) {
  return (
    <div className={`md-paper${scanning ? ' is-reading' : ''}`} aria-hidden="true">
      <div className="md-paper-top"><b>{sample.issuer}</b><span>{demo.docTitle}</span></div>
      <p className="md-paper-spec">{sample.spec}</p>
      {sample.groups.map(([name, rows]) => (
        <div className="md-paper-t" key={name}>
          <span className="md-paper-g">{name}</span>
          {rows.map((row) => (
            <div key={row[0]} className={hits(row) ? (row[4] === 'review' ? 'is-hit is-flag' : 'is-hit') : undefined}>
              <span>{row[0]}</span><b>{MISSING.test(row[1]) ? '—' : row[1]}</b>
            </div>
          ))}
        </div>
      ))}
      <i className="md-beam" style={{ top: `${pos}%` }} />
    </div>
  );
}

// The same result as the JSON a developer would get back, with only the
// fields read so far while a run is going.
function toJson(sample, shown, done) {
  const key = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
  const out = { document: sample.file, issuer: sample.issuer, specification: sample.spec };
  sample.groups.forEach(([name, rows]) => {
    const read = rows.filter(shown);
    if (!read.length) return;
    out[key(name)] = Object.fromEntries(read.map(([label, value, limit, conf, state]) => [
      key(label),
      { value, ...(limit ? { limit } : {}), ...(state === 'review' ? { status: 'review' } : { confidence: conf / 100 }) },
    ]));
  });
  out.result = done
    ? { status: sample.verdict[0] === 'ok' ? 'pass' : 'review', summary: sample.verdict[2] }
    : { status: 'processing' };
  return JSON.stringify(out, null, 2);
}

export default function CertDemo({ demo }) {
  const reduce = usePrefersReducedMotion();
  const [pick, setPick] = useState(0);
  const [upload, setUpload] = useState(null); // { name, type, size, file } of the visitor's file
  const [own, setOwn] = useState(null); // the visitor's file being read live (demo.live)
  const [ownPhase, setOwnPhase] = useState('');
  const fileRef = useRef(null);
  const [error, setError] = useState('');
  const [run, setRun] = useState(0); // 0 = the finished sample shown on load
  const [elapsed, setElapsed] = useState(Infinity);
  const [view, setView] = useState('fields');
  const [dragging, setDragging] = useState(false);
  const rightRef = useRef(null);
  const [contentsSlot, setContentsSlot] = useState(null); // where LiveRead lists its record's sections
  const onScreen = useInView(rightRef, { threshold: 0.3, once: true });

  const sample = demo.samples[pick];
  const { total, rows, at, marks } = plan(sample);
  const done = elapsed >= total;
  const t = Math.min(elapsed, total);
  const shown = (row) => done || at.get(row) <= t;
  const count = rows.filter(shown).length;
  const stage = done ? 3 : marks.findIndex((m) => t < m);
  const scanning = !done && t < marks[1];
  const other = demo.samples.length > 1 ? (pick + 1) % demo.samples.length : -1;

  // Stacked layout (phones): bring the right-hand panel into view if it's
  // off screen.
  const showRight = useCallback(() => {
    const right = rightRef.current;
    if (right && window.matchMedia('(max-width: 900px)').matches) {
      const { top } = right.getBoundingClientRect();
      if (top > window.innerHeight * 0.55 || top < 0) {
        right.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }, [reduce]);

  const start = useCallback((i, { scroll = true } = {}) => {
    setPick(i);
    setUpload(null);
    setOwn(null);
    setError('');
    setElapsed(reduce ? Infinity : 0);
    setRun((r) => r + 1);
    if (scroll) showRight();
  }, [reduce, showRight]);

  // The run's clock. Runs only while a run is in progress.
  useEffect(() => {
    if (!run || reduce) return undefined;
    let frame;
    let begin = null;
    const tick = (now) => {
      if (begin === null) begin = now;
      const ms = now - begin;
      setElapsed(ms >= total ? Infinity : ms);
      if (ms < total) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, reduce, total]);

  // The first time the result panel scrolls into view, the first sample runs
  // once by itself, unless the visitor has already dropped their own file
  // (the send form is showing). With reduced motion the finished result
  // simply stays.
  useEffect(() => {
    if (onScreen && !reduce && run === 0 && !upload && !own) start(0, { scroll: false });
  }, [onScreen, reduce, run, upload, own, start]);

  const takeFile = (file) => {
    if (!file) return;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const type = TYPES[ext] || MIMES[file.type];
    if (!type) {
      setError(`${file.name} isn’t a PDF, JPG or PNG. Choose one of those, or try a sample below.`);
      return;
    }
    if (file.size > MAX_BYTES) {
      setError(`${file.name} is ${sizeLabel(file.size)}. The demo takes files up to 10 MB.`);
      return;
    }
    setError('');
    if (demo.live) {
      if (liveTooBig(file)) {
        setError(`${file.name} is ${sizeLabel(file.size)}. Live reading takes PDFs up to 3 MB; send a single page, or send it to our team below.`);
        setUpload({ name: file.name, type, size: file.size, file });
        setOwn(null);
      } else {
        setUpload(null);
        setOwn(file);
      }
    } else {
      setUpload({ name: file.name, type, size: file.size, file });
    }
    showRight();
  };

  const onDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    takeFile(e.dataTransfer.files[0]);
  };

  const status = done
    ? `Done · ${rows.length} fields read`
    : STAGES[stage];
  const docName = sample.file;
  const docMeta = `Sample ${demo.short} · ${sample.issuer}`;
  return (
    <div className="md">
      <div className="md-head">
        <h3>{demo.title}</h3>
        <span className={`md-badge${own && ownPhase === 'reading' ? ' is-live' : ''}${own && ownPhase === 'done' ? ' is-done' : ''}`}><i />{own && ownPhase === 'reading' ? 'Live extraction' : own && ownPhase === 'done' ? 'Complete' : 'Demo mode'}</span>
      </div>
      <div className="md-grid">
        <div className="md-left">
          <label
            className={`md-drop${dragging ? ' is-drag' : ''}${upload || own ? ' has-file' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
              aria-describedby="md-drop-hint"
              onChange={(e) => { takeFile(e.target.files[0]); e.target.value = ''; }}
            />
            <span className="md-drop-ic"><Icon name="upload" /></span>
            <b>Drop your {demo.short} here</b>
            <small id="md-drop-hint">PDF, JPG or PNG, up to 10 MB</small>
            {(own || upload) && <span className="md-drop-file"><Icon name="doc" />{(own || upload).name}</span>}
            <span className="btn btn-primary">{upload || own ? 'Choose another file' : `Choose ${demo.short}`}</span>
          </label>
          {error && <p className="md-drop-err" role="alert">{error}</p>}
          <p className="md-or">Or try a sample</p>
          <div className="md-samples">
            {demo.samples.map((s, i) => {
              const on = pick === i && !upload && !own;
              return (
                <button key={s.file} type="button" aria-pressed={on} className={on ? 'is-on' : undefined} onClick={() => start(i)}>
                  <Icon name={on ? 'check' : 'doc'} />{s.file}
                </button>
              );
            })}
          </div>
          {own ? (
            <p className="md-note">
              Star reads <b>{own.name}</b> live. The samples above are illustrations.
            </p>
          ) : upload ? (
            <p className="md-note">
              {demo.live
                ? <>Send <b>{upload.name}</b> to our team and we&rsquo;ll walk you through what Star finds on your own {demo.short}.</>
                : <>The demo reads the sample certificates only. Send <b>{upload.name}</b> to our team and we&rsquo;ll walk you through what Star finds on your own {demo.short}.</>}
            </p>
          ) : (
            demo.note && <p className="md-note">{demo.note}</p>
          )}
          {own && <div className="lr-toc-slot" ref={setContentsSlot} />}
        </div>

        <div className="md-right" ref={rightRef}>
          {own ? (
            <LiveRead
              key={`${own.name}-${own.size}-${own.lastModified}`}
              demo={demo}
              file={own}
              contentsSlot={contentsSlot}
              onPhase={setOwnPhase}
              onSend={() => { setUpload({ name: own.name, type: own.type, size: own.size, file: own }); setOwn(null); }}
              onAnother={() => fileRef.current?.click()}
            />
          ) : upload ? (
            <div className="md-send">
              <SampleForm key={`${upload.name}-${upload.size}`} doctype={DOCTYPE[demo.short] || ''} file={upload.file} />
            </div>
          ) : (
          <>
          <div className="md-right-h">
            <div>
              <b>Extracted fields</b>
              <span>{`${done ? rows.length : count} fields · ${done ? sample.time : `${(t / 1000).toFixed(1)} s`}`}</span>
            </div>
            <div className="md-view" role="group" aria-label="Result view">
              {['fields', 'json'].map((v) => (
                <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>{v === 'json' ? 'JSON' : 'Fields'}</button>
              ))}
            </div>
          </div>

          <div className={`md-run${done ? ' is-done' : ''}`} key={`run-${run}`}>
            <span className="md-run-doc"><Icon name="doc" /></span>
            <div className="md-run-txt">
              <b>{docName}</b>
              <small>{docMeta}</small>
            </div>
            <span className="md-run-st">
              {done ? <Icon name="check" /> : <i className="md-spin" aria-hidden="true" />}
              {status}
            </span>
            <span className="md-run-bar" aria-hidden="true"><i style={{ width: `${(t / total) * 100}%` }} /></span>
          </div>
          <p className="md-sr" aria-live="polite">
            {run > 0 && (done ? `Done. ${rows.length} fields read from ${docName}. ${sample.verdict[1]}.` : STAGES[stage])}
          </p>

          <div className="md-result" key={`res-${run}`}>
            <Preview demo={demo} sample={sample} hits={(r) => run > 0 && !done && shown(r)} scanning={scanning} pos={(t / marks[1]) * 100} />
            {view === 'json' ? (
              <pre className="md-json" tabIndex={0}>{toJson(sample, shown, done)}</pre>
            ) : (
              <div className="md-fields">
                {sample.groups.map(([name, groupRows]) => (
                  <div className="md-g" key={name}>
                    <p className="md-g-h">{name}</p>
                    {groupRows.map((row) => {
                      const [label, value, limit, conf, state] = row;
                      const on = shown(row);
                      return (
                        <div key={label} className={`md-f${on ? ' is-in' : ' is-wait'}${state === 'review' ? ' is-review' : ''}`}>
                          <span>{label}{limit && <small>{limit}</small>}</span>
                          <b>{on ? value : <i className="md-skel" />}</b>
                          {on ? <i>{state === 'review' ? 'Review' : `${conf}%`}</i> : <em className="md-chip-wait" />}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className={`md-verdict is-${sample.verdict[0]}${done ? ' is-in' : ''}`}>
            <span><Icon name={sample.verdict[0] === 'ok' ? 'check' : 'alert'} /></span>
            <div><b>{sample.verdict[1]}</b><small>{sample.verdict[2]}</small></div>
          </div>
          <div className="md-again">
            <button type="button" onClick={() => start(pick, { scroll: false })}>
              <Icon name="play" />Run again
            </button>
            {other >= 0 && (
              <button type="button" onClick={() => start(other)}>
                Try {demo.samples[other].file}<Icon name="right" />
              </button>
            )}
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  );
}

export function CertDemoSection({ heading, demo }) {
  return (
    <section className="sec" id="try">
      <div className="wrap">
        <h2 className="statement">{heading[0]} <span>{heading[1]}</span></h2>
        <CertDemo demo={demo} />
      </div>
    </section>
  );
}
