import React, { useState } from 'react';
import { Html } from './parts';

// At a glance as a supplier file: a tab with the date, the definition set
// large, and the five facts as a picker. One fact is open at a time, set
// large beside the list of the others, so the file reads in one look.
export default function ObGlance({ glance }) {
  const [at, setAt] = useState(0);
  const { facts } = glance;
  const [, value] = facts[at];

  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + facts.length) % facts.length;
    setAt(next);
    document.getElementById(`ob-fact-${next}`)?.focus();
  };

  return (
    <section className="sec ob-glance" id="at-a-glance" aria-labelledby="ob-glance-h">
      <div className="wrap">
        <div className="ob-file">
          <p className="ob-file-tab">{glance.updated}</p>
          <h2 id="ob-glance-h">{glance.heading}</h2>
          <Html className="ob-file-def" html={glance.definition} />
          <div className="ob-facts">
            <div className="ob-facts-list" role="tablist" aria-label={glance.heading} aria-orientation="vertical" onKeyDown={onKey}>
              {facts.map(([k], i) => (
                <button key={k} id={`ob-fact-${i}`} type="button" role="tab" aria-selected={i === at} aria-controls="ob-fact-panel" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>{k}
                </button>
              ))}
            </div>
            <p className="ob-facts-panel" id="ob-fact-panel" role="tabpanel" aria-labelledby={`ob-fact-${at}`} key={at}>{value}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
