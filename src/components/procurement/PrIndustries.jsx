import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs } from './parts';

// Industries as three tabs over one panel: the chosen industry's photo
// beside its text, the documents it deals in and its guide.
const PHOTOS = [
  ['/procurement/img/pr-ind-steel.webp', 'Tagged steel coils and plate in a service center, with a crane lifting a coil'],
  ['/procurement/img/pr-ind-mfg.webp', 'A worker scanning an incoming pallet against a delivery note in a parts warehouse'],
  ['/procurement/img/pr-ind-pharma.webp', 'A quality technician checking a quarantined drum label against a certificate'],
];

export default function PrIndustries({ industries }) {
  const [at, setAt] = useState(0);
  const x = industries.items[at];
  return (
    <section className="sec pr-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} lede={industries.lede} />
        <Tabs id="pr-ind" label={industries.kicker} className="pr-tabs" items={industries.items} at={at} onPick={setAt} render={(it) => it.title} />
        <div className="pr-ind-panel" id="pr-ind-panel" role="tabpanel" aria-labelledby={`pr-ind-tab-${at}`} key={at}>
          <img src={PHOTOS[at][0]} alt={PHOTOS[at][1]} loading="lazy" width="1088" height="608" />
          <div>
            <h3>{x.title}</h3>
            <p>{x.text}</p>
            <ul aria-label="Documents">{x.docs.map((d) => <li key={d}>{d}</li>)}</ul>
            <a href={x.link[1]} target="_blank" rel="noopener noreferrer">{x.link[0].replace(/\s*→$/, '')}<Icon name="arr" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
