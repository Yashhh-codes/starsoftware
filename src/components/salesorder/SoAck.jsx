import React, { useRef } from 'react';
import { useFinalLoop } from './ssr';
import { Checks, Head } from './parts';

// Order acknowledgements. The Star team's SO-55902 is drawn as a ship plan:
// a date line from the day the PO arrived, a dashed line at the requested
// date, and each order line's shipments placed on it (one on time, one
// split with a backorder, one swapped for an approved substitute). Under
// it, a photo of the warehouse beside why this matters and what the bot does.

// Steps: the three lines are planned (1-3).
const KIND = ['is-ok', 'is-split', 'is-sub'];

export default function SoAck({ ack }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 3, { gap: 1100, hold: 4800 });
  const { anim, plan } = ack;
  const vars = { '--span': plan.span, '--req': plan.requested };

  return (
    <section className="sec so-ack" id="acknowledgements">
      <div className="wrap">
        <Head kicker={ack.eyebrow} heading={ack.heading} lede={ack.lede} />

        <figure ref={ref} className="so-plan" style={vars}>
          <div className="so-plan-head">
            <p>{plan.title}</p>
            <ul aria-hidden="true">
              <li className="is-req">Requested date</li>
              <li style={{ '--k': 'var(--so-ok)' }}>Ships as asked</li>
              <li style={{ '--k': 'var(--so-warn)' }}>Backorder</li>
              <li style={{ '--k': 'var(--so-acc)' }}>Substitute</li>
            </ul>
          </div>
          <div role="img" aria-label={`Animation: ${anim.label}`}>
            <div className="so-plan-axis" aria-hidden="true">
              <span>Line</span>
              <div className="so-plan-track">
                {plan.ticks.map(([at, label]) => (
                  <i key={label} className={at === plan.requested ? 'is-req' : undefined} style={{ '--at': at }}>{label}</i>
                ))}
              </div>
            </div>
            <ol className="so-plan-lanes" aria-hidden="true">
              {plan.lanes.map((lane, i) => (
                <li key={lane.item} className={`so-plan-lane ${KIND[i]}${n > i ? ' is-in' : ''}`}>
                  <div>
                    <b>{lane.item}</b>
                    <small>{lane.qty} · requested Nov 18</small>
                    <em>{lane.note}</em>
                  </div>
                  <div className="so-plan-row">
                    {lane.ships.length > 1 && (
                      <i className="so-plan-gap" style={{ '--from': lane.ships[0][0], '--to': lane.ships[1][0] }} />
                    )}
                    {lane.ships.map(([at, what, when, kind]) => (
                      <span key={what} className={`so-plan-pill is-${kind}${at / plan.span > 0.7 ? ' is-end' : ''}`} style={{ '--at': at }}>
                        {what}<small>{when}</small>
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </figure>

        <div className="so-ack-grid">
          <img className="so-ack-photo" src="/home/img/photos/worker-tablet.webp" alt="Warehouse worker checking stock on a tablet" width="1400" height="788" loading="lazy" />
          <div className="so-ack-side">
            <p className="so-ack-why">{ack.why}</p>
            <h3>{ack.checksTitle}</h3>
            <Checks items={ack.checks} />
          </div>
        </div>
      </div>
    </section>
  );
}
