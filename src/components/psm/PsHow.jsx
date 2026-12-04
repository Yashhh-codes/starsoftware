import React, { useState } from 'react';
import { Chip, Head, Ico } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// "How it works": the Star team's four stages as a stepper. Only the chosen
// stage's words are open; beside them, that stage drawn as the product
// would show it: documents arriving and read into fields, the supplier's
// rules checked, the one exception waiting on the buyer (who accepts it),
// and the approved changes syncing to the ERP.

function Collect({ c }) {
  return (
    <div className="ps-pane ps-collect">
      <h3>{c.title} <Chip tone="info" dot>{c.chip}</Chip></h3>
      <ul className="ps-srcs">
        {c.sources.map(([ic, t, n]) => <li key={t}><Ico name={ic} /><b>{t}</b><small>{n}</small></li>)}
      </ul>
      <div className="ps-funnel">
        <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
        <span>{c.layer}</span>
      </div>
      <dl className="ps-fields">
        {c.fields.map(([k, v], i) => <div key={k} style={{ '--d': `${0.4 + i * 0.25}s` }}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </div>
  );
}

function Compare({ c }) {
  return (
    <div className="ps-pane ps-compare">
      <h3>{c.title} <Chip tone="gray">{c.chip}</Chip></h3>
      <ul className="ps-rules">
        {c.rules.map(([a, code, b, tone, res], i) => (
          <li key={a} style={{ '--d': `${0.2 + i * 0.3}s` }}>
            <span>{a}{code && <code>{code}</code>}{b}</span>
            <Chip tone={tone}>{res}</Chip>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Resolve({ c }) {
  return (
    <div className="ps-pane ps-resolve">
      <h3>{c.title} <Chip tone="warn">{c.chip}</Chip></h3>
      <div className="ps-disc">
        <p className="ps-disc-h"><span>{c.doc}</span><span>{c.assigned}</span></p>
        <div className="ps-disc-scroll">
          <table>
            <thead><tr>{c.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r[0]}>{r.map((v, i) => <td key={`${r[0]}-${i}`} className={i === 3 && v !== '—' ? 'is-diff' : undefined}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="ps-disc-f" aria-hidden="true">
          <span className="ps-fakebtn">{c.reject}</span>
          <span className="ps-fakebtn is-primary">{c.accept}</span>
          <Chip tone="ok" className="ps-stamp">{c.stamp}</Chip>
          <svg className="ps-cursor" viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.5L16 20l-3 1.5-3.5-7.5L4 18z" fill="#071c32" stroke="#fff" strokeWidth="1.5" /></svg>
        </div>
        <p className="sr-only">{c.accept}: {c.stamp}</p>
      </div>
    </div>
  );
}

function Sync({ c }) {
  return (
    <div className="ps-pane ps-sync">
      <h3>{c.title} <Chip tone="ok" dot>{c.chip}</Chip></h3>
      <div className="ps-sync-row">
        <p className="ps-sys is-star"><b>{c.from[0]}</b><small>{c.from[1]}</small></p>
        <span className="ps-pipe" aria-hidden="true"><i /><i /><i /></span>
        <p className="ps-sys"><b>{c.to[0]}</b><small>{c.to[1]}</small></p>
      </div>
      <div className="ps-term">
        {c.log.map(([t, tone], i) => <p key={t} className={tone ? `is-${tone}` : undefined} style={{ '--d': `${0.3 + i * 0.5}s` }}>› {t}</p>)}
      </div>
    </div>
  );
}

const PANES = [(h) => <Collect c={h.collect} />, (h) => <Compare c={h.compare} />, (h) => <Resolve c={h.resolve} />, (h) => <Sync c={h.sync} />];

export default function PsHow({ how }) {
  const [at, setAt] = useState(0);
  const onKey = (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (at + d + how.stages.length) % how.stages.length;
    setAt(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };
  return (
    <section className="sec ps-how" id="how">
      <div className="wrap">
        <Head kicker={how.kicker} heading={how.title} lede={how.lede} />
        <div className="ps-how-grid">
          <div className="ps-steps" role="tablist" aria-orientation="vertical" aria-label={how.kicker} onKeyDown={onKey}>
            {how.stages.map((s, i) => (
              <button key={s.title} type="button" role="tab" id={`ps-how-${i}`} aria-controls="ps-how-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} className={i < at ? 'is-past' : undefined} style={{ '--i': i }} onClick={(e) => { keepInPlace(e.currentTarget); setAt(i); }}>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </button>
            ))}
          </div>
          <div className="ps-how-view" id="ps-how-panel" role="tabpanel" aria-labelledby={`ps-how-${at}`} key={at} style={{ '--at': at }}>
            {PANES[at](how)}
          </div>
        </div>
      </div>
    </section>
  );
}
