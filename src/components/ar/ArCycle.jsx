import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Head, Go } from './parts';

// How it works: the five steps as one loop, invoice to closed item, drawn
// as a ring. The highlight travels round it on its own; picking a step from
// the list stops on it, and the centre of the ring tells what happens there.
export default function ArCycle({ how }) {
  const ref = useRef(null);
  const steps = how.steps;
  const [n, setN] = useLoop(ref, steps.length, { gap: 2600, hold: 2600 });
  const at = Math.max(n, 1) - 1;
  const s = steps[at];
  const R = 150;

  return (
    <section className="sec ar-cycle" id="how-it-works" ref={ref}>
      <div className="wrap ar-cycle-grid">
        <div>
          <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />
          <ol className="ar-cycle-list">
            {steps.map((x, i) => (
              <li key={x.title}>
                <button type="button" aria-pressed={i === at} onClick={() => setN(i + 1)}>
                  <span>{i + 1}</span>{x.title}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="ar-ring">
          <svg viewBox="-200 -200 400 400" aria-hidden="true">
            <circle r={R} className="ar-ring-track" />
            <circle r={R} className="ar-ring-done" pathLength="100" strokeDasharray={`${(at / steps.length) * 100 + 4} 100`} transform="rotate(-90)" />
            {steps.map((x, i) => {
              const a = (i / steps.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <g key={x.title} transform={`translate(${Math.cos(a) * R} ${Math.sin(a) * R})`} className={i === at ? 'is-now' : i < at ? 'is-done' : undefined}>
                  <circle r="22" />
                  <text dy="5">{i + 1}</text>
                </g>
              );
            })}
          </svg>
          <div className="ar-ring-mid" key={at} aria-live="polite">
            <b>{s.title}</b>
            <p>{s.text}</p>
            {s.link && <Go label={s.link[0]} href={s.link[1]} />}
          </div>
        </div>
      </div>
    </section>
  );
}
