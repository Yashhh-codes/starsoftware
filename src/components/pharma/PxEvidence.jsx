import React, { useRef } from 'react';
import { Head, Html } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// the [1] [2] [3] source markers are left off here (the sources stay listed
// at the foot of the page)
const NOTE = /<sup>.*?<\/sup>/g;

// "FDA is reading your COA program closely." The Star team's three figures
// side by side, each over a drawing made only from its own words and
// numbers (nothing added):
// - 48 letters, "the third most-cited violation": a podium of three ranks
//   with the third marked and the regulation it names beside it. (The hook band
//   above already draws the 48 letters themselves.)
// - "10–40" days of paper-based batch release: forty day cells, the first
//   ten solid and the rest of the range lighter, day 10 and day 40 marked.
// - "300+" deaths: three hundred plain dots, shown without play.
// The drawings come in once, when the row is on screen; the build writes
// them in place.

const ORDINALS = { first: 1, second: 2, third: 3 };

function Rank({ text, on }) {
  const rank = ORDINALS[(/(first|second|third) most-cited/i.exec(text) || [])[1]?.toLowerCase()] || 3;
  const cite = (/\(([^)]*CFR[^)]*)\)/.exec(text) || [])[1];
  // podium order: 2, 1, 3
  return (
    <div className={`px-ev-rank${on ? ' is-on' : ''}`} aria-hidden="true">
      {[2, 1, 3].map((r) => (
        <span key={r} className={`px-ev-step r-${r}${r === rank ? ' is-us' : ''}`}>
          <i><b>{r}</b></i>
        </span>
      ))}
      {cite && <small className="px-ev-cite">{cite}</small>}
    </div>
  );
}

function Days({ n, on }) {
  const [lo, hi] = n.split(/[–-]/).map((v) => parseInt(v, 10));
  return (
    <div className={`px-ev-days${on ? ' is-on' : ''}`} aria-hidden="true">
      {Array.from({ length: hi }, (_, i) => {
        const day = i + 1;
        const mark = day === lo || day === hi;
        return (
          <i key={day} className={`${day <= lo ? 'is-lo' : 'is-hi'}${mark ? ' is-mark' : ''}`} style={{ transitionDelay: `${i * 0.022}s` }}>
            {mark && day}
          </i>
        );
      })}
    </div>
  );
}

function Dots({ n, on }) {
  const count = parseInt(n, 10);
  return (
    <div className={`px-ev-dots${on ? ' is-on' : ''}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => <i key={i} />)}
    </div>
  );
}

export default function PxEvidence({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const draw = (it, i) => {
    const text = it.text.replace(NOTE, '');
    if (/most-cited/i.test(text)) return <Rank text={text} on={on} />;
    if (/[–-]/.test(it.n)) return <Days n={it.n} on={on} />;
    return <Dots n={it.n} on={on} />;
  };

  return (
    <section className={`sec px-ev${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-ev-row" ref={ref}>
          {s.items.map((it, i) => (
            <figure key={it.n} className={`px-ev-fig f-${i + 1}`}>
              <div className="px-ev-draw">{draw(it, i)}</div>
              <p className="px-ev-n">{it.n}</p>
              <Html as="figcaption" className="px-ev-t" html={it.text.replace(NOTE, '')} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
