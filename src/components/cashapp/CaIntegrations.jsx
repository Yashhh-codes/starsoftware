import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// Integrations and results: a light band. The systems Star posts to sit as
// a board of keys that light up one after another, as receipts post to
// each; the three results stand beneath as large figures.
export default function CaIntegrations({ integrations }) {
  const ref = useRef(null);
  const count = integrations.systems.length;
  const [n] = useLoop(ref, count, { gap: 650, hold: 900 });
  const on = (n + count - 1) % count;

  return (
    <section className="sec ca-int" id="integrations">
      <div className="wrap">
        <div className="ca-int-grid">
          <Head kicker={integrations.kicker} heading={integrations.heading} lede={integrations.lede} />
          <ul className="ca-keys" aria-label={integrations.label} ref={ref}>
            {integrations.systems.map((s, i) => <li key={s} className={i === on ? 'is-on' : i < on ? 'is-done' : undefined}>{s}</li>)}
          </ul>
        </div>
        <dl className="ca-int-stats">
          {integrations.stats.map(([b, p]) => (
            <div key={b}><dt>{b}</dt><dd>{p}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
