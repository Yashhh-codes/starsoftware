import React, { useState } from 'react';
import Icon from '../home/Icon';

// Governance, shown as the settings panel of a system that writes to the
// ledger: each control is a row with its switch on. One row is open at a
// time; the others show just their name.
const ICONS = ['user', 'list', 'trace', 'shield', 'check', 'pulse'];

export default function ArGovernance({ governance }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec ar-gov" id="governance">
      <div className="wrap ar-gov-grid">
        <div className="ar-gov-head">
          <p className="ar-kicker">{governance.kicker}</p>
          <h2>{governance.heading}</h2>
        </div>
        <ul className="ar-panel">
          {governance.items.map(([h, p], i) => (
            <li key={h} className={i === open ? 'is-open' : undefined}>
              <span className="ar-panel-ic" aria-hidden="true"><Icon name={ICONS[i]} /></span>
              <div>
                <h3>
                  <button type="button" aria-expanded={i === open} aria-controls={`ar-gov-${i}`} onClick={() => setOpen(i === open ? -1 : i)}>{h}</button>
                </h3>
                <p id={`ar-gov-${i}`} hidden={i !== open}>{p}</p>
              </div>
              <i className="ar-switch" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
