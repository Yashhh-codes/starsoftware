import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Checks, Head, Html, Win } from './parts';

// Customer part number mapping. The Star team's example plays in a drawn
// window: four of Ridgeway Pumps' order lines meet your SKUs one by one,
// each with its confidence; the uncertain valve body goes to a rep, and
// the rep's answer is saved as a rule.

// Steps: rows 1-4 arrive (1-4), the rep confirms (5), the rule is saved (6).
export default function SoMapping({ mapping }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 6, { gap: 1100, hold: 4200 });
  const { anim } = mapping;

  return (
    <section className="sec so-map" id="sku-mapping">
      <div className="wrap so-split">
        <div>
          <Head kicker={mapping.eyebrow} heading={mapping.heading} lede={mapping.lede} />
          <Checks items={mapping.checks} />
        </div>
        <Win ref={ref} bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
          <ol className="so-maps">
            {anim.rows.map((r, i) => {
              const shown = n > i;
              const asked = !!r.confirm;
              const confirmed = asked && n >= 5;
              return (
                <li key={r.src} className={`${shown ? 'is-in' : ''}${asked && shown && !confirmed ? ' is-ask' : ''}`}>
                  <code>{r.src}</code>
                  <Icon name="right" />
                  <span className="so-maps-dst">
                    <b>{confirmed ? r.confirm[0] : r.dst}</b>
                    {confirmed
                      ? <small className="is-ok">{r.confirm[1]}</small>
                      : <small><i className="so-conf"><em style={{ width: `${r.conf}%` }} /></i>{r.meta}</small>}
                  </span>
                </li>
              );
            })}
          </ol>
          <Html className={`so-rule${n >= 6 ? ' is-in' : ''}`} html={`✦ ${anim.rule}`} />
        </Win>
      </div>
    </section>
  );
}
