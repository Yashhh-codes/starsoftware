import React from 'react';
import { Html } from './parts';

// At a glance, as an open spec sheet beside a procurement manager: the
// definition, then the facts in a two-column sheet with hairlines only.
export default function PrGlance({ glance }) {
  return (
    <section className="sec pr-glance" id="at-a-glance" aria-labelledby="pr-glance-h">
      <div className="wrap pr-glance-grid">
        <img src="/procurement/img/pr-glance.webp" alt="A procurement manager reviewing a supplier scorecard on a tablet" loading="lazy" width="1088" height="608" />
        <div className="pr-sheet">
          <div className="pr-sheet-top">
            <h2 id="pr-glance-h">{glance.heading}</h2>
            <p>{glance.updated}</p>
          </div>
          <Html className="pr-sheet-def" html={glance.definition} />
          <dl>
            {glance.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
