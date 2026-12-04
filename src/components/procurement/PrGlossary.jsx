import React, { useState } from 'react';
import { Head } from './parts';

// The glossary as a row of terms; the chosen term's meaning shows beneath.
export default function PrGlossary({ glossary }) {
  const [pick, setPick] = useState(0);
  const [term, meaning] = glossary.items[pick];
  return (
    <section className="sec pr-gloss" id="glossary">
      <div className="wrap">
        <Head kicker={glossary.kicker} heading={glossary.heading} />
        <div className="pr-terms" role="tablist" aria-label="Terms">
          {glossary.items.map(([t], i) => (
            <button key={t} type="button" role="tab" aria-selected={i === pick} onClick={() => setPick(i)}>{t}</button>
          ))}
        </div>
        <dl className="pr-term" key={pick} role="tabpanel">
          <dt>{term}</dt>
          <dd>{meaning}</dd>
        </dl>
      </div>
    </section>
  );
}
