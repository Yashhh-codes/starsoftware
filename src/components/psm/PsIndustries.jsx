import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// "Built for your industry": the Star team's five industries as tabs. The
// chosen one shows its words on the left, and on the right the paperwork
// that industry's buyers juggle, drawn as a tray of six documents that
// settles in when the tab changes.

export default function PsIndustries({ industries }) {
  const [at, setAt] = useState(0);
  const x = industries.items[at];
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const i = (at + d + industries.items.length) % industries.items.length;
    setAt(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };
  return (
    <section className="sec ps-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} center />
        <div className="ps-ind-tabs" role="tablist" aria-label={industries.kicker} onKeyDown={onKey}>
          {industries.items.map((it, i) => (
            <button key={it.tab} type="button" role="tab" id={`ps-ind-${i}`} aria-controls="ps-ind-panel" aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>{it.tab}</button>
          ))}
        </div>
        <div className="ps-ind-panel" id="ps-ind-panel" role="tabpanel" aria-labelledby={`ps-ind-${at}`} key={at}>
          <div className="ps-ind-txt">
            <h3>{x.title}</h3>
            <p>{x.text}</p>
            <ul>{x.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>
          </div>
          <ul className="ps-tray">
            {x.docs.map((d, i) => (
              <li key={d} style={{ '--i': i }}>
                <span className="ps-sheet" aria-hidden="true"><i /><i /><i /><i /></span>
                <b>{d}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
