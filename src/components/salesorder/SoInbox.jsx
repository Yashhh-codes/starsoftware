import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { Head, Html } from './parts';

// Shared inbox triage, drawn as a sorting board. On the left, the Star
// team's six emails in the sales@ inbox with an unread count; on the right,
// a tray for each team, saying what lands there. One by one each email is
// labelled and dropped into its tray (the status question is answered
// outright), and the unread count falls to zero.

// Steps: the six emails are sorted (1-6), all clear (7).
export default function SoInbox({ inbox }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 7, { gap: 950, hold: 4400 });
  const { anim, trays } = inbox;
  const unread = Math.max(0, anim.mails.length - n);

  return (
    <section className="sec so-inbox" id="inbox">
      <div className="wrap">
        <Head kicker={inbox.eyebrow} heading={inbox.heading} lede={inbox.lede} />
        <figure ref={ref} className="so-ibx" role="group" aria-label={anim.label}>
          <div className="so-ibx-in">
            <div className="so-ibx-head">
              <b><Icon name="mail" />{anim.bar}</b>
              <span className={`so-ibx-count${unread === 0 ? ' is-zero' : ''}`} aria-hidden="true"><b>{unread}</b>{inbox.unread}</span>
            </div>
            <ol className="so-ibx-list" aria-hidden="true">
              {anim.mails.map((m, i) => (
                <li key={m.title} className={n > i ? 'is-done' : undefined}>
                  <i />
                  <span><b>{m.title}</b><small>{m.sub}</small></span>
                  <em>{m.tag} {m.route}</em>
                </li>
              ))}
            </ol>
          </div>
          <div className="so-ibx-side">
            <ul className="so-ibx-trays">
              {trays.map(([icon, team, text], i) => {
                const m = anim.mails[i];
                const hit = n > i;
                return (
                  <li key={team} className={`so-tray${m.routeKind === 'ok' ? ' is-auto' : ''}${hit ? ' is-hit' : ''}`}>
                    <div className="so-tray-top"><Icon name={icon} /><b>{team}</b></div>
                    <Html html={text} />
                    <div className="so-tray-slot" aria-hidden="true">
                      {hit ? <><b>{m.title}</b><small>{m.sub}</small></> : 'Waiting for mail…'}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="so-ibx-foot">
              <p className="so-ibx-why">{inbox.why}</p>
              <p className={`so-ibx-clear${n >= 7 ? ' is-in' : ''}`}><Icon name="check" />{inbox.allClear}</p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
