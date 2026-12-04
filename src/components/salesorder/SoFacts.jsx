import React from 'react';
import { Html } from './parts';

// Under the hero: the Star team's one-paragraph answer beside their four
// figures, on a quiet band.
export default function SoFacts({ stats }) {
  return (
    <section className="so-facts" aria-label="Sales order automation in short">
      <div className="wrap so-facts-in">
        <Html className="so-facts-answer" html={stats.answer} />
        <ul className="so-facts-list">
          {stats.items.map(([b, t]) => (
            <li key={b}><b>{b}</b><span>{t}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
