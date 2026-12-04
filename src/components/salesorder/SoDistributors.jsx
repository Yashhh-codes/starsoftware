import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Chip, Head, Win } from './parts';
import SoUseCases from './SoUseCases';

// For distributors. The Star team's Kestrel HVAC order sheet is worked
// through in a drawn window: a case conversion, a backorder, a substitute
// and a drop-ship vendor PO, then the order. Below, what the bot handles
// and the six distributor use cases, behind tabs.

// Steps: banner (1), four lines each arrive then resolve (2-9), rules (10), done (11).
export default function SoDistributors({ d }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 11, { gap: 650, hold: 4400 });
  const { anim } = d;

  return (
    <section className="sec so-dist" id="distributors">
      <div className="wrap">
        <div className="so-split">
          <Head kicker={d.eyebrow} heading={d.heading} lede={d.lede} />
          <Win ref={ref} bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
            <div className={`so-sheet-top${n >= 1 ? ' is-in' : ''}`}>
              <span className="so-xls">XLS</span>
              <span><b>{anim.banner}</b> {anim.bannerSub}</span>
              <Chip kind="ac">{anim.contract}</Chip>
            </div>
            <ul className="so-sheet">
              {anim.lines.map((l, i) => (
                <li key={l.title} className={n >= 2 + i * 2 ? 'is-in' : undefined}>
                  <span><b>{l.title}</b><small>{l.sub}</small></span>
                  <Chip kind={l.tagKind} className={n >= 3 + i * 2 ? 'is-on' : 'is-wait'}>{l.tag}</Chip>
                </li>
              ))}
            </ul>
            <p className={`so-chg-rules${n >= 10 ? ' is-in' : ''}`}>{anim.rules.map((r) => <Chip key={r}>{r}</Chip>)}</p>
            <p className={`so-done${n >= 11 ? ' is-in' : ''}`}>{anim.done}</p>
          </Win>
        </div>
        <SoUseCases id="so-dist-uc" checksLabel={d.checksLabel} checks={d.checks} title={d.useCasesTitle} cases={d.useCases} />
      </div>
    </section>
  );
}
