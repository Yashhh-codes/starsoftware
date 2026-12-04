import React from 'react';
import { CasePicker } from './parts';

// NCR, SCAR and CAPA use cases: one at a time from the list, then where
// the records can live.
export default function QcNcrCases({ cases }) {
  return (
    <section className="sec qc-ncrc" aria-labelledby="qc-ncrc-h">
      <div className="wrap">
        <div className="qc-head"><h2 id="qc-ncrc-h">{cases.heading}</h2></div>
        <CasePicker items={cases.items} id="qc-ncrc" label={cases.heading} />
        <p className="qc-note">{cases.note}</p>
      </div>
    </section>
  );
}
