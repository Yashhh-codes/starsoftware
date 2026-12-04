import React, { useEffect, useState } from 'react';
import { Head, ShowAll } from './parts';

// The glossary as a two-pane dictionary: every term down the side, the
// chosen one defined large beside it. Each term keeps the Star team's
// anchor (#term-dso and so on), and opening the page at one selects it.
// On narrow screens, where the terms wrap as chips above the definition,
// the first few show and the rest open with "Show all".
const FIRST = 8;

export default function ArGlossary({ glossary }) {
  const items = glossary.items;
  const [pick, setPick] = useState(0);
  const [all, setAll] = useState(false);
  useEffect(() => {
    const i = items.findIndex(([id]) => id && id === window.location.hash.slice(1));
    if (i >= 0) { setPick(i); if (i >= FIRST) setAll(true); }
  }, [items]);
  const [, term, meaning] = items[pick];

  return (
    <section className="sec ar-gloss" id="glossary">
      <div className="wrap">
        <Head kicker={glossary.kicker} heading={glossary.heading} />
        <div className="ar-dict">
          <div>
            <ul className={`ar-dict-terms${all ? ' is-all' : ''}`} id="ar-dict-terms">
              {items.map(([id, t], i) => (
                <li key={id || t} className={i >= FIRST ? 'is-extra' : undefined}>
                  <button type="button" id={id || undefined} aria-pressed={i === pick} onClick={() => setPick(i)}>{t}</button>
                </li>
              ))}
            </ul>
            {items.length > FIRST && (
              <ShowAll open={all} onToggle={() => setAll((v) => !v)} count={items.length} controls="ar-dict-terms" className="ar-dict-more" />
            )}
          </div>
          <dl className="ar-dict-card" key={pick} aria-live="polite">
            <dt>{term}</dt>
            <dd>{meaning}</dd>
            <p className="ar-dict-n" aria-hidden="true">{String(pick + 1).padStart(2, '0')} / {items.length}</p>
          </dl>
        </div>
      </div>
    </section>
  );
}
