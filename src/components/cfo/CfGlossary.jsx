import React, { useState } from 'react';
import { Head, Tabs } from './parts';

// The glossary: the twelve terms as a field of chips; the chosen term's
// plain-English meaning shows in one card underneath, the term set large.
// On a phone, where the chips wrap into many rows, the card opens right
// under the chosen chip (CSS order, from --at).
export default function CfGlossary({ glossary }) {
  const [at, setAt] = useState(0);
  const ids = (i) => ({ tab: `cf-term-t${i}`, panel: `cf-term-p${i}` });
  return (
    <section className="sec cf-gloss" id="glossary">
      <div className="wrap">
        <Head kicker={glossary.kicker} heading={glossary.heading} />
        <Tabs className="cf-terms-chips" label={glossary.heading} items={glossary.items} value={at} onChange={setAt} ids={ids} render={([t]) => t} />
        <dl className="cf-term-card" style={{ '--at': at }}>
          {glossary.items.map(([t, d], i) => (
            <div key={t} role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
