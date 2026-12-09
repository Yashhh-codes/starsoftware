import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Built for metals. Rated by the people who use it." The proof laid out
// like the certificate a service center checks every day: a card with a
// double ruled border; the Star team's statement at the top with the
// customer they name on a steel nameplate and a seal; then their two
// results as test results, each with a bar drawn from its own figure (the
// full bar shrinks to what is left: 30% after "up to 70%" lower, 18% after
// "82%" fewer; the part taken away hatched). The bars shrink as the card
// comes into view; the build writes them shrunk.

// what is left after the reduction, from the figure's own number
const left = (n) => {
  const m = String(n).match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? Math.max(0, 100 - parseFloat(m[1])) : 100;
};

// "up to 70%": the qualifier set smaller than the figure (same words)
function Figure({ n }) {
  const m = String(n).match(/^(up to)\s+(.*)$/i);
  return m ? <><small>{m[1]}</small> {m[2]}</> : n;
}

export default function MsCert({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.35, once: true });
  const on = SERVER || reduce || seen;

  return (
    <section className={`sec ms-cert-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`ms-cert${on ? ' is-on' : ''}`} ref={ref}>
          <div className="ms-cert-top">
            <div className="ms-cert-lead">
              <h3>{s.lead.title}</h3>
              <p>{s.lead.text}</p>
            </div>
            <div className="ms-cert-side">
              {s.lead.names.length > 0 && (
                <ul className="ms-cert-names">{s.lead.names.map((n) => <li key={n}>{n}</li>)}</ul>
              )}
              <span className="ms-cert-seal" aria-hidden="true"><Icon name="check" /></span>
            </div>
          </div>
          <ul className="ms-cert-results">
            {s.stats.map((x) => (
              <li key={x.n} style={{ '--s': left(x.n) / 100 }}>
                <b><Figure n={x.n} /></b>
                <p>{x.text}</p>
                <span className="ms-cert-bar" aria-hidden="true"><i /></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
