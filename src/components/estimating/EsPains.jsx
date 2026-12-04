import React, { useState } from 'react';
import { Head, Tabs } from './parts';

// "Six problems every sales & estimating team knows": the six as a list on
// the left; the chosen one opens on the right with a small drawing of the
// problem, the Star team's words, and the fix underneath. On a phone the
// detail opens under the chosen problem instead.

// One drawing per problem (decoration; the words carry the meaning).
function Visual({ n }) {
  if (n === 0) {
    return (
      <div className="es-pv es-pv-race" aria-hidden="true">
        {[0.92, 0.64, 0.48, 0.3].map((w, i) => (
          <div key={i} className={i === 0 ? 'is-win' : i === 3 ? 'is-you' : undefined}><i style={{ '--w': w }} /></div>
        ))}
      </div>
    );
  }
  if (n === 1) {
    return (
      <div className="es-pv es-pv-tr" aria-hidden="true">
        <div className="es-pv-col"><span>4 in sch 40 smls</span><span>1/2 PL</span><span>CUST# 88-1043</span></div>
        <div className="es-pv-q">?</div>
        <div className="es-pv-col is-codes"><span /><span /><span /></div>
      </div>
    );
  }
  if (n === 2) {
    return (
      <div className="es-pv es-pv-leak" aria-hidden="true">
        <div className="es-pv-bar"><i /><i className="is-gap" /><i /><i className="is-gap" /><i className="is-gap" /></div>
        <div className="es-pv-drips"><b /><b /><b /></div>
      </div>
    );
  }
  if (n === 3) {
    return (
      <div className="es-pv es-pv-fine" aria-hidden="true">
        <i /><i /><i /><i className="is-hit"><span>DFARS</span></i><i /><i className="is-hit is-short"><span>domestic melt</span></i><i />
      </div>
    );
  }
  if (n === 4) {
    return (
      <div className="es-pv es-pv-twice" aria-hidden="true">
        <div><b>Q-10482</b><i /><i /><i className="is-diff" /><i /></div>
        <div><b>PO 7781</b><i /><i /><i className="is-diff" /><i /></div>
      </div>
    );
  }
  return (
    <div className="es-pv es-pv-pipe" aria-hidden="true">
      <div><i /><i /><i /><i /><i /><i /></div>
      <div><i /><i /><i /></div>
      <div><span>?</span></div>
    </div>
  );
}

function Detail({ item, n, fixLabel }) {
  return (
    <div className="es-pain-detail" key={n}>
      <Visual n={n} />
      <h3><span>{item.n}</span>{item.title}</h3>
      <p>{item.text}</p>
      <p className="es-fix"><b>{fixLabel}</b> {item.fix}</p>
    </div>
  );
}

export default function EsPains({ pains }) {
  const [at, setAt] = useState(0);
  const item = pains.items[at];

  return (
    <section className="sec es-pains" id="problems">
      <div className="wrap">
        <Head kicker={pains.kicker} heading={pains.heading} />
        <div className="es-pains-grid">
          <Tabs
            id="es-pain"
            label={pains.kicker}
            items={pains.items}
            active={at}
            onChange={setAt}
            className="es-pain-list is-vertical"
            render={(p) => <><span className="es-pain-n">{p.n}</span><span className="es-pain-t">{p.title}</span></>}
          />
          <div className="es-panel es-pain-panel" role="tabpanel" id="es-pain-panel" aria-labelledby={`es-pain-tab-${at}`}>
            <Detail item={item} n={at} fixLabel={pains.fixLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
