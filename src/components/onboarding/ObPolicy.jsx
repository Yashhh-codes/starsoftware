import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// Policy into rules: the three steps down the left; on the right, the
// policy page itself as the one visual. One clause at a time is
// highlighted and becomes a rule below, with the clause it came from and
// whether it is approved yet.
export default function ObPolicy({ policy }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, policy.clauses.length, { gap: 1700, hold: 4200 });

  return (
    <section className="sec ob-policy" id="policy">
      <div className="wrap ob-policy-grid">
        <div>
          <Head kicker={policy.kicker} heading={policy.heading} />
          <ol className="ob-rsteps">
            {policy.steps.map(([no, title, text]) => (
              <li key={no}>
                <span>{no}</span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="ob-policy-fig" ref={ref} aria-label={policy.label}>
          <div className="ob-paper">
            <p className="ob-paper-bar"><span>{policy.bar}</span><em>{policy.barPill}</em></p>
            <p className="ob-paper-text">
              {policy.clauses.map(([no, pre, mark, post], i) => (
                <React.Fragment key={no}>
                  <b>{no}</b> {pre}<mark className={i < n ? 'is-on' : undefined}>{mark}</mark>{post}{' '}
                </React.Fragment>
              ))}
            </p>
            <ul className="ob-rules">
              {policy.rules.map(([id, text, src, pill, ok], i) => (
                <li key={id} className={i < n ? 'is-in' : undefined}>
                  <span className="ob-rid">{id}</span>
                  <span className="ob-rt">{text}</span>
                  <span className="ob-rs">{src}</span>
                  <em className={ok ? 'is-ok' : 'is-warn'}>{pill}</em>
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
    </section>
  );
}
