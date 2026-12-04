import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { rich } from './parts';

// ERP integration, on a dark band: the systems it posts to (the first few,
// the rest on request) beside the sync log writing itself line by line.
const FIRST = 6;

export default function ApErp({ integrations }) {
  const ref = useRef(null);
  const [more, setMore] = useState(false);
  const { log, systems } = integrations;
  const [n] = useLoop(ref, log.length, { gap: 900, hold: 4200 });
  const shown = more ? systems : systems.slice(0, FIRST);

  return (
    <section className="sec ax-erp" id="integrations">
      <div className="wrap ax-erp-grid">
        <div className="ax-erp-copy">
          <p className="ax-kicker">{integrations.kicker}</p>
          <h2>{integrations.heading}</h2>
          <p className="ax-lede">{integrations.lede}</p>
          <ul className="ax-sys" id="ax-sys">
            {shown.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <button type="button" className="ax-more" aria-expanded={more} aria-controls="ax-sys" onClick={() => setMore((m) => !m)}>
            {more ? 'Show less' : `+${systems.length - FIRST} more`}<Icon name="plus" />
          </button>
        </div>
        <div className="ax-term" ref={ref}>
          <p className="ax-term-bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{integrations.logLabel}</span></p>
          <div className="ax-log" role="log" aria-label={integrations.logLabel}>
            {log.map(([verb, line], i) => (
              <p key={line} className={n > i ? 'is-in' : undefined}><span>{verb}</span>{rich(line)}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
