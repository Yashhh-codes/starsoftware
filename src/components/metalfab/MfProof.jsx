import React, { useRef } from 'react';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Built for metals. Rated by the people who use it.": one panel. The Star
// team's statement about where the bots run, with the customers they name
// set as stamped steel nameplates; beside it their two results as gauges,
// each arc swept to its own figure (the number in the figure, nothing
// added) when the panel comes into view. The build writes them swept.

const pct = (s) => {
  const m = String(s).match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? Math.min(100, +m[1]) : 0;
};

function Gauge({ value, on, id }) {
  const r = 80;
  const len = Math.PI * r;
  return (
    <svg className="mf-gauge" viewBox="0 0 200 112" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#493ee5" />
          <stop offset="1" stopColor="#0092b8" />
        </linearGradient>
      </defs>
      {Array.from({ length: 11 }, (_, k) => {
        const a = Math.PI - (k / 10) * Math.PI;
        const x1 = 100 + Math.cos(a) * 94;
        const y1 = 100 - Math.sin(a) * 94;
        const x2 = 100 + Math.cos(a) * (k % 5 === 0 ? 102 : 99);
        const y2 = 100 - Math.sin(a) * (k % 5 === 0 ? 102 : 99);
        return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9cfdc" strokeWidth={k % 5 === 0 ? 2 : 1.2} strokeLinecap="round" />;
      })}
      <path d="M20 100a80 80 0 0 1 160 0" fill="none" stroke="#eceef6" strokeWidth="14" strokeLinecap="round" />
      <path
        className="mf-gauge-v"
        d="M20 100a80 80 0 0 1 160 0"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={on ? len * (1 - value / 100) : len}
      />
    </svg>
  );
}

// The figure inside its gauge: any words before the number ("up to") set
// small above it, so the figure fits the dial; the words are unchanged.
function Figure({ n }) {
  const m = String(n).match(/^(.*?)\s*(\d[\d.,]*\s*%)$/);
  if (!m || !m[1]) return <b>{n}</b>;
  return <b><small>{m[1]}</small> {m[2]}</b>;
}

export default function MfProof({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;

  return (
    <section className={`sec mf-proof${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede || undefined} />
        <div className="mf-proof-panel" ref={ref}>
          <div className="mf-proof-lead">
            <h3>{s.lead.title}</h3>
            <p>{s.lead.text}</p>
            {s.lead.names.length > 0 && (
              <ul className="mf-plates">
                {s.lead.names.map((n) => <li key={n}><span>{n}</span></li>)}
              </ul>
            )}
          </div>
          {s.stats.map((x, i) => (
            <div className="mf-proof-dial" key={x.n}>
              <div className="mf-dial">
                <Gauge value={pct(x.n)} on={on} id={`mf-gauge-g${i}`} />
                <Figure n={x.n} />
              </div>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
