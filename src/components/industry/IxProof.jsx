import React from 'react';
import { Head } from './parts';

// Proof: the Star team's statement about where the bots run (with the
// customers they name, if any) on a light lavender panel, and their two results as
// figures beside it.
export default function IxProof({ s, band = false }) {
  return (
    <section className={`sec ix-proof${band ? " is-band" : ""}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-proof-grid">
          <div className="ix-proof-lead">
            <h3>{s.lead.title}</h3>
            <p>{s.lead.text}</p>
            {s.lead.names.length > 0 && <ul>{s.lead.names.map((n) => <li key={n}>{n}</li>)}</ul>}
          </div>
          {s.stats.map((x) => (
            <div className="ix-proof-n" key={x.n}>
              <b>{x.n}</b>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
