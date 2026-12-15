import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { ctaHref } from '../industry/parts';
import { SERVER } from '../salesorder/ssr';

// "COA reliance (21 CFR 211.84) was cited in 48 FDA warning letters in
// FY2025", drawn from the band's own numbers: a docket for the year with
// one letter per warning letter, 48 in all, filed one after another as the
// count runs from 0 to 48. Beside it, the claim, what the bots do about it
// and the way in. Under the card, what the bots check and decide every day
// runs past on one quiet line (every item links to the bots).

const CITE = /\(([^)]*CFR[^)]*)\)/; // the regulation named in the heading

export default function PxHook({ hook, strip }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.35, once: true });
  const total = hook.count.to;
  const [v, setV] = useState(SERVER ? total : hook.count.from);

  // the letters are filed one by one, the count keeping step; the build
  // writes the finished docket
  useEffect(() => {
    if (SERVER) return undefined;
    if (reduce) { setV(total); return undefined; }
    if (!seen) return undefined;
    let frame; let t0 = null;
    const run = (ts) => {
      if (t0 === null) t0 = ts;
      const p = Math.min((ts - t0) / 2200, 1);
      setV(Math.round(hook.count.from + (total - hook.count.from) * (1 - (1 - p) ** 2)));
      if (p < 1) frame = requestAnimationFrame(run);
    };
    const wait = setTimeout(() => { frame = requestAnimationFrame(run); }, 250);
    return () => { clearTimeout(wait); cancelAnimationFrame(frame); };
  }, [seen, reduce, total, hook.count.from]);

  const cite = (hook.heading.match(CITE) || [])[1];
  const items = strip.items.map((x) => <li key={x}><a href="#bots">{x}</a></li>);

  return (
    <section className="ix-hook px-hook">
      <div className="wrap">
        <div className="ix-hook-card px-hook-card" ref={ref}>
          <figure className="px-docket" aria-hidden="true">
            <div className="px-docket-h">
              <p className="px-docket-n"><b>{hook.count.pre}{v}</b><span>{hook.count.suf.trim()}</span></p>
              <div className="px-docket-tags">
                <span className="px-docket-yr">{hook.from}</span>
                {cite && <span className="px-docket-cite">{cite}</span>}
              </div>
            </div>
            <div className="px-letters">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={`px-ltr${i < v ? ' is-in' : ''}`}><i /></span>
              ))}
            </div>
          </figure>
          <div className="px-hook-txt">
            <h2>{hook.heading}</h2>
            <p>{hook.text}</p>
            <a className="btn btn-primary" href={ctaHref(hook.cta)}>{hook.cta}<Icon name="arr" /></a>
          </div>
        </div>

        <div className="ix-strip">
          <p>{strip.label}</p>
          <div className={`ix-strip-mq${reduce ? ' is-still' : ''}`}>
            <ul>{items}</ul>
            {!reduce && <ul aria-hidden="true" className="ix-strip-dup">{strip.items.map((x) => <li key={x}><a href="#bots" tabIndex={-1}>{x}</a></li>)}</ul>}
          </div>
        </div>
      </div>
    </section>
  );
}
