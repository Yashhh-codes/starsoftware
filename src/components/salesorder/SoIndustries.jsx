import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Checks, Head } from './parts';

// Industries, as a translator. Pick one of the Star team's six kinds of
// manufacturer and a PO line appears in that industry's own shorthand,
// each part highlighted in its own colour; below it, the fields Star reads
// from each part, in the same colours. Beside it, the industry's line and
// its three points from the Star team's page.

// Highlight and underline colours for the parts of a line, in order.
const TONES = [
  ['rgba(73, 62, 229, 0.10)', '#493ee5'],
  ['rgba(0, 146, 184, 0.12)', '#0092b8'],
  ['rgba(14, 138, 95, 0.12)', '#0e8a5f'],
  ['rgba(245, 158, 11, 0.16)', '#d97706'],
  ['rgba(194, 65, 12, 0.10)', '#c2410c'],
];
// A photo for each industry tab, in the Star team's order.
const PHOTOS = [
  '/home/img/mtr/ind-manufacturing.webp',
  '/cashapp/img/ca-ind-dist.webp',
  '/home/img/photos/car-steel.webp',
  '/home/img/mtr/ind-oil-gas.webp',
  '/home/img/photos/car-pharma.webp',
  '/home/img/photos/car-construction.webp',
];

const tone = (k, extra) => ({ '--hl': TONES[k][0], '--ln': TONES[k][1], ...extra });

export default function SoIndustries({ industries }) {
  const [at, setAt] = useState(0);
  const refs = useRef([]);
  const { items, samples } = industries;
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
        <div className="so-ind-tabs" role="tablist" aria-label={industries.eyebrow} onKeyDown={key}>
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
              <img src={PHOTOS[i]} alt="" width="44" height="44" loading="lazy" />
              <span><b>{it.title}</b><small>{it.tagline}</small></span>
            </button>
          ))}
        </div>
        {items.map((it, i) => {
          const sample = samples[i];
          return (
            <div key={it.title} className="so-ind-panel" role="tabpanel" id={`so-ind-p${i}`} aria-labelledby={`so-ind-t${i}`} hidden={i !== at}>
              <div className="so-ind-tr" key={i === at ? 'on' : 'off'}>
                <p className="so-ind-k">{industries.wrote}</p>
                <p className="so-ind-raw">
                  {sample.line.map(([part, k], n) => <span key={part} style={tone(k, { '--k': n })}>{part}</span>)}
                </p>
                <p className="so-ind-k">{industries.reads}</p>
                <ul className="so-ind-reads">
                  {sample.reads.map(([label, value], k) => (
                    <li key={label} style={tone(k, { '--k': k })}><i aria-hidden="true" /><b>{label}</b><span>{value}</span></li>
                  ))}
                </ul>
                <p className="so-ind-note">{industries.note}</p>
              </div>
              <div className="so-ind-about">
                <p className="so-ind-k">{it.tagline}</p>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
                <p className="so-ind-hard"><b>{industries.hardTitle}:</b> {industries.hard[i]}</p>
                <Checks items={it.points} />
                {it.link && <a className="so-link" href={it.link[1]}>{it.link[0].replace(/\s*→$/, '')}<Icon name="arr" /></a>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
