import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Checks, Chip, Head, Win } from './parts';

// Shared inbox triage. The Star team's six emails arrive in the sales@
// inbox; one by one each is labelled and sent where it belongs, and the
// count of unread falls to zero.

export default function SoInbox({ inbox }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 7, { gap: 900, hold: 4200 });
  const { anim } = inbox;

  return (
    <section className="sec so-inbox" id="inbox">
      <div className="wrap so-split">
        <div>
          <Head kicker={inbox.eyebrow} heading={inbox.heading} lede={inbox.lede} />
          <Checks items={inbox.checks} />
        </div>
        <Win ref={ref} bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
          <ul className="so-mails">
            {anim.mails.map((m, i) => (
              <li key={m.title} className={n > i ? 'is-sorted' : undefined}>
                <i className="so-mails-dot" />
                <span className="so-mails-t"><b>{m.title}</b><small>{m.sub}</small></span>
                <span className="so-mails-r">
                  <Chip kind={m.tagKind}>{m.tag}</Chip>
                  <Chip kind={m.routeKind}>{m.route}</Chip>
                </span>
              </li>
            ))}
          </ul>
          <div className={`so-sum${n >= 7 ? ' is-in' : ''}`}>
            {anim.sum.map(([l, v, k]) => <p key={l} className={k ? `is-${k}` : undefined}><small>{l}</small><b>{v}</b></p>)}
          </div>
        </Win>
      </div>
    </section>
  );
}
