import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Industries: the Star team's six kinds of manufacturer as a list of names
// on the left; the chosen one opens on the right as a single order card,
// its three points drawn as the lines of a PO.

export default function SoIndustries({ industries }) {
  const [at, setAt] = useState(0);
  const refs = useRef([]);
  const { items } = industries;
  const key = (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (at + d + items.length) % items.length;
    setAt(n);
    refs.current[n]?.focus();
  };

  return (
    <section className="sec so-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.eyebrow} heading={industries.heading} lede={industries.lede} />
        <div className="so-ind-grid">
          <div className="so-ind-list" role="tablist" aria-label={industries.eyebrow} aria-orientation="vertical" onKeyDown={key}>
            {items.map((it, i) => (
              <button
                key={it.title}
                ref={(el) => { refs.current[i] = el; }}
                type="button"
                role="tab"
                id={`so-ind-t${i}`}
                aria-selected={i === at}
                aria-controls={`so-ind-p${i}`}
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
              >
                <b>{it.title}</b>
                <small>{it.tagline}</small>
              </button>
            ))}
          </div>
          {items.map((it, i) => (
            <div key={it.title} className="so-ind-card" role="tabpanel" id={`so-ind-p${i}`} aria-labelledby={`so-ind-t${i}`} hidden={i !== at}>
              <div className="so-ind-po" aria-hidden="true">
                <span>PO</span><i /><i /><i />
              </div>
              <p className="so-ind-tag">{it.tagline}</p>
              <h3>{it.title}</h3>
              <p className="so-ind-text">{it.text}</p>
              <ol className="so-ind-lines">
                {it.points.map((p, k) => (
                  <li key={p}><span>{String(k + 1).padStart(2, '0')}</span>{p}<Icon name="check" /></li>
                ))}
              </ol>
              {it.link && <a className="so-link" href={it.link[1]}>{it.link[0].replace(/\s*→$/, '')}<Icon name="arr" /></a>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
