import React from 'react';
import { Lead } from './parts';

// What AR automation is: the definition's first sentence, the rest a "Read
// more" away, beside a photo of the manual way (a desk buried in
// remittances), then the three reasons it matters as torn-off receipt slips.
export default function ArDefinition({ definition }) {
  return (
    <section className="sec ar-def" id="what-is-ar-automation">
      <div className="wrap">
        <div className="ar-def-top">
          <div>
            <p className="ar-kicker">{definition.kicker}</p>
            <h2>{definition.heading}</h2>
            <Lead className="ar-def-answer" html={definition.answer} />
          </div>
          <figure className="ar-def-photo">
            <img src="/ar/img/ar-define.webp" alt="An AR desk piled with printed remittances, cheque stubs and sticky notes" width="1088" height="608" loading="lazy" />
          </figure>
        </div>
        <div className="ar-slips">
          {definition.cards.map(([k, h, p], i) => (
            <article key={h} className="ar-slip">
              <p className="ar-slip-k"><span>{String(i + 1).padStart(2, '0')}</span>{k}</p>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
