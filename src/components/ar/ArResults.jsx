import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Go } from './parts';

// Results: a finance team reviewing a falling line on screen, under a navy
// veil, with the three published figures counting up as the band comes
// into view and the case studies named beneath.
function Count({ value, run }) {
  const num = parseFloat(value);
  const unit = value.replace(/^[\d.]+/, '');
  const [v, setV] = useState(run ? 0 : num);
  useEffect(() => {
    if (!run) { setV(num); return undefined; }
    let raf; const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(Math.round(num * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, num]);
  return <>{v}{unit}</>;
}

export default function ArResults({ results }) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.4 });
  const reduce = usePrefersReducedMotion();
  const [started, setStarted] = useState(false);
  useEffect(() => { if (seen) setStarted(true); }, [seen]);

  return (
    <section className="sec ar-res" id="results" ref={ref}>
      <img className="ar-res-bg" src="/ar/img/ar-results.webp" alt="" width="1088" height="608" loading="lazy" />
      <div className="wrap ar-res-in">
        <p className="ar-kicker">{results.kicker}</p>
        <h2>{results.heading}</h2>
        <p className="ar-lede">{results.lede}</p>
        <dl className="ar-res-stats">
          {results.stats.map(([b, p]) => (
            <div key={b}>
              <dt aria-label={b}><span aria-hidden="true">{reduce ? b : <Count value={b} run={started} />}</span></dt>
              <dd>{p}</dd>
            </div>
          ))}
        </dl>
        <div className="ar-cases">
          <span>{results.casesLabel}:</span>
          <ul>{results.cases.map((c) => <li key={c}>{c}</li>)}</ul>
          <Go label={results.casesLink[0]} href={results.casesLink[1]} />
        </div>
      </div>
    </section>
  );
}
