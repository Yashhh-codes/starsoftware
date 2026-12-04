import React, { useState } from 'react';
import { Head, Tabs } from './parts';

// Industries and integrations, one at a time behind a two-way switch.
// Industries: a grid of eight tiles. Integrations: the ERPs and file
// formats drawn as a hub, Star in the middle posting out to each.
export default function CfReach({ reach }) {
  const [at, setAt] = useState(0);
  const parts = [reach.industries, reach.integrations];
  const ids = (i) => ({ tab: `cf-reach-t${i}`, panel: `cf-reach-p${i}` });
  return (
    <section className="sec cf-reach" id="industries">
      <div className="wrap">
        <Tabs className="cf-seg cf-reach-seg" label="Industries and integrations" items={parts} value={at} onChange={setAt} ids={ids} render={(p) => p.kicker} />
        <div className="cf-reach-panel" role="tabpanel" id={ids(0).panel} aria-labelledby={ids(0).tab} hidden={at !== 0}>
          <Head heading={reach.industries.heading} />
          <ul className="cf-ind">
            {reach.industries.items.map((x, i) => (
              <li key={x}><em>{String(i + 1).padStart(2, '0')}</em>{x}</li>
            ))}
          </ul>
        </div>
        <div className="cf-reach-panel" role="tabpanel" id={ids(1).panel} aria-labelledby={ids(1).tab} hidden={at !== 1}>
          <Head heading={reach.integrations.heading} />
          <div className="cf-hub">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {reach.integrations.items.map((x, i) => {
                const a = (i / reach.integrations.items.length) * Math.PI * 2 - Math.PI / 2;
                return <line key={x} x1="50" y1="50" x2={50 + Math.cos(a) * 40} y2={50 + Math.sin(a) * 38} />;
              })}
            </svg>
            <span className="cf-hub-core">Star</span>
            <ul>
              {reach.integrations.items.map((x, i) => {
                const a = (i / reach.integrations.items.length) * Math.PI * 2 - Math.PI / 2;
                return <li key={x} style={{ left: `${50 + Math.cos(a) * 40}%`, top: `${50 + Math.sin(a) * 38}%`, '--d': `${i * 70}ms` }}>{x}</li>;
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
