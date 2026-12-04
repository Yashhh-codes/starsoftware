import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Statement } from '../certs/CertSections';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The preview's quote risk radar (the shared one shows six cards around
// the gauge). Here the gauge and its verdict lead, with one tick per
// check around the ring; beside it the six checks are a short picker and
// only the picked check's findings are open. It opens on the first
// conflict, the story of this RFQ.

const R = 50;
const C = 2 * Math.PI * R;

export default function RfqRadar({ radar }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3, once: true });
  const [score, setScore] = useState(reduce ? radar.score : 0);
  const first = Math.max(0, radar.items.findIndex((x) => x[3] === 'bad'));
  const [at, setAt] = useState(first);
  const items = radar.items;

  // The score climbs to its value once, when the radar scrolls in.
  useEffect(() => {
    if (reduce) { setScore(radar.score); return undefined; }
    if (!onScreen) return undefined;
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1400);
      setScore(Math.round(radar.score * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onScreen, reduce, radar.score]);

  const onKey = (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    const from = [...e.currentTarget.querySelectorAll('[role="tab"]')].indexOf(document.activeElement);
    const cur = from < 0 ? at : from;
    let i;
    if (d) i = (cur + d + items.length) % items.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = items.length - 1;
    else return;
    e.preventDefault();
    setAt(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };

  return (
    <section className="sec rx-radar" id="radar">
      <div className="wrap">
        <Statement text={radar.heading} />
        <div className="rx-rd" ref={ref}>
          <div className="rx-rd-gauge">
            <div className="rx-ring" role="img" aria-label={`Quote risk score ${radar.score} out of 100`}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r={R} className="rx-track" />
                <circle cx="60" cy="60" r={R} className="rx-fill" style={{ strokeDasharray: C, strokeDashoffset: C - (C * score) / 100 }} />
                {items.map(([t, , , kind], i) => {
                  const a = ((i + 0.5) / items.length) * 2 * Math.PI - Math.PI / 2;
                  return (
                    <circle
                      key={t}
                      cx={60 + 59 * Math.cos(a)}
                      cy={60 + 59 * Math.sin(a)}
                      r={i === at ? 4.2 : 3}
                      className={`rx-tick is-${kind}${i === at ? ' is-on' : ''}`}
                    />
                  );
                })}
              </svg>
              <div><b>{score}</b><span>/ 100</span><small>Quote risk score</small></div>
            </div>
            <p className="rx-verdict"><span className="rx-alert"><Icon name="alert" /></span><b>{radar.verdict[0]}</b><span>{radar.verdict[1]}</span></p>
          </div>

          <div className="rx-rd-side">
            <div className="rx-checks" role="tablist" aria-label="Checks" aria-orientation="vertical" onKeyDown={onKey}>
              {items.map(([t, badge, , kind], i) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  id={`rx-rd-tab-${i}`}
                  aria-controls={`rx-rd-panel-${i}`}
                  aria-selected={i === at}
                  tabIndex={i === at ? 0 : -1}
                  className={`is-${kind}`}
                  onClick={() => setAt(i)}
                >
                  <span className="rx-st" aria-hidden="true"><Icon name={kind === 'ok' ? 'check' : 'alert'} /></span>
                  <b>{t}</b>
                  <em>{badge}</em>
                </button>
              ))}
            </div>
            {items.map(([t, , lines, kind], i) => (
              <div key={t} className={`rx-finding is-${kind}`} id={`rx-rd-panel-${i}`} role="tabpanel" aria-labelledby={`rx-rd-tab-${i}`} hidden={i !== at}>
                <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
