import React, { useRef } from 'react';
import { useInView } from '../../hooks/useHomeMotion';
import { Html } from './parts';

// The Star team's six headline figures as one band of numbers under the
// hero; they rise into place in turn as the band comes into view.
export default function CfStats({ stats }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, threshold: 0.3 });
  return (
    <section className="cf-stats" aria-label="Results">
      <div className="wrap">
        <ul ref={ref} className={`cf-stat-list${seen ? ' is-on' : ''}`}>
          {stats.items.map(([b, s], i) => (
            <li key={s} style={{ '--d': `${i * 90}ms` }}>
              <b>{b}</b>
              <span>{s}</span>
            </li>
          ))}
        </ul>
        <Html className="cf-note" html={stats.note} />
      </div>
    </section>
  );
}
