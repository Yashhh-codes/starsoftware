import React from 'react';
import Icon from '../home/Icon';
import { Pill, useTabs } from './parts';

// What gets created automatically, and from what: the six triggers to
// pick from; the chosen one reads as a short flow, from the trigger to the
// record Star creates, what is filled in, and what a person still does.
export default function QcTriggers({ triggers }) {
  const t = useTabs(triggers.rows.length, 'qc-trg');
  const r = triggers.rows[t.on];
  const [cTrigger, cCreates, cFilled, cPerson] = triggers.cols;
  return (
    <section className="sec qc-trg" id="ncr-records" aria-labelledby="qc-trg-h">
      <div className="wrap">
        <div className="qc-head">
          <h2 id="qc-trg-h">{triggers.heading}</h2>
        </div>
        <div className="qc-trg-grid">
          <div className="qc-trg-list" role="tablist" aria-label={cTrigger} aria-orientation="vertical">
            <p className="qc-trg-cap" aria-hidden="true">{cTrigger}</p>
            {triggers.rows.map((x, i) => (
              <button key={x.trigger} {...t.tab(i)}><i className={`is-${x.tone || 'n'}`} />{x.trigger}</button>
            ))}
          </div>
          <div className="qc-trg-flow" {...t.panel} key={t.on}>
            <div className="qc-trg-step is-trigger">
              <small>{cTrigger}</small>
              <p>{r.trigger}</p>
            </div>
            <span className="qc-trg-arr" aria-hidden="true"><Icon name="right" /></span>
            <div className="qc-trg-step is-creates">
              <small>{cCreates}</small>
              <p><Pill tone={r.tone}>{r.creates}</Pill></p>
            </div>
            <span className="qc-trg-arr" aria-hidden="true"><Icon name="right" /></span>
            <div className="qc-trg-step is-filled">
              <small>{cFilled}</small>
              <p>{r.filled}</p>
            </div>
            <div className="qc-trg-step is-person">
              <span className="qc-trg-ic" aria-hidden="true"><Icon name="user" /></span>
              <div><small>{cPerson}</small><p>{r.person}</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
