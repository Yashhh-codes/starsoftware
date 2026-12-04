import React from 'react';
import { Pill, useTabs } from './parts';

// The records the bots fill in, drawn as the form a quality lead would
// open: NCR, SCAR or CAPA, each field with a small tag saying where its
// value came from.
export default function QcRecords({ records }) {
  const t = useTabs(records.items.length, 'qc-rec');
  const r = records.items[t.on];
  return (
    <section className="sec qc-rec" aria-labelledby="qc-rec-h">
      <div className="wrap">
        <div className="qc-head qc-rec-head">
          <h2 id="qc-rec-h">{records.heading}</h2>
          <div className="qc-seg" role="tablist" aria-label={records.tabsLabel}>
            {records.items.map((x, i) => <button key={x.tab} {...t.tab(i)}>{x.tab}</button>)}
          </div>
        </div>
        <div className="qc-rec-panel" {...t.panel} key={t.on}>
          <div className="qc-rec-form">
            <div className="qc-rec-top">
              <span className="qc-rec-dots" aria-hidden="true"><i /><i /><i /></span>
              <b>{r.id}</b>
              <Pill tone={r.tone}>{r.status}</Pill>
            </div>
            <dl className="qc-rec-fields">
              {r.fields.map(([k, v, src], i) => (
                <div key={k} style={{ '--i': i }}>
                  <dt>{k}</dt>
                  <dd>{v} <i>{src}</i></dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="qc-rec-note">{r.note}</p>
        </div>
      </div>
    </section>
  );
}
