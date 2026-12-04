import React from 'react';
import { Head, useTabs, CasePicker } from './parts';

// MTR and COA use cases: simple or complex first, then one case at a time,
// picked from the list beside it.
export default function QcUseCases({ uc }) {
  const t = useTabs(uc.groups.length, 'qc-uc');
  const g = uc.groups[t.on];
  return (
    <section className="sec qc-uc" id="use-cases">
      <div className="wrap">
        <Head kicker={uc.kicker} heading={uc.heading} lede={uc.lede} />
        <div className="qc-seg" role="tablist" aria-label={uc.tabsLabel}>
          {uc.groups.map((x, i) => <button key={x.label} {...t.tab(i)}>{x.label}</button>)}
        </div>
        <div {...t.panel} key={t.on} className="qc-uc-panel">
          <CasePicker items={g.items} id={`qc-uc-${t.on}`} label={g.label} />
          {g.note && <p className="qc-note">{g.note}</p>}
        </div>
      </div>
    </section>
  );
}
