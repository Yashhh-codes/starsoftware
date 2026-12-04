import React, { useState } from 'react';
import { Head, tabKeys } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// By industry: six kinds of plant as tabs; the chosen one shows what the
// bots do there, and its jobs as a short flow of stations along a belt.

export default function OpIndustries({ industries }) {
  const [at, setAt] = useState(0);
  const key = tabKeys(at, setAt, industries.items.length);
  return (
    <section className="sec op-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} />
        <div className="op-ind-grid">
          <div className="op-ind-tabs" role="tablist" aria-label={industries.kicker} aria-orientation="vertical">
            {industries.items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                role="tab"
                id={`op-ind-t${i}`}
                aria-selected={i === at}
                aria-controls={`op-ind-p${i}`}
                tabIndex={i === at ? 0 : -1}
                style={{ '--i': i }}
                onClick={(e) => { keepInPlace(e.currentTarget); setAt(i); }}
                onKeyDown={key}
              >
                {x.title}
              </button>
            ))}
          </div>
          {industries.items.map((x, i) => (
            <div key={x.title} className="op-ind-panel" id={`op-ind-p${i}`} role="tabpanel" aria-labelledby={`op-ind-t${i}`} hidden={i !== at} style={{ '--i': i }}>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <ol className="op-belt">
                {x.chips.map((c, k) => <li key={c} style={{ '--i': k }}><span>{c}</span></li>)}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
