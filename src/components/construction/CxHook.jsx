import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { ctaHref } from '../industry/parts';
import { SERVER } from '../salesorder/ssr';

// "About 800 RFIs on a typical project at $1,080 each: $864,000", drawn
// from the band's own numbers: a tape measure run out one RFI at a time,
// a tick every 10 and a mark every 100 up to 800, while the cost runs up
// $1,080 a tick to $864,000. Under it, the claim, what the bots do about
// it and the way in. Under the card, what the bots handle from bid day to
// closeout runs past on one quiet line (every item links to the bots).

const MARKS = 8; // a mark every 100 RFIs

export default function CxHook({ hook, strip }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.35, once: true });
  const each = hook.count.from; // $1,080 per RFI
  const total = Math.round(hook.count.to / each); // 800 RFIs
  const [n, setN] = useState(SERVER ? total : 0);

  // the tape runs out and the cost keeps step; the build writes the
  // finished tape
  useEffect(() => {
    if (SERVER) return undefined;
    if (reduce) { setN(total); return undefined; }
    if (!seen) return undefined;
    let frame; let t0 = null;
    const run = (ts) => {
      if (t0 === null) t0 = ts;
      const p = Math.min((ts - t0) / 2600, 1);
      setN(Math.round(total * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(run);
    };
    const wait = setTimeout(() => { frame = requestAnimationFrame(run); }, 250);
    return () => { clearTimeout(wait); cancelAnimationFrame(frame); };
  }, [seen, reduce, total]);

  const step = total / MARKS;
  const items = strip.items.map((x) => <li key={x}><a href="#bots">{x}</a></li>);

  return (
    <section className="ix-hook cx-hook">
      <div className="wrap">
        <div className="ix-hook-card cx-hook-card" ref={ref}>
          <figure className="cx-tape" aria-hidden="true">
            <div className="cx-tape-h">
              <p className="cx-tape-sum">{hook.count.pre}{(n * each).toLocaleString('en-US')}</p>
              <p className="cx-tape-rate">
                <b>{n.toLocaleString('en-US')}</b><span>RFIs</span>
                <i>×</i>
                <em>{hook.from}</em>
              </p>
            </div>
            <div className="cx-tape-run">
              <div className="cx-case"><i /></div>
              <div className="cx-slot">
                <div className="cx-blade" style={{ transform: `translateX(${(n / total - 1) * 100}%)` }}>
                  {Array.from({ length: MARKS }, (_, k) => (
                    <span key={k} className="cx-mark" style={{ left: `${((k + 1) / MARKS) * 100}%` }}>{(k + 1) * step}</span>
                  ))}
                  <i className="cx-tip" />
                </div>
              </div>
            </div>
          </figure>
          <div className="cx-hook-txt">
            <h2>{hook.heading}</h2>
            <div>
              <p>{hook.text}</p>
              <a className="btn btn-primary" href={ctaHref(hook.cta)}>{hook.cta}<Icon name="arr" /></a>
            </div>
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
