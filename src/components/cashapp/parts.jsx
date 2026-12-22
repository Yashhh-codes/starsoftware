import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import useLoop from '../coa/useLoop';
import keepInPlace from '../../utils/keepInPlace';

// Small pieces shared by the cash application page's sections.

// Tabs that follow the ARIA pattern: one tab in the tab order; arrows,
// Home and End move between them; the panel is labelled by its tab.
export function useTabs(count, id, start = 0) {
  const [on, setOn] = useState(start);
  const refs = useRef([]);
  const onKeyDown = (e) => {
    const keys = { ArrowRight: on + 1, ArrowDown: on + 1, ArrowLeft: on - 1, ArrowUp: on - 1, Home: 0, End: count - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const k = (keys[e.key] + count) % count;
    setOn(k);
    refs.current[k]?.focus();
  };
  const tab = (i) => ({
    id: `${id}-t${i}`,
    type: 'button',
    role: 'tab',
    'aria-selected': i === on,
    'aria-controls': `${id}-p`,
    tabIndex: i === on ? 0 : -1,
    // --i and the panel's --at let a phone layout open the panel under its tab
    style: { '--i': i },
    onClick: (e) => { keepInPlace(e.currentTarget); setOn(i); },
    onKeyDown,
    ref: (el) => { refs.current[i] = el; },
  });
  const panel = { id: `${id}-p`, role: 'tabpanel', 'aria-labelledby': `${id}-t${on}`, style: { '--at': on } };
  return { on, setOn, tab, panel };
}

// A set of tabs that moves on by itself while it is on screen. It pauses
// only while the pointer rests on the tabs themselves (spread `hold` on
// them), never because the pointer is somewhere else in the section;
// picking a tab shows that one for twice as long, then the cycle carries
// on from it. Reduced motion: it never moves by itself. `wait` is the time
// the current item stays, for a progress bar.
export function useAutoCycle(ref, count, ms, { threshold = 0.3 } = {}) {
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold });
  const [state, setState] = useState({ at: 0, wait: ms, seq: 0 });
  const [over, setOver] = useState(false);
  const run = onScreen && !reduce && !over && count > 1;
  useEffect(() => {
    if (!run) return undefined;
    const t = setTimeout(() => setState((v) => ({ at: (v.at + 1) % count, wait: ms, seq: v.seq + 1 })), state.wait);
    return () => clearTimeout(t);
  }, [run, state, count, ms]);
  const pick = (i) => setState((v) => ({ at: ((i % count) + count) % count, wait: ms * 2, seq: v.seq + 1 }));
  const hold = { onMouseEnter: () => setOver(true), onMouseLeave: () => setOver(false) };
  return { at: state.at, pick, run, wait: state.wait, seq: state.seq, hold };
}

// The button that opens the rest of a long list or paragraph. The hidden
// part stays in the page (with the `hidden` attribute) so it is still
// indexed; `controls` names the element it opens.
export function MoreButton({ open, onToggle, controls, more, less, className = '' }) {
  return (
    <button type="button" className={`ca-morebtn ${className}`} aria-expanded={open} aria-controls={controls} onClick={onToggle}>
      {open ? less : more}
      <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '' }) {
  return (
    <div className={`ca-head ${className}`}>
      {kicker && <p className="ca-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <p className="ca-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links).
// It comes from their page (src/data/lp/cash-application.html) via
// cashAppPage.json, so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// One of the Star team's live panels (their STAR_ANIMS data, their words):
// a document being read line by line, bars filling, then each step arriving
// with a "Working" chip that settles to its result. It plays while on
// screen, holds on the finished panel, then starts again; with reduced
// motion it shows the finished panel.
export function LiveLog({ cfg, className = '' }) {
  const ref = useRef(null);
  const lines = cfg.doc ? cfg.doc.lines.length : 0;
  const bars = cfg.bars ? cfg.bars.length : 0;
  const total = lines + bars + cfg.steps.length * 2 + 1;
  const [n] = useLoop(ref, total, { gap: 480, hold: 3600, threshold: 0.25 });
  const stepAt = lines + bars;

  return (
    <figure ref={ref} className={`ca-log ${className}`} aria-label={cfg.alt}>
      <div className="ca-log-head">
        <span className="ca-log-dots" aria-hidden="true"><i /><i /><i /></span>
        <b>{cfg.title}</b>
        <span className="ca-log-live"><i />{cfg.tag}</span>
      </div>
      <div className="ca-log-body">
        {cfg.doc && (
          <div className="ca-log-doc">
            <p className="ca-log-doc-name">{cfg.doc.name}</p>
            {cfg.doc.lines.map(([k, v], i) => (
              <p key={k} className={n > i ? 'is-hit' : undefined}><span>{k}</span><b>{v}</b></p>
            ))}
          </div>
        )}
        {cfg.bars && (
          <div className="ca-log-bars">
            {cfg.barsTitle && <p className="ca-log-bars-t">{cfg.barsTitle}</p>}
            {cfg.bars.map(([k, w, v, tone], i) => (
              <p key={k} className={tone ? `is-${tone}` : undefined}>
                <span>{k}</span>
                <i><em style={{ width: n > lines + i ? w : 0 }} /></i>
                <b>{v}</b>
              </p>
            ))}
          </div>
        )}
        <ol className="ca-log-steps">
          {cfg.steps.map(([time, title, sub, kind, label], i) => {
            const shown = n > stepAt + i * 2;
            const done = n > stepAt + i * 2 + 1;
            return (
              <li key={title} className={shown ? 'is-in' : undefined}>
                <time>{time}</time>
                <div><b>{title}</b>{sub && <small>{sub}</small>}</div>
                <span className={`ca-chip ${done ? `is-${kind || 'ok'}` : 'is-work'}`}>{done ? label : 'Working'}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className={`ca-log-foot${n >= total ? ' is-in' : ''}`}>
        <span>{cfg.foot[0]}</span><span>{cfg.foot[1]}</span>
      </div>
      <div className="ca-log-prog" aria-hidden="true"><i style={{ width: `${(Math.min(n, total) / total) * 100}%` }} /></div>
    </figure>
  );
}
