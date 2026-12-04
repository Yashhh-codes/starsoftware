import React from 'react';
import Icon from '../home/Icon';

// Where the return comes from: the copy beside the three headline numbers
// drawn as figures (documents handled without a touch, field accuracy as
// a ring, minutes against hours), then the four sources of return as a
// quiet row beneath.
function Figure({ i }) {
  if (i === 0) {
    return (
      <span className="pr-fig pr-fig-docs" aria-hidden="true">
        {Array.from({ length: 10 }, (_, d) => <i key={d} className={d < 8 ? 'is-on' : undefined} />)}
      </span>
    );
  }
  if (i === 1) {
    const r = 26;
    const c = 2 * Math.PI * r;
    return (
      <svg className="pr-fig pr-fig-ring" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={r} />
        <circle cx="32" cy="32" r={r} strokeDasharray={`${c * 0.98} ${c}`} />
      </svg>
    );
  }
  return (
    <span className="pr-fig pr-fig-time" aria-hidden="true"><i /><i /></span>
  );
}

export default function PrRoi({ roi }) {
  return (
    <section className="sec pr-roi" id="roi">
      <div className="wrap">
        <div className="pr-roi-grid">
          <div>
            <p className="pr-kicker">{roi.kicker}</p>
            <h2>{roi.heading}</h2>
            <p className="pr-lede">{roi.lede}</p>
            <a className="btn btn-outline" href={roi.cta[1]} target="_blank" rel="noopener noreferrer">{roi.cta[0]}<Icon name="arr" /></a>
          </div>
          <ul className="pr-roi-figs">
            {roi.stats.map(([big, text], i) => (
              <li key={big}>
                <Figure i={i} />
                <b>{big}</b>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="pr-roi-points">
          {roi.points.map((p) => {
            const [k, ...rest] = p.split(': ');
            return <li key={p}><b>{k}:</b> {rest.join(': ')}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
