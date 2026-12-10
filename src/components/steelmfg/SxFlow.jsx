import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Live in weeks. Your ERP stays exactly where it is." The three steps, each
// over its own drawing, read left to right:
// 1 Forward it: the quality, customer service and AP inboxes, each sending
//   its documents on to Star.
// 2 Bots verify and compare: Star's panel ticking off specs, contracts and
//   POs, and the supplier's, customer's or heat's history.
// 3 Bots decide, then post: the ERP, unchanged, with three records landing
//   in it: one posted, one routed, one held, each with its reason and the
//   source PDF. The records are the bots' own examples from the section
//   above (the release on BPO 2290, the scrap invoice, the FeMn receipt).
// The drawings play once when the section comes into view; the build
// writes them finished.

const INBOXES = ['Quality inbox', 'Customer service inbox', 'AP inbox'];
const CHECKS = ['Specs', 'Contracts', 'POs'];
const HISTORY = ['Supplier', 'Customer', 'Heat'];
const RECORDS = [
  { kind: 'Sales order', ref: 'BPO 2290 · Rel #14', st: 'Posted', tone: 'ok', why: null },
  { kind: 'Scrap invoice', ref: 'Valley Recycling', st: 'Routed', tone: 'route', why: 'PO says NT' },
  { kind: 'Receipt', ref: 'FM-24-0917', st: 'Held', tone: 'hold', why: 'P above 0.20% max' },
];

export default function SxFlow({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const [s1, s2, s3] = s.steps;

  return (
    <section className={`sec sx-flow-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ol className={`sx-flow${on ? ' is-on' : ''}`} ref={ref}>
          <li className="sx-flow-step st-1">
            <div className="sx-flow-vis sx-inbox" aria-hidden="true">
              {INBOXES.map((x, i) => (
                <p key={x} style={{ '--i': i }}><Icon name="mail" /><span>{x}</span><i className="sx-inbox-doc"><Icon name="doc" /></i></p>
              ))}
            </div>
            <div className="sx-flow-txt"><h3><span>1</span>{s1.title}</h3><p>{s1.text}</p></div>
          </li>

          <li className="sx-flow-step st-2">
            <div className="sx-flow-vis sx-gate" aria-hidden="true">
              <p className="sx-gate-name"><Icon name="pulse" />STAR AI BOTS</p>
              <ul>
                {CHECKS.map((x, i) => <li key={x} style={{ '--i': i }}><Icon name="check" />{x}</li>)}
              </ul>
              <p className="sx-gate-hist"><Icon name="clock" /><span>History</span><b>{HISTORY.join(' · ')}</b></p>
            </div>
            <div className="sx-flow-txt"><h3><span>2</span>{s2.title}</h3><p>{s2.text}</p></div>
          </li>

          <li className="sx-flow-step st-3">
            <div className="sx-flow-vis sx-erp" aria-hidden="true">
              <div className="sx-erp-bar"><i /><i /><i /><span>Your ERP</span></div>
              <ul>
                {RECORDS.map((r, i) => (
                  <li key={r.ref} className={`t-${r.tone}`} style={{ '--i': i }}>
                    <span className="sx-erp-k"><b>{r.kind}</b>{r.ref}</span>
                    <span className="sx-erp-st">{r.st}</span>
                    <span className="sx-erp-why">{r.why && <em>{r.why}</em>}<i><Icon name="doc" />PDF</i></span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sx-flow-txt"><h3><span>3</span>{s3.title}</h3><p>{s3.text}</p></div>
          </li>
        </ol>
      </div>
    </section>
  );
}
