import React, { useRef } from 'react';
import { Head, Html } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// the [1] [2] [3] source markers are left off here (the sources stay listed
// at the foot of the page)
const NOTE = /<sup>.*?<\/sup>/g;

// "The fabrication math" as one data sheet: each of the Star team's three
// figures in a row with its line and source, and between them the figure
// drawn from its own numbers (nothing added): the win-to-bid ratio and the
// quote turnaround as before/after bars on true scales, ten quotes of which
// three become jobs, and a hundred buyers of whom 94 tried a new vendor (the
// 47 who say speed decides marked). The drawings fill in once, when the
// sheet comes into view; the build writes them filled.

function Bars({ on }) {
  const groups = [
    { label: 'Win-to-bid ratio', max: 100, rows: [[37, '37%'], [24, '24%']] },
    { label: 'Quote turnaround', max: 6, rows: [[4.5, '4.5 days'], [5.7, '5.7 days']] },
  ];
  return (
    <div className="mf-st-bars" aria-hidden="true">
      {groups.map((g) => (
        <div key={g.label} className="mf-st-bar-g">
          <p>{g.label}</p>
          {g.rows.map(([v, t], k) => (
            <div key={t} className={`mf-st-bar${k ? ' is-now' : ''}`}>
              <span><i style={{ width: on ? `${(v / g.max) * 100}%` : 0, transitionDelay: `${k * 0.25}s` }} /></span>
              <b>{t}</b>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Quotes({ on }) {
  return (
    <div className="mf-st-quotes" aria-hidden="true">
      <div className="mf-st-sheets">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} className={`${i >= 7 ? 'is-job' : ''}${on ? ' is-on' : ''}`} style={{ transitionDelay: `${i * 0.07}s` }}>
            <s /><s /><s />
          </i>
        ))}
      </div>
      <div className="mf-st-split"><span>70%</span><span>30%</span></div>
    </div>
  );
}

function Buyers({ on }) {
  return (
    <div className="mf-st-buyers" aria-hidden="true">
      <div className="mf-st-dots">
        {Array.from({ length: 100 }, (_, i) => (
          <i key={i} className={`${i < 47 ? 'is-speed' : i < 94 ? 'is-new' : ''}${on ? ' is-on' : ''}`} style={{ transitionDelay: `${i * 0.008}s` }} />
        ))}
      </div>
      <p className="mf-st-key"><span className="k-new">94%</span><span className="k-speed">47%</span></p>
    </div>
  );
}

const DRAW = [Bars, Quotes, Buyers];

export default function MfStats({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.25, once: true });
  const on = SERVER || reduce || seen;

  return (
    <section className={`sec mf-stats${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ol className="mf-sheet" ref={ref}>
          {s.items.map((x, i) => {
            const Draw = DRAW[i];
            return (
              <li key={x.n} className="mf-st-row">
                <b className="mf-st-n">{x.n}</b>
                <div className="mf-st-draw">{Draw && <Draw on={on} />}</div>
                <Html className="mf-st-txt" html={x.text.replace(NOTE, '')} />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
