import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, Ico } from './parts';

// "Governance", on the light band: the Star team's six controls down the left (one
// open at a time), and on the right a single drawn exception record, the
// PO 88213 price change from further up the page. Choosing a control lights
// the part of the record it governs: the approval gate, the evidence, the
// decision trail, the routing, retention, the supplier's track record.

function Record({ at, h }) {
  const on = (i) => (at === i ? ' is-on' : '');
  return (
    <div className="ps-rec" aria-hidden="true">
      <div className="ps-rec-top">
        <span><Ico name="ack" /> {h.doc}</span>
        <em>Ridgeline Steel</em>
      </div>

      <div className={`ps-rec-z ps-rec-ev${on(1)}`}>
        <span className="ps-rec-thumb"><i /><i /><i /><i /><b /></span>
        <div>
          <p className="ps-rec-rule">{h.rule[0]}<code>{h.rule[1]}</code>{h.rule[2]}</p>
          <p className="ps-rec-diff"><span>{h.row[1]}</span><Icon name="right" /><b>{h.row[2]}</b><em>{h.row[3]}</em></p>
        </div>
      </div>

      <div className={`ps-rec-z ps-rec-gate${on(0)}`}>
        <Ico name="lock" />
        <span className="ps-fakebtn">{h.reject}</span>
        <span className="ps-fakebtn is-primary">{h.accept}</span>
      </div>

      <div className="ps-rec-split">
        <div className={`ps-rec-z ps-rec-route${on(3)}`}>
          <p><Ico name="user" /><span className="ps-rec-pill">{h.assigned}</span></p>
          <p className="is-dim"><Ico name="flask" /><span className="ps-rec-pill" /></p>
        </div>
        <div className={`ps-rec-z ps-rec-trail${on(2)}`}>
          <p><i /><span>{h.stamp}</span></p>
          <p><i /><span className="ps-rec-line" /></p>
          <p><i /><span className="ps-rec-line is-short" /></p>
        </div>
      </div>

      <div className="ps-rec-split">
        <div className={`ps-rec-z ps-rec-keep${on(4)}`}>
          <Ico name="lock" />
          <span className="ps-rec-cal">{Array.from({ length: 12 }).map((_, k) => <i key={k} />)}</span>
        </div>
        <div className={`ps-rec-z ps-rec-perf${on(5)}`}>
          {[38, 62, 30, 80, 46, 24].map((v, k) => <i key={k} style={{ height: `${v}%` }} className={k === 3 ? 'is-hi' : undefined} />)}
        </div>
      </div>
    </div>
  );
}

export default function PsGovern({ governance, record }) {
  const [at, setAt] = useState(0);
  return (
    <section className="sec ps-gov" id="governance">
      <div className="wrap">
        <Head kicker={governance.kicker} heading={governance.heading} />
        <div className="ps-gov-grid">
          <ul className="ps-gov-list">
            {governance.items.map(([b, t], i) => (
              <li key={b} className={i === at ? 'is-open' : undefined}>
                <button type="button" aria-expanded={i === at} aria-controls={`ps-gov-${i}`} onClick={() => setAt(i)}>
                  <span className="ps-gov-n">{String(i + 1).padStart(2, '0')}</span>
                  <b>{b}</b>
                </button>
                <p id={`ps-gov-${i}`} hidden={i !== at}>{t}</p>
              </li>
            ))}
          </ul>
          <Record at={at} h={record} />
        </div>
      </div>
    </section>
  );
}
