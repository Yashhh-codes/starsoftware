import React, { useRef } from 'react';
import { Html } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "High volume, small tickets, a 24-hour clock." The three figures on one
// dark board, each above an instrument drawn only from its own numbers:
// a 24-hour dial whose ring fills to the 40% of orders delivered within 24
// hours; exactly 4,000 dots, one per order in a business day, filling as the
// day's orders arrive; and a 10 x 10 grid, one square for the $5,820 line
// and all hundred for the $582,000 misread. Each figure keeps its words; the
// build writes the instruments finished.

const C = 2 * Math.PI * 70;
// the [1] [2] [3] source markers are left off here (the sources stay listed
// at the foot of the page)
const NOTE = /<sup>.*?<\/sup>/g;

function Dial() {
  return (
    <svg className="ms-dial" viewBox="0 0 180 180" aria-hidden="true">
      <circle className="ms-dial-track" cx="90" cy="90" r="70" />
      <circle className="ms-dial-arc" cx="90" cy="90" r="70" style={{ '--c': C, '--v': 0.4 * C }} />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} className={i % 6 === 0 ? 'is-major' : undefined} x1="90" y1={i % 6 === 0 ? 30 : 33} x2="90" y2="38" transform={`rotate(${i * 15} 90 90)`} />
      ))}
      {[['0', 90, 50], ['6', 132, 94], ['12', 90, 138], ['18', 48, 94]].map(([t, x, y]) => (
        <text key={t} className="ms-dial-h" x={x} y={y} textAnchor="middle">{t}</text>
      ))}
    </svg>
  );
}

function Dots() {
  return (
    <div className="ms-dots">
      <span className="ms-dots-field" aria-hidden="true"><i /></span>
      <span className="ms-key" aria-hidden="true"><i className="k-dot" />1 dot = 1 order</span>
    </div>
  );
}

function Grid() {
  return (
    <div className="ms-hund">
      <span className="ms-hund-grid" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => <i key={i} style={{ '--i': i }} />)}
      </span>
      <span className="ms-key" aria-hidden="true"><i className="k-one" />$5,820<i className="k-all" />$582,000</span>
    </div>
  );
}

const DRAW = [Dial, Dots, Grid];

export default function MsBoard({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;

  return (
    <section className={`sec ms-board-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <div className="ms-board-head">
          <div>
            <p className="ix-kicker">{s.eyebrow}</p>
            <h2>{s.heading}</h2>
          </div>
          <p className="ix-lede">{s.lede}</p>
        </div>
        <ol className={`ms-board${on ? ' is-on' : ''}`} ref={ref}>
          {s.items.map((x, i) => {
            const Draw = DRAW[i] || Dial;
            return (
              <li key={x.n} className={`ms-fig f-${i + 1}`}>
                <div className="ms-fig-draw">
                  <Draw />
                  {i === 0 && <span className="ms-dial-mid" aria-hidden="true"><b>40%</b>within 24 h</span>}
                </div>
                <b className="ms-fig-n">{x.n}</b>
                <Html className="ms-fig-t" html={x.text.replace(NOTE, '')} />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
