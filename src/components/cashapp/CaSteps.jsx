import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, Html, LiveLog } from './parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// How it works: one remittance moving down a processing line. Six stations
// sit on a track and a remittance token rides to the station in play; under
// the line, that station's words beside the Star team's live panel for it.
// The line moves on by itself while on screen until someone picks a
// station. Every station's words and live panel are in the page (the
// panels share one grid cell, the hidden ones out of sight), so the height
// never jumps; phones show the words without the live panel.
const MARKS = ['upload', 'doc', 'route', 'alert', 'layers', 'pulse'];
const DWELL = 8200;

export default function CaSteps({ how, anims }) {
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const tabs = useRef([]);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.35 });
  const count = how.steps.length;

  useEffect(() => {
    if (!auto || paused || reduce || !onScreen) return undefined;
    const t = setTimeout(() => setAt((v) => (v + 1) % count), DWELL);
    return () => clearTimeout(t);
  }, [at, auto, paused, reduce, onScreen, count]);

  const pick = (i) => { setAuto(false); setAt(i); };
  const key = (e) => {
    const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + count) % count;
    pick(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="sec ca-steps" id="how-it-works">
      <div className="wrap" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />

        <div className="ca-line" style={{ '--at': at, '--n': count }}>
          <div className="ca-line-track" aria-hidden="true"><i /></div>
          <span className="ca-line-token" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M6 3.5h8.5L18 7v13.5H6z M14.5 3.5V7H18 M8.8 11h6.4M8.8 14h6.4M8.8 17h4" /></svg>
          </span>
          <div className="ca-line-stations" role="tablist" aria-label={how.label} onKeyDown={key}>
            {how.steps.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-controls={s.id}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={i < at ? 'is-past' : undefined}
                onClick={() => pick(i)}
              >
                <span className="ca-line-dot"><Icon name={MARKS[i] || 'doc'} /></span>
                <span className="ca-line-no">{s.no}</span>
                <b>{s.name}</b>
                <small>{s.sub}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="ca-line-panels">
          {how.steps.map((s, i) => (
            <div
              key={s.id}
              className={`ca-line-panel${i === at ? ' is-on' : ''}`}
              role="tabpanel"
              id={s.id}
              aria-labelledby={`tab-${s.id}`}
              aria-hidden={i !== at}
            >
              <div className="ca-line-copy">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="ca-checks">
                  {s.checks.map((c) => <li key={c}><Icon name="check" /><Html as="span" html={c} /></li>)}
                </ul>
              </div>
              <div className="ca-line-log">
                <LiveLog cfg={anims[s.anim]} className="ca-step-log" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
