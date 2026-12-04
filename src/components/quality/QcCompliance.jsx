import React from 'react';
import { Head, useTabs } from './parts';

// Standards and regulations: four seals to choose from; the chosen one's
// clause and what Star records for it open beside the seals.
export default function QcCompliance({ compliance }) {
  const t = useTabs(compliance.items.length, 'qc-std');
  const [ic, title, text] = compliance.items[t.on];
  return (
    <section className="sec qc-std" id="compliance">
      <div className="wrap">
        <Head kicker={compliance.kicker} heading={compliance.heading} lede={compliance.lede} />
        <div className="qc-std-grid">
          <div className="qc-std-seals" role="tablist" aria-label={compliance.kicker}>
            {compliance.items.map(([code, name], i) => (
              <button key={code} {...t.tab(i)}>
                <span className="qc-seal" aria-hidden="true">{code}</span>
                <small>{name}</small>
              </button>
            ))}
          </div>
          {/* on a phone the seals are two a row; the panel opens after the chosen one's row */}
          <div className="qc-std-panel" {...t.panel} style={{ '--at': Math.min(t.on | 1, compliance.items.length - 1) }} key={t.on}>
            <span className="qc-seal is-big" aria-hidden="true">{ic}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
