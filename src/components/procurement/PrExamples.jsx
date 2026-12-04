import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs } from './parts';

// Practical examples: six roles as tabs, and one story at a time: the
// person doing the job, then a Before / With Star switch over the text
// and the documents involved.
const PHOTOS = ['pr-ex-buyer', 'pr-ex-qa', 'pr-ex-quality', 'pr-ex-ops', 'pr-ex-coord', 'pr-ex-ap'];

export default function PrExamples({ examples }) {
  const [at, setAt] = useState(0);
  const [after, setAfter] = useState(true);
  const x = examples.items[at];
  const pick = (i) => { setAt(i); setAfter(true); };

  return (
    <section className="sec pr-ex" id="examples">
      <div className="wrap">
        <Head kicker={examples.kicker} heading={examples.heading} lede={examples.lede} />
        <Tabs id="pr-role" label="Roles" className="pr-tabs" items={examples.items} at={at} onPick={pick} render={(it) => it.role[0]} />
        <div className="pr-role" id="pr-role-panel" role="tabpanel" aria-labelledby={`pr-role-tab-${at}`} key={at}>
          <div className="pr-role-photo">
            <img src={`/procurement/img/${PHOTOS[at % PHOTOS.length]}.webp`} alt="" loading="lazy" width="1088" height="608" />
            <p><b>{x.role[0]}</b> · {x.role[1]}<span>{x.system}</span></p>
          </div>
          <div className="pr-role-body">
            <p className="pr-role-tag">{x.tag}</p>
            <h3>{x.title}</h3>
            <div className="pr-ba" role="group" aria-label="Before and with Star">
              <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}><Icon name="x" />Before</button>
              <button type="button" aria-pressed={after} onClick={() => setAfter(true)}><Icon name="check" />With Star</button>
            </div>
            <p className={`pr-ba-text${after ? ' is-after' : ''}`} key={after ? 'a' : 'b'}>{after ? x.after : x.before}</p>
            <ul className="pr-role-docs" aria-label="Documents involved">{x.docs.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
