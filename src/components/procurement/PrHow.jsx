import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Head, Tabs } from './parts';

// How it works: five stations on one rail, a document travelling along
// it and each station lighting as the document reaches it. Only the
// current station's explanation shows, beneath the rail; picking a
// station stops the travel there.
const ICONS = ['upload', 'doc', 'shield', 'alert', 'layers'];

export default function PrHow({ how }) {
  const ref = useRef(null);
  const total = how.steps.length;
  const [n] = useLoop(ref, total, { gap: 3000, hold: 4000 });
  const [pick, setPick] = useState(null);
  const at = pick ?? Math.min(Math.max(n, 1), total) - 1;
  const [k, t, p] = how.steps[at];

  return (
    <section className="sec pr-how" id="how-it-works">
      <div className="wrap">
        <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />
        <div className="pr-rail-wrap" ref={ref} style={{ '--at': at, '--n': total }}>
          <span className="pr-rail-line" aria-hidden="true"><i /></span>
          <Tabs
            id="pr-step"
            label={how.heading}
            className="pr-rail"
            items={how.steps}
            at={at}
            onPick={setPick}
            render={([, title], i) => (
              <>
                <span className={`pr-rail-ic${i <= at ? ' is-on' : ''}`}><Icon name={ICONS[i % ICONS.length]} /></span>
                <b>{title}</b>
              </>
            )}
          />
        </div>
        <div className="pr-step" id="pr-step-panel" role="tabpanel" aria-labelledby={`pr-step-tab-${at}`} key={at}>
          <small>{k}</small>
          <h3>{t}</h3>
          <p>{p}</p>
        </div>
      </div>
    </section>
  );
}
