import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Counter, Head, tabKeys } from './parts';

// Results: the four track-record figures counting up on one strip; below,
// the three recent projects as tabs, each drawn as what was delivered (the
// carrier's day of rejected releases resent, a tag receiving its serials,
// a BOL reading the branch's remit-to from the ERP).

function Carrier() {
  return (
    <div className="op-pv op-pv-carrier">
      <div className="op-pv-day">
        <span className="op-pv-ok" style={{ flexGrow: 8 }} />
        <span className="op-pv-bad" style={{ flexGrow: 8 }} />
        <span className="op-pv-ok" style={{ flexGrow: 4 }} />
      </div>
      <div className="op-pv-hours">{[['00:00', 0], ['08:00', 40], ['16:00', 80]].map(([t, x]) => <span key={t} style={{ left: `${x}%` }}>{t}</span>)}</div>
      <p className="op-pv-resend"><Icon name="upload" />resend 08:00–now</p>
    </div>
  );
}

function Serial() {
  return (
    <div className="op-pv op-pv-serial">
      <div className="op-pv-tag">
        <small>operation tag</small>
        <b>T-30918</b>
        <ul>{['0441', '0442', '0443', '0444', '0445', '0446'].map((s, i) => <li key={s} style={{ '--i': i }}>SN-26-{s}</li>)}</ul>
      </div>
    </div>
  );
}

function Bol() {
  return (
    <div className="op-pv op-pv-bol">
      <div className="op-pv-doc">
        <b>BILL OF LADING</b>
        <span className="op-pv-field is-hot"><small>remit-to</small>branch record</span>
        <span className="op-pv-field"><small>load</small>4471</span>
        <span className="op-pv-lines"><i /><i /><i /></span>
      </div>
      <div className="op-pv-doc is-back"><b>CUSTOMS</b><span className="op-pv-lines"><i /><i /></span></div>
    </div>
  );
}

const VIS = { carrier: Carrier, serial: Serial, bol: Bol };

export default function OpProof({ proof }) {
  const [at, setAt] = useState(0);
  const key = tabKeys(at, setAt, proof.projects.length);
  return (
    <section className="sec op-proof" id="proof">
      <div className="wrap">
        <Head kicker={proof.kicker} heading={proof.heading} />
        <ul className="op-kpis">
          {proof.kpis.map(([k, who, text]) => (
            <li key={who}>
              <Counter value={k} className="op-kpi-k" />
              <span className="op-kpi-who">{who}</span>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        <h3 className="op-proj-h">{proof.projectsHeading}</h3>
        <div className="op-proj">
          <div className="op-proj-tabs" role="tablist" aria-label={proof.projectsHeading}>
            {proof.projects.map((p, i) => (
              <button
                key={p.pill}
                type="button"
                role="tab"
                id={`op-pj-t${i}`}
                aria-selected={i === at}
                aria-controls={`op-pj-p${i}`}
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
                onKeyDown={key}
              >
                {p.pill}
              </button>
            ))}
          </div>
          {proof.projects.map((p, i) => {
            const V = VIS[p.kind];
            return (
              <div key={p.pill} className="op-proj-panel" id={`op-pj-p${i}`} role="tabpanel" aria-labelledby={`op-pj-t${i}`} hidden={i !== at}>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.text}</p>
                </div>
                <div aria-hidden="true">{i === at && <V />}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
