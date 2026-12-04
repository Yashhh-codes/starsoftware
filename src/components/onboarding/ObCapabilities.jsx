import React, { useRef, useState } from 'react';
import useLoop from '../coa/useLoop';
import { Head } from './parts';

// What the agent does, on a dark band: a receiving lead photographing a
// certificate (any format, read) beside the nine capabilities in the order
// the agent uses them, from collecting the pack to creating the vendor.
// The current one is lit, opens its detail and is named over the photo;
// hovering or focusing one shows it instead.
export default function ObCapabilities({ capabilities }) {
  const { items } = capabilities;
  const ref = useRef(null);
  const [n] = useLoop(ref, items.length, { gap: 2600, hold: 2600 });
  const [hover, setHover] = useState(null);
  const at = hover ?? Math.max(n, 1) - 1;
  const [title] = items[at];

  return (
    <section className="sec ob-caps" id="capabilities">
      <div className="wrap">
        <Head kicker={capabilities.kicker} heading={capabilities.heading} />
        <div className="ob-caps-grid" ref={ref}>
          <div className="ob-caps-photo">
            <img src="/onboarding/img/ob-capabilities.webp" alt="A receiving lead photographing a supplier's certificate with her phone on a pallet of steel bar" width="1088" height="608" loading="lazy" />
            <div className="ob-caps-now" key={at} aria-hidden="true">
              <span>{String(at + 1).padStart(2, '0')}</span>
              <b>{title}</b>
            </div>
          </div>
          <ol className="ob-caps-list" onMouseLeave={() => setHover(null)}>
            {items.map(([t, p], i) => (
              <li key={t} className={i === at ? 'is-on' : i < at ? 'is-done' : undefined}>
                <button type="button" aria-expanded={i === at} onClick={() => setHover(i)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} aria-describedby={`ob-cap-${i}`}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <b>{t}</b>
                </button>
                <p id={`ob-cap-${i}`}>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
