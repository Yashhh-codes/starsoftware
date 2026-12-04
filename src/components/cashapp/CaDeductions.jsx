import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Head, useTabs } from './parts';

// Deductions: pick an industry and its deductions show as codes (the Star
// team's list, split at its commas). Beside it, the evidence Star checks
// before coding one, played as the Star team's short-pay example: invoice
// against payment, the scale ticket read, then the code it was given.
export default function CaDeductions({ deductions, anim }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, anim.bars.length + 2, { gap: 700, hold: 4200 });
  const coded = anim.steps.find((s) => /^Coded/.test(s[1])) || anim.steps[0];
  const evidence = anim.steps.find((s) => /ticket/i.test(s[1])) || anim.steps[1];
  const t = useTabs(deductions.rows.length, 'ca-ded');
  const [industryHead, codesHead] = deductions.head;
  const [, list] = deductions.rows[t.on];

  return (
    <section className="sec ca-ded" id="deductions">
      <div className="wrap">
        <Head kicker={deductions.kicker} heading={deductions.heading} lede={deductions.lede} />
        <div className="ca-ded-grid">
          <div className="ca-ded-pick">
            <p className="ca-ded-label" id="ca-ded-ind">{industryHead}</p>
            <div className="ca-ded-tabs ca-chips" role="tablist" aria-labelledby="ca-ded-ind">
              {deductions.rows.map(([ind], i) => <button key={ind} {...t.tab(i)}>{ind}</button>)}
            </div>
            <div className="ca-ded-panel" {...t.panel} key={t.on}>
              <p className="ca-ded-label">{codesHead}</p>
              <ul>{list.split(', ').map((d) => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>

          <figure className="ca-ev" ref={ref} aria-label={anim.alt}>
            <p className="ca-ev-t">{anim.title}</p>
            <p className="ca-ev-sub">{anim.barsTitle}</p>
            {anim.bars.map(([k, w, v, tone], i) => (
              <p key={k} className={`ca-ev-bar${tone ? ` is-${tone}` : ''}`}>
                <span>{k}</span><i><em style={{ width: n > i ? w : 0 }} /></i><b>{v}</b>
              </p>
            ))}
            <p className={`ca-ev-row${n > anim.bars.length ? ' is-in' : ''}`}><span>{evidence[1]}</span><small>{evidence[2]}</small></p>
            <p className={`ca-ev-code${n > anim.bars.length + 1 ? ' is-in' : ''}`}><b>{coded[1]}</b><small>{coded[2]}</small></p>
          </figure>
        </div>
      </div>
    </section>
  );
}
