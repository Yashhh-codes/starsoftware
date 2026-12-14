import React, { useRef } from 'react';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Built for metals. Rated by the people who use it." One proof card. Top:
// the Star team's statement on the left and the customers they name, set
// large, on the right. Bottom: their two results, each drawn from its own
// figure: "up to 70%" lower cost as a ring that closes down to the 30% that
// is left; "82%" fewer errors as a hundred dots of which 82 fade and 18
// stay. Both play once as the card comes into view; the build writes them
// finished.

const pctOf = (n) => {
  const m = String(n).match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? parseFloat(m[1]) : 0;
};

// "up to 70%": the qualifier set smaller than the figure (same words)
function Figure({ n }) {
  const m = String(n).match(/^(up to)\s+(.*)$/i);
  return m ? <><small>{m[1]}</small> {m[2]}</> : n;
}

// Customer logos by the name the page uses; a name without a logo yet is
// shown as the name alone.
const LOGO = {
  'Triple-S Steel': '/home/img/color/triple-s-steel.png',
  Mitsubishi: '/home/img/color/mitsubishi-electric.svg',
};

const R = 46;
const C = 2 * Math.PI * R;

export default function SxRated({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const [cost, errs] = s.stats;
  const keep = 100 - pctOf(cost.n); // the cost that is left
  const stay = 100 - pctOf(errs.n); // the errors that are left

  return (
    <section className={`sec sx-rated-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-rated${on ? ' is-on' : ''}`} ref={ref}>
          <div className="sx-rated-top">
            <div className="sx-rated-lead">
              <h3>{s.lead.title}</h3>
              <p>{s.lead.text}</p>
            </div>
            <ul className="sx-rated-names">
              {s.lead.names.map((x, i) => (
                <li key={x} className={LOGO[x] ? undefined : 'no-logo'} style={{ '--i': i }}>
                  {LOGO[x] && (
                    <span className="sx-rated-logo">
                      <img src={LOGO[x]} alt="" width="120" height="40" loading="lazy" decoding="async" />
                    </span>
                  )}
                  <span className="sx-rated-name">{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="sx-rated-stats">
            <div className="sx-rated-stat">
              <svg className="sx-ring" viewBox="0 0 110 110" aria-hidden="true" style={{ '--c': C, '--keep': keep / 100 }}>
                <circle className="sx-ring-all" cx="55" cy="55" r={R} />
                <circle className="sx-ring-keep" cx="55" cy="55" r={R} />
              </svg>
              <div>
                <p className="sx-rated-fig"><Figure n={cost.n} /></p>
                <p className="sx-rated-txt">{cost.text}</p>
              </div>
            </div>
            <div className="sx-rated-stat">
              <div className="sx-dots" aria-hidden="true">
                {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < stay ? 'is-stay' : undefined} style={{ '--i': i }} />)}
              </div>
              <div>
                <p className="sx-rated-fig"><Figure n={errs.n} /></p>
                <p className="sx-rated-txt">{errs.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
