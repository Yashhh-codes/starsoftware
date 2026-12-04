import React from 'react';

// First-month results, large, over a photo of a calm finance floor.
export default function ApStats({ stats }) {
  return (
    <section className="ax-stats" aria-label="Results">
      <img src="/ap/img/ap-floor.webp" alt="" loading="lazy" width="1088" height="608" />
      <div className="wrap">
        <h2>{stats.heading}</h2>
        <ul>
          {stats.items.map(([v, label]) => <li key={label}><b>{v}</b><span>{label}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
