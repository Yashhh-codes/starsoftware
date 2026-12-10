import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { ctaHref } from '../industry/parts';
import { SERVER, useFinalLoop } from '../salesorder/ssr';

// "Net tons billed at a gross-ton price: +$14,059 on one scrap invoice",
// drawn from the band's own numbers. On the left, a ruler in pounds with the
// two tons on it at true scale: a net ton (2,000 lb) and a gross ton
// (2,240 lb), and the 240 lb between them, the 12% gap. On the right, the
// scrap invoice's total on a dark readout: it starts at the gross-ton figure
// ($117,148), runs up to what was billed in net tons ($131,207, +$14,059)
// and the bots' ton check holds it before it is paid. Under the card, the
// checks the bots make every day run past on one quiet line.

const NET = 2000;
const GROSS = 2240;
const TICKS = [0, 500, 1000, 1500, 2000];
const pct = (lb) => `${(lb / GROSS) * 100}%`;
const money = (n) => `$${n.toLocaleString('en-US')}`;

function useTotal(n, { from, to }) {
  const [v, setV] = useState(SERVER ? to : from);
  useEffect(() => {
    if (SERVER) return undefined;
    if (n < 2) { setV(from); return undefined; }
    if (n > 2) { setV(to); return undefined; }
    let frame; let t0 = null;
    const step = (ts) => {
      if (t0 === null) t0 = ts;
      const p = Math.min((ts - t0) / 1500, 1);
      setV(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [n, from, to]);
  return v;
}

export default function SxHook({ hook, strip }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  // the two tons are drawn on the ruler once, when the card comes into view;
  // then, in a loop: 0 the invoice at the gross-ton figure, 1 the 240 lb gap
  // marked, 2 the total runs up to the net-ton bill, 3 the ton check holds it
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const [n] = useFinalLoop(ref, 3, { gaps: [1300, 2000], hold: 4800, threshold: 0.4 });
  const { from, to } = hook.count;
  const v = useTotal(n, hook.count);
  const items = strip.items.map((x) => <li key={x}><a href="#bots">{x}</a></li>);

  return (
    <section className="ix-hook sx-hook">
      <div className="wrap">
        <div className={`ix-hook-card sx-hook-card at-${n}${on ? ' is-on' : ''}`} ref={ref}>
          <div className="sx-hook-top">
            <h2>{hook.heading}</h2>
            <div className="sx-hook-side">
              <p>{hook.text}</p>
              <a className="btn btn-primary" href={ctaHref(hook.cta)}>{hook.cta}<Icon name="arr" /></a>
            </div>
          </div>

          <div className="sx-tons">
            {/* the ruler: both tons at true scale in pounds, the 240 lb
                between them marked over the last stretch of the gross ton */}
            <figure className="sx-rule" aria-label="A net ton is 2,000 lb and a gross ton is 2,240 lb: 240 lb, or 12%, apart.">
              <div className="sx-rule-grid" aria-hidden="true">
                <span className="sx-rule-name is-net">Net ton</span>
                <span className="sx-track is-net"><span className="sx-bar" style={{ width: pct(NET) }}><b>2,000 lb</b></span></span>
                <span className="sx-rule-name is-gross">Gross ton</span>
                <span className="sx-track is-gross">
                  <span className="sx-bar" style={{ width: '100%' }}><b>2,240 lb</b></span>
                  <i className="sx-bar-gap" style={{ left: pct(NET) }} />
                </span>
                <span className="sx-rule-unit">lb</span>
                <span className="sx-rule-axis">
                  {TICKS.map((t) => (
                    <span key={t} className={t === 500 || t === 1500 ? 'is-minor' : undefined} style={{ left: pct(t) }}>{t.toLocaleString('en-US')}</span>
                  ))}
                </span>
                <span className="sx-rule-over" style={{ '--x': pct(NET) }}>
                  <span className="sx-rule-cut" />
                  <span className="sx-rule-brace" />
                  <span className="sx-rule-gap"><b>+240 lb</b>· 12% gap</span>
                </span>
              </div>
            </figure>

            {/* the scrap invoice's total, on a readout */}
            <div className="sx-read">
              <div className="sx-read-head">
                <span className="sx-read-ic" aria-hidden="true"><Icon name="doc" /></span>
                <span className="sx-read-title">Scrap invoice</span>
                <span className="sx-read-tag">billed in net tons</span>
              </div>
              {/* the two totals side by side: what it should be, and what
                  was billed */}
              <div className="sx-read-body">
              <p className="sx-read-row">
                <span>At the gross-ton price</span>
                <b>{hook.from}</b>
              </p>
              <div className="sx-read-total">
                <span className="sx-read-lab">As billed</span>
                <span className="sx-read-num">
                  {/* the final total, invisible, holds the width; the count
                      runs inside it, so nothing moves */}
                  <span className="sx-read-ghost" aria-hidden="true">{hook.to}</span>
                  <span className="sx-read-live" aria-hidden="true">{money(v)}</span>
                  <span className="sr-only">{hook.to}</span>
                </span>
                <b className="sx-read-up">+{money(to - from)}</b>
              </div>
              </div>
              <div className="sx-read-check">
                <span className="sx-read-dot" aria-hidden="true" />
                <span className="sx-read-check-txt"><b>Ton check</b> <span>Contract is per gross ton</span></span>
                <span className="sx-read-held"><Icon name="check" />Held before you pay</span>
              </div>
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
