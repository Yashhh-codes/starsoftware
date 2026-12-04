import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useInView } from '../../hooks/useHomeMotion';
import { Head } from './parts';

// "Quick answer": the definition on the left; on the right the short answer
// as a dark answer card, its four takeaways ticking in one after another.
export default function CfAnswer({ what }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, threshold: 0.12 });
  return (
    <section className="sec cf-what" id="what">
      <div className="wrap cf-what-grid">
        <div>
          <Head kicker={what.kicker} heading={what.heading} />
          {what.paras.map((p) => <p key={p.slice(0, 24)} className="cf-body">{p}</p>)}
        </div>
        <div ref={ref} className={`cf-answer${seen ? ' is-on' : ''}`}>
          <div className="cf-answer-top" aria-hidden="true"><i /><i /><i /></div>
          <p className="cf-answer-p"><b>{what.answerLabel}</b> {what.answer}</p>
          <ul>
            {what.takeaways.map((t, i) => (
              <li key={t} style={{ '--d': `${300 + i * 260}ms` }}><span><Icon name="check" /></span>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
