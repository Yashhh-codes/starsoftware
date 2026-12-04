import React from 'react';

// The figures, still on the hero's navy: where a figure is a before and
// after ("2–3 hrs → <1 min") the old number sits small and struck through
// above the new one.
export default function QcStats({ stats }) {
  return (
    <section className="qc-stats" aria-label="Results in numbers">
      <div className="wrap">
        <ul className="qc-stats-row">
          {stats.items.map(([b, s]) => {
            const [from, to] = b.split(' → ');
            return (
              <li key={s}>
                {to ? <b><s>{from}</s> <span aria-hidden="true">→</span> {to}</b> : <b>{b}</b>}
                <span>{s}</span>
              </li>
            );
          })}
        </ul>
        <p className="qc-stats-note">{stats.note} <a href={stats.noteLink[1]}>{stats.noteLink[0]}</a>.</p>
      </div>
    </section>
  );
}
