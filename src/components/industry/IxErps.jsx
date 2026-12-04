import React from 'react';
import { Head } from './parts';

// Works with your ERP: Star in the middle, the named ERPs around it, each
// joined to it by a line a record travels along; the other ways in
// (API, SFTP, email) as the last stop.
export default function IxErps({ s, band = false }) {
  const all = [...s.names, s.more];
  return (
    <section className={`sec ix-erps${band ? " is-band" : ""}`}>
      <div className="wrap ix-erps-grid">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-hub">
          <span className="ix-hub-core" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 2.8l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor" /></svg>
          </span>
          <ul>
            {all.map((n, i) => (
              <li key={n} className={i === all.length - 1 ? 'is-more' : undefined} style={{ '--i': i, '--n': all.length }}>
                <i aria-hidden="true" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
