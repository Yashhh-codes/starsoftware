import React, { useState } from 'react';
import Icon from '../home/Icon';
import { tabKeys } from './parts';

// "What is an AP agent": the two definitions one at a time, over a wide
// photo of an AP desk still keying paper. The agent at a glance sits on the
// photo with its first four facts; the rest open on request.
const FIRST = 4;

export default function ApWhat({ what }) {
  const [pick, setPick] = useState(0);
  const [more, setMore] = useState(false);
  const [term, text] = what.answers[pick];
  const rows = more ? what.glance.rows : what.glance.rows.slice(0, FIRST);
  return (
    <section className="sec ax-what" id="what-is-an-ap-agent">
      <div className="wrap">
        <div className="ax-split">
          <div>
            <p className="ax-kicker">{what.kicker}</p>
            <h2>{what.heading}</h2>
          </div>
          <div>
            <div className="ax-pills" role="tablist" aria-label="Definitions" onKeyDown={tabKeys(what.answers.length, pick, setPick)}>
              {what.answers.map(([t], i) => (
                <button key={t} type="button" role="tab" id={`ax-def-${i}`} aria-controls="ax-def-panel" aria-selected={i === pick} tabIndex={i === pick ? 0 : -1} onClick={() => setPick(i)}>{t}</button>
              ))}
            </div>
            <p className="ax-def" key={pick} id="ax-def-panel" role="tabpanel" aria-labelledby={`ax-def-${pick}`}><strong>{term}</strong> {text}</p>
          </div>
        </div>

        <div className="ax-what-media">
          <img src="/ap/img/ap-paper.webp" alt="An accounts payable team working through stacks of paper invoices" loading="lazy" width="1088" height="608" />
          <aside className="ax-glance" id="at-a-glance" aria-label={what.glance.title}>
            <h3>{what.glance.title}</h3>
            <dl id="ax-glance-rows">
              {rows.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <button type="button" className="ax-more" aria-expanded={more} aria-controls="ax-glance-rows" onClick={() => setMore((m) => !m)}>
              {more ? 'Show less' : `Show all ${what.glance.rows.length}`}<Icon name="plus" />
            </button>
          </aside>
        </div>
      </div>
    </section>
  );
}
