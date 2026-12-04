import React from 'react';
import Icon from '../home/Icon';
import { Head, Tabs } from './parts';

// Governance: the Star team's three principles behind tabs, each with its
// own small drawing: the rules written down, the confidence threshold that
// decides when the bot stops and asks, and a sales order field traced back
// to the PO line it came from.

function Rules() {
  return (
    <ul className="so-gov-rules" aria-hidden="true">
      <li><span>Price tolerance</span><b>2% · $250</b></li>
      <li><span>Credit limit</span><b>Route to credit</b></li>
      <li><span>Substitutes</span><b>Approved list</b></li>
      <li><span>Approval route</span><b>Order desk</b></li>
    </ul>
  );
}

function Confidence() {
  const lines = [99, 97, 94, 71];
  return (
    <div className="so-gov-conf" aria-hidden="true">
      <div className="so-gov-thr"><span>Threshold</span></div>
      {lines.map((v) => (
        <p key={v} className={v < 85 ? 'is-low' : undefined}>
          <i style={{ width: `${v}%` }} />
          <b>{v}%</b>
          <span>{v < 85 ? 'asks' : 'passes'}</span>
        </p>
      ))}
    </div>
  );
}

function Trace() {
  return (
    <div className="so-gov-trace" aria-hidden="true">
      <div className="so-gov-doc"><small>PO 4500-1187 · line 3</small><b>GASKET 4IN 150# SPW · 200</b></div>
      <svg viewBox="0 0 40 60" preserveAspectRatio="none"><path d="M20 0 V60" /></svg>
      <div className="so-gov-doc is-so"><small>SO-55902 · line 3</small><b>GK-04-150-SW · 200 ea</b><em><Icon name="user" />Order desk · 08:03</em></div>
    </div>
  );
}

const SCENES = [Rules, Confidence, Trace];

export default function SoControl({ control }) {
  return (
    <section className="sec so-gov" id="control">
      <div className="wrap">
        <Head kicker={control.eyebrow} heading={control.heading} />
        <Tabs id="so-gov" className="so-gov-tabs" listClass="is-cards" labels={control.items.map((it, i) => (
          <><span className="so-gov-no">{String(i + 1).padStart(2, '0')}</span>{it.title}</>
        ))}>
          {control.items.map((it, i) => {
            const Scene = SCENES[i];
            return (
              <div key={it.title} className="so-gov-panel">
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </div>
                <Scene />
              </div>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
