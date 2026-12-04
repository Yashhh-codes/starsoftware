import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Html, MoreButton } from './parts';

// Exceptions and learning: the straight-through rate climbing week by week
// (the Star team's illustrative figures) above the conversation that makes
// it climb: an exception asked, a reviewer's answer, the rule saved, and
// next month the same pattern applied on its own. The first paragraph
// leads; the rest of the copy opens on request.
export default function CaLearning({ learning, anim }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const [lead, ...rest] = learning.paras;
  const steps = anim.steps.length;
  const [n] = useLoop(ref, anim.bars.length + steps + 1, { gap: 900, hold: 4600 });
  const target = anim.bars.find(([, , v]) => /Target/.test(v));

  return (
    <section className="sec ca-learn" id="learning">
      <div className="wrap ca-learn-grid">
        <div className="ca-learn-copy">
          <p className="ca-kicker">{learning.kicker}</p>
          <h2>{learning.heading}</h2>
          <p className="ca-learn-p">{lead}</p>
          <div id="ca-learn-more" hidden={!open}>
            {rest.map((p) => <p key={p} className="ca-learn-p">{p}</p>)}
          </div>
          {rest.length > 0 && <MoreButton open={open} onToggle={() => setOpen((v) => !v)} controls="ca-learn-more" more="Read more" less="Show less" />}
          <ul className="ca-checks">
            {learning.checks.map((c) => <li key={c}><Icon name="check" /><Html as="span" html={c} /></li>)}
          </ul>
        </div>

        <figure className="ca-board" ref={ref} aria-label={anim.alt}>
          <p className="ca-board-t">{anim.barsTitle}</p>
          <div className="ca-chart">
            {target && <span className="ca-chart-target" style={{ bottom: '80%' }}><em>{target[2]}</em></span>}
            {anim.bars.map(([k, w, v, tone], i) => (
              <div key={k} className={`ca-col${tone ? ` is-${tone}` : ''}`}>
                <b>{w}</b>
                <i style={{ height: n > i ? w : '4%' }} />
                <span>{k}</span>
                <small>{v === target?.[2] ? '' : v}</small>
              </div>
            ))}
          </div>
          <ol className="ca-thread">
            {anim.steps.map(([time, title, sub, kind, label], i) => (
              <li key={title} className={`is-${kind}${n > anim.bars.length + i ? ' is-in' : ''}${/^Reviewer/.test(title) ? ' is-person' : ''}`}>
                <div>
                  <p><time>{time}</time><em>{label}</em></p>
                  <b>{title}</b>
                  <small>{sub}</small>
                </div>
              </li>
            ))}
          </ol>
          <p className={`ca-board-foot${n > anim.bars.length + steps - 1 ? ' is-in' : ''}`}><span>{anim.foot[0]}</span><span>{anim.foot[1]}</span></p>
        </figure>
      </div>
    </section>
  );
}
