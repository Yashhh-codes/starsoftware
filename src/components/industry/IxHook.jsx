import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { ctaHref } from './parts';

// The number the Star team leads with for this industry, counted from its
// starting figure to where it ends up, beside what it means and the way
// in. Below, the list of what the bots handle runs past on one quiet line
// (every item links to the bots); it stops on hover and with reduced motion.

function useCount(ref, { from, to }) {
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.4, once: true });
  const [v, setV] = useState(reduce ? to : from);
  useEffect(() => {
    if (reduce) { setV(to); return undefined; }
    if (!seen) return undefined;
    let frame; let t0 = null;
    const step = (ts) => {
      if (t0 === null) t0 = ts;
      const p = Math.min((ts - t0) / 1800, 1);
      setV(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    const wait = setTimeout(() => { frame = requestAnimationFrame(step); }, 300);
    return () => { clearTimeout(wait); cancelAnimationFrame(frame); };
  }, [seen, reduce, from, to]);
  return v;
}

export default function IxHook({ hook, strip }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const v = useCount(ref, hook.count);
  const shown = `${hook.count.pre}${v.toLocaleString('en-US')}${hook.count.suf}`;
  const items = strip.items.map((x) => <li key={x}><a href="#bots">{x}</a></li>);

  return (
    <section className="ix-hook">
      <div className="wrap">
        <div className="ix-hook-card" ref={ref}>
          <div className="ix-hook-num">
            <span className={`ix-hook-from${hook.fromPlain ? ' is-plain' : ''}`}>{hook.from}</span>
            <span className="ix-hook-arrow" aria-hidden="true"><Icon name="right" /></span>
            <span className="ix-hook-to" aria-hidden="true">{shown}</span>
            <span className="sr-only">{hook.to}</span>
          </div>
          <div className="ix-hook-txt">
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
