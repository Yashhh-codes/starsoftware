import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { Head, Html } from './parts';

// PO to sales order: the checks before anything reaches the ERP. The Star
// team's live check of PO-88231 is drawn as an inspection ticket: each
// check is stamped PASS or HOLD, the price line opens to show PO against
// contract, the rep decides, and a "Released to ERP" stamp lands under the decision, in its own space so it covers no line. Beside
// it, their rules as a rule book; under the ticket, why this matters.

const RULE_ICON = ['check', 'alert', 'shield', 'layers', 'clock'];

// Steps: six checks land (1-6), the rep is asked (7), the rep picks (8),
// the order is released (9).
function Ticket({ anim, ticket }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 9, { gap: 750, gaps: [750, 750, 750, 1200, 750, 1100, 1500, 1300], hold: 4600 });
  return (
    <figure ref={ref} className="so-tk">
      <div className="so-tk-paper" role="img" aria-label={`Animation: ${anim.label}`}>
        <div className="so-tk-head" aria-hidden="true">
          <span>{ticket.title}</span>
          <b>{anim.po}</b>
          <small>{anim.customer} · checked against {anim.against}</small>
        </div>
        <ol className="so-tk-rows" aria-hidden="true">
          {anim.checks.map(([label, value, ok], i) => (
            <li key={label} className={`${n > i ? 'is-in' : ''}${ok ? '' : ' is-hold'}`}>
              <span>{label}</span>
              <em>{value}</em>
              <b className="so-tk-mark">{ok ? 'PASS' : 'HOLD'}</b>
              {!ok && (
                <dl className="so-tk-diff">
                  {ticket.price.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
              )}
            </li>
          ))}
        </ol>
        <div className={`so-tk-decide${n >= 7 ? ' is-in' : ''}`} aria-hidden="true">
          <b>{ticket.decide}:</b>
          {anim.exc.btns.map((b, i) => <span key={b} className={n >= 8 && i === anim.exc.pick ? 'is-pick' : undefined}>{b}</span>)}
        </div>
        <p className={`so-tk-stamp${n >= 9 ? ' is-in' : ''}`} aria-hidden="true">
          {ticket.stamp[0]}
          <small>{ticket.stamp[1]}</small>
        </p>
      </div>
      <figcaption>{anim.caption}</figcaption>
    </figure>
  );
}

export default function SoValidate({ validation }) {
  const { anim, table, ticket } = validation;
  return (
    <section className="sec so-val" id="validation">
      <div className="wrap">
        <Head kicker={validation.eyebrow} heading={validation.heading} lede={validation.lede} />
        <div className="so-val-grid">
          <div>
            <Ticket anim={anim} ticket={ticket} />
            <blockquote className="so-pull"><p>{validation.why}</p></blockquote>
          </div>
          <div className="so-book2">
            <h3>{validation.rulesTitle}</h3>
            <ol aria-label={`${table.head[0]} and ${table.head[1].toLowerCase()}`}>
              {table.rows.map(([rule, action], i) => (
                <li key={rule} className={i === 0 ? 'is-pass' : undefined}>
                  <Icon name={RULE_ICON[i]} />
                  <p>
                    <b>{rule}</b>
                    <i>{action}.</i> {validation.ruleNotes[i]}
                  </p>
                </li>
              ))}
            </ol>
            <Html as="small" html={validation.rulesNote} />
            <p className="so-note"><Icon name="shield" /><span>{validation.note}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}
