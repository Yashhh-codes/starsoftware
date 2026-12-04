import React from 'react';
import { Head, useTabs } from './parts';

// By industry: five tabs, one industry at a time, each with a line drawing
// of what that team handles.

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };
const ART = [
  // steel: stacked plates and a beam
  <g key="m" {...S}><path d="M18 84h84l-10 12H8z" /><path d="M24 70h80l-10 12H14z" /><path d="M30 56h80l-10 12H20z" /><path d="M34 24h52M34 46h52M60 24v22" /></g>,
  // pipe with a valve wheel
  <g key="p" {...S}><path d="M8 66h36M76 66h36M8 56v20M112 56v20" /><path d="M44 52h32v28H44z" /><path d="M60 52V32" /><circle cx="60" cy="24" r="10" /><path d="M50 24h20M60 14v20" /></g>,
  // a structure with a crane hook
  <g key="e" {...S}><path d="M20 100V28h58" /><path d="M20 28l18 18M38 28L20 46M20 46l18 18M38 46L20 64M20 64l18 18M38 64L20 82" /><path d="M38 28v72" /><path d="M78 28v26" /><path d="M72 54h12l-2 10a4 4 0 01-8 0" /><path d="M58 100h46" /></g>,
  // a lab flask
  <g key="f" {...S}><path d="M48 18h24M52 18v28L28 92a6 6 0 005 9h54a6 6 0 005-9L68 46V18" /><path d="M38 74h44" /><circle cx="54" cy="86" r="3" /><circle cx="68" cy="82" r="2" /></g>,
  // a gear
  <g key="g" {...S}><circle cx="60" cy="60" r="14" /><path d="M60 22v12M60 86v12M22 60h12M86 60h12M33 33l8 8M79 79l8 8M33 87l8-8M79 41l8-8" /><circle cx="60" cy="60" r="28" /></g>,
];

export default function QcIndustries({ industries }) {
  const t = useTabs(industries.items.length, 'qc-ind');
  const it = industries.items[t.on];
  return (
    <section className="sec qc-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} />
        <div className="qc-ind-tabs" role="tablist" aria-label={industries.tabsLabel}>
          {industries.items.map((x, i) => <button key={x.tab} {...t.tab(i)}>{x.tab}</button>)}
        </div>
        <div className="qc-ind-panel" {...t.panel} key={t.on}>
          <svg className="qc-ind-art" viewBox="0 0 120 120" aria-hidden="true">{ART[t.on]}</svg>
          <div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
