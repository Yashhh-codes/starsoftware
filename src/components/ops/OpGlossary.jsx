import React, { useState } from 'react';
import { Head, tabKeys } from './parts';

// The glossary: the eight terms as a row of tags; the chosen term's plain
// meaning is shown large on a printed label, one at a time.

export default function OpGlossary({ glossary }) {
  const [at, setAt] = useState(0);
  const key = tabKeys(at, setAt, glossary.items.length);
  return (
    <section className="sec op-gl" id="glossary">
      <div className="wrap op-gl-grid">
        <div>
          <Head kicker={glossary.kicker} heading={glossary.heading} />
          <div className="op-gl-terms" role="tablist" aria-label={glossary.kicker}>
            {glossary.items.map(([term], i) => (
              <button
                key={term}
                type="button"
                role="tab"
                id={`op-gl-t${i}`}
                aria-selected={i === at}
                aria-controls={`op-gl-p${i}`}
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
                onKeyDown={key}
              >
                {term}
              </button>
            ))}
          </div>
        </div>
        <div className="op-label-wrap">
          {glossary.items.map(([term, def], i) => (
            <dl key={term} className="op-label" id={`op-gl-p${i}`} role="tabpanel" aria-labelledby={`op-gl-t${i}`} hidden={i !== at}>
              <span className="op-label-hole" aria-hidden="true" />
              <dt>{term}</dt>
              <dd>{def}</dd>
              <span className="op-label-code" aria-hidden="true">{Array.from({ length: 34 }, (_, k) => <i key={k} style={{ '--w': `${1 + ((k * 7 + i * 3) % 4)}px` }} />)}</span>
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
