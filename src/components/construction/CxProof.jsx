import React, { useRef } from 'react';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Built for contractors. Rated by the people who use it." The lead says the
// bots are "built on the same engine metals companies rely on", so its half
// of the card is that lineage: what the engine reads for steel service
// centers and fabricators, the one engine, and what it now reads for
// contractors (every name from the lead's own sentence). The other half
// holds the two results, each as a before-and-after dot on a 0 to 100% scale
// (the "With Star" dot at what is left: 30% of the cost, 18% of the errors).
// The page's own G2 rating (the hero's) closes the card. The dots slide once
// when the card is on screen; the build writes them in place.

const pctLeft = (n) => {
  const m = /(\d+(?:\.\d+)?)%/.exec(n || '');
  return m ? 100 - parseFloat(m[1]) : null;
};
const listOf = (s) => (s || '').split(/,\s*|\s+and\s+/).map((w) => w.trim()).filter(Boolean);
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

export default function CxProof({ s, g2, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const { lead } = s;
  // "The bots that read mill certs and orders for steel service centers and
  // fabricators now read bid packages, pay apps and compliance documents for
  // contractors."
  const m = /read (.+?) for (.+?) now read (.+?) for (.+?)\.?$/i.exec(lead?.text || '');
  const from = m ? listOf(m[1]).map(cap) : [];
  const fromWho = m ? cap(m[2]) : '';
  const to = m ? listOf(m[3]).map(cap) : [];
  const toWho = m ? cap(m[4]) : '';

  return (
    <section className={`sec cx-proof${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`cx-pr${on ? ' is-on' : ''}`} ref={ref}>
          <div className="cx-pr-lead">
            <h3>{lead.title}</h3>
            <p>{lead.text}</p>
            {m && (
              <div className="cx-pr-line" aria-hidden="true">
                <div className="cx-pr-side">
                  <b>{fromWho}</b>
                  <span>{from.map((x) => <i key={x}>{x}</i>)}</span>
                </div>
                <span className="cx-pr-wire"><i /></span>
                <div className="cx-pr-engine"><Glyph emoji="🏭" /><b>Same engine</b></div>
                <span className="cx-pr-wire"><i /></span>
                <div className="cx-pr-side is-to">
                  <b>{toWho}</b>
                  <span>{to.map((x) => <i key={x}>{x}</i>)}</span>
                </div>
              </div>
            )}
          </div>

          <div className="cx-pr-stats">
            <p className="cx-pr-key" aria-hidden="true"><i className="is-before">Today</i><i className="is-after">With Star</i></p>
            {s.stats.map((x) => {
              const left = pctLeft(x.n);
              return (
                <div className="cx-pr-stat" key={x.n}>
                  <p className="cx-pr-n"><b>{x.n}</b><span>{x.text}</span></p>
                  {left !== null && (
                    <div className="cx-pr-dot" aria-hidden="true" style={{ '--v': left / 100 }}>
                      <span className="cx-pr-track"><i className="cx-pr-gap" /><i className="cx-pr-before" /><i className="cx-pr-after" /></span>
                      <span className="cx-pr-ax"><i>0%</i><i>100%</i></span>
                    </div>
                  )}
                </div>
              );
            })}
            {g2 && (
              <p className="cx-pr-g2"><span aria-hidden="true">★★★★★</span><span className="sr-only">Five stars,</span> {g2}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
