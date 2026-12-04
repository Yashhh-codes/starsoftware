import React from 'react';
import Icon from '../home/Icon';
import { Head, QaList } from './parts';

// Fraud checks: the held invoice drawn as the paper it is, stamped and
// annotated with the two checks it failed; beside it the eight checks as a
// numbered list, one explained at a time.
export default function ApFraud({ fraud }) {
  const { held } = fraud;
  return (
    <section className="sec ax-fraud" id="fraud">
      <div className="wrap">
        <Head kicker={fraud.kicker} heading={fraud.heading} lede={fraud.lede} />

        <div className="ax-fraud-grid">
          <figure className="ax-paper" role="group" aria-label={held.label}>
            <div className="ax-paper-sheet">
              <p className="ax-paper-ref">{held.ref}</p>
              <div className="ax-paper-lines" aria-hidden="true"><i /><i /><i /><i /><i /><i className="s" /></div>
              <p className="ax-paper-stamp"><Icon name="alert" />{held.chip}</p>
            </div>
            <ol className="ax-paper-notes">
              {held.rows.map(([k, v]) => <li key={k}><b>{k}</b> — {v}</li>)}
            </ol>
          </figure>

          <QaList items={fraud.checks} numbered className="ax-checks" />
        </div>
      </div>
    </section>
  );
}
