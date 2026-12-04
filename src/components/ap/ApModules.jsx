import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, tabKeys } from './parts';

// Module by module, on a dark band: the six modules as names around one AP
// agent. Pick one and its description opens beneath the hub.
export default function ApModules({ modules }) {
  const [pick, setPick] = useState(0);
  const count = modules.items.length;
  const half = Math.ceil(count / 2);
  const [, name, text] = modules.items[pick];
  const tab = ([icon, label], i) => (
    <li key={label} role="presentation">
      <button type="button" role="tab" id={`ax-mod-${i}`} aria-controls="ax-mod-panel" aria-selected={i === pick} tabIndex={i === pick ? 0 : -1} onClick={() => setPick(i)}>
        <span><Icon name={icon} /></span>{label}
      </button>
    </li>
  );

  return (
    <section className="sec ax-mods" id="capabilities">
      <div className="wrap">
        <Head kicker={modules.kicker} heading={modules.heading} lede={modules.lede} />
        <div className="ax-orbit" role="tablist" aria-label="Modules" onKeyDown={tabKeys(count, pick, setPick)}>
          <ul role="presentation">{modules.items.slice(0, half).map((m, i) => tab(m, i))}</ul>
          <div className="ax-hub" aria-hidden="true">
            <svg viewBox="0 0 240 240">
              <circle cx="120" cy="120" r="116" />
              <circle cx="120" cy="120" r="86" />
              <circle cx="120" cy="120" r="56" className="core" />
            </svg>
            <b>AP agent</b>
            <i className="ax-hub-dot" />
          </div>
          <ul role="presentation">{modules.items.slice(half).map((m, i) => tab(m, i + half))}</ul>
        </div>
        <div className="ax-mod-panel" id="ax-mod-panel" role="tabpanel" aria-labelledby={`ax-mod-${pick}`} key={pick}>
          <h3>{name}</h3>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}
