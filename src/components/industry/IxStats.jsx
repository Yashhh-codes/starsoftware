import React from 'react';
import { Head, Html } from './parts';

// The industry's numbers: three figures, large, each over a thin rule,
// with the Star team's line under it and its source link (to the source
// list at the foot of the page).
export default function IxStats({ s, band = false }) {
  return (
    <section className={`sec ix-stats${band ? " is-band" : ""}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ol className="ix-stats-row">
          {s.items.map((x, i) => (
            <li key={x.n} style={{ '--i': i }}>
              <b>{x.n}</b>
              <span className="ix-stats-rule" aria-hidden="true"><i /></span>
              <Html html={x.text} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
