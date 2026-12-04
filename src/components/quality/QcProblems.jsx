import React from 'react';
import Icon from '../home/Icon';
import { Head, useTabs } from './parts';

// "Does this sound like your week?": the six things quality teams say, as
// quotes to pick from. The chosen one opens as a before and after: the
// problem as they live it, then how the bots solve it.
export default function QcProblems({ problems }) {
  const t = useTabs(problems.items.length, 'qc-prob');
  const p = problems.items[t.on];
  return (
    <section className="sec qc-prob" id="problems">
      <div className="wrap">
        <Head kicker={problems.kicker} heading={problems.heading} lede={problems.lede} />
        <div className="qc-prob-grid">
          <div className="qc-prob-quotes" role="tablist" aria-label="Problems" aria-orientation="vertical">
            {problems.items.map((x, i) => (
              <button key={x.title} {...t.tab(i)}>{x.quote}</button>
            ))}
          </div>
          <div className="qc-prob-panel" {...t.panel} key={t.on}>
            <div className="qc-prob-before">
              <p className="qc-prob-q">{p.quote}</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
            <span className="qc-prob-arrow" aria-hidden="true"><Icon name="right" /></span>
            <div className="qc-prob-after">
              <span className="qc-prob-ic" aria-hidden="true"><Icon name="check" /></span>
              <p><b>{problems.fixLabel}</b> {p.fix}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
