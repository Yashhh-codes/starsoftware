import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// NCR, SCAR and CAPA: the short answer on the left (with the three record
// types as its takeaways), and on the right the closed loop playing out
// for one failed heat, step by step, from the failed check to the CAPA
// proven effective on day 60.
export default function QcLoop({ loop }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, loop.timeline.length, { gap: 1000, hold: 4000 });
  return (
    <section className="sec qc-loop" id="ncr-scar-capa">
      <div className="wrap">
        <Head kicker={loop.kicker} heading={loop.heading} lede={loop.lede} className="is-wide" />
        <div className="qc-loop-grid">
          <div>
            <p className="qc-answer"><b>{loop.answerLabel}</b> {loop.answer}</p>
            <ul className="qc-loop-keys">
              {loop.takeaways.map(([b, s]) => <li key={b}><b>{b}</b> {s}</li>)}
            </ul>
          </div>
          <ol className="qc-loop-tl" ref={ref} aria-label={loop.timelineLabel}>
            {loop.timeline.map((s, i) => (
              <li key={s.title} className={`${i < n ? 'is-in' : ''}${s.tone ? ` is-${s.tone}` : ''}`}>
                <span className="qc-loop-dot" aria-hidden="true" />
                <div><b>{s.title}</b><small>{s.small}</small></div>
                <em>{s.when}</em>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
