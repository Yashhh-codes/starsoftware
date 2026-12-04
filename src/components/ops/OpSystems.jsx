import React from 'react';

// Works with the systems you already run: the bots in the middle, the ERPs
// on one side, and the transport, production, CRM, EDI and chat systems on
// the other, each joined to the middle by a line.

export default function OpSystems({ heading, systems }) {
  const erps = systems.filter(([, t]) => t === 'ERP');
  const rest = systems.filter(([, t]) => t !== 'ERP');
  return (
    <section className="sec op-sys" id="systems">
      <div className="wrap">
        <div className="op-head"><h2>{heading}</h2></div>
        <div className="op-sys-map">
          <div className="op-sys-erp">
            <p className="op-sys-t">ERP</p>
            <ul>{erps.map(([n]) => <li key={n}>{n}</li>)}</ul>
          </div>
          <div className="op-sys-hub" aria-hidden="true">
            <span>
              <svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 2.5l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.1-4.4 6.7-.6z" fill="currentColor" /></svg>
              Star AI bots
            </span>
          </div>
          <ul className="op-sys-rest">
            {rest.map(([n, t]) => <li key={n}><b>{n}</b><i>{t}</i></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
