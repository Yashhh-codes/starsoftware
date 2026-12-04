import React from 'react';
import Icon from '../home/Icon';
import { Html, useTabs } from './parts';

// "What is cash application?": an editorial spread. The heading stays put
// on the left while the definition reads large on the right. Below it, the
// two questions every AR team asks sit as a pair of tabs, one answer open
// at a time.
const MARKS = ['clock', 'alert'];

export default function CaDefine({ define }) {
  const t = useTabs(define.points.length, 'ca-def');
  const [, answer] = define.points[t.on];
  return (
    <section className="sec ca-def" id="what-is-cash-application">
      <div className="wrap ca-def-grid">
        <div className="ca-def-side">
          <p className="ca-kicker">{define.kicker}</p>
          <h2>{define.heading}</h2>
        </div>
        <div className="ca-def-main">
          <Html className="ca-def-answer" html={define.answer} />
          <div className="ca-def-qs">
            <div className="ca-def-tabs" role="tablist" aria-label={define.heading}>
              {define.points.map(([q], i) => (
                <button key={q} {...t.tab(i)}>
                  <span className="ca-def-ic" aria-hidden="true"><Icon name={MARKS[i] || 'doc'} /></span>
                  {q}
                </button>
              ))}
            </div>
            <p className="ca-def-a" {...t.panel} key={t.on}>{answer}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
