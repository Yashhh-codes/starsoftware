import React, { useState } from 'react';
import { Html, ShowAll } from './parts';

// The key facts, set as an account statement: a navy header and numbered
// ledger lines, each fact against its label. The first lines show; the rest
// open from the statement's foot.
const FIRST = 4;

export default function ArFacts({ facts }) {
  const [all, setAll] = useState(false);
  const rows = all ? facts.items : facts.items.slice(0, FIRST);
  return (
    <section className="sec ar-facts" id="key-facts">
      <div className="wrap">
        <div className="ar-stmt">
          <div className="ar-stmt-head">
            <h2>{facts.heading}</h2>
            <span aria-hidden="true">{String(facts.items.length).padStart(2, '0')}</span>
          </div>
          <dl id="ar-facts-list">
            {rows.map(([k, v], i) => (
              <div key={k}>
                <dt><span>{String(i + 1).padStart(2, '0')}</span>{k}</dt>
                <Html as="dd" html={v} />
              </div>
            ))}
          </dl>
          {facts.items.length > FIRST && (
            <div className="ar-stmt-foot">
              <ShowAll open={all} onToggle={() => setAll((v) => !v)} count={facts.items.length} controls="ar-facts-list" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
