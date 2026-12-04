import React from 'react';
import { Head, useTabs } from './parts';

// The glossary: ten terms to pick from, one definition open at a time,
// with the short form (MTR, COA ...) set large on the card.
export default function QcGlossary({ glossary }) {
  const t = useTabs(glossary.items.length, 'qc-gl');
  const [term, def] = glossary.items[t.on];
  const short = term.split(' (')[0];
  return (
    <section className="sec qc-gl" id="glossary">
      <div className="wrap">
        <Head kicker={glossary.kicker} heading={glossary.heading} />
        <div className="qc-gl-grid">
          <div className="qc-gl-terms" role="tablist" aria-label={glossary.kicker}>
            {glossary.items.map(([x], i) => <button key={x} {...t.tab(i)}>{x}</button>)}
          </div>
          <div className="qc-gl-card" {...t.panel} key={t.on}>
            <span className="qc-gl-abbr" aria-hidden="true">{short}</span>
            <dl><dt>{term}</dt><dd>{def}</dd></dl>
          </div>
        </div>
      </div>
    </section>
  );
}
