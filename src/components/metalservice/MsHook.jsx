import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { ctaHref } from '../industry/parts';
import { SERVER, useFinalLoop } from '../salesorder/ssr';

// "One misread 'cwt' turns a $5,820 order into $582,000", drawn as the order
// line itself: the price as ordered (per cwt), then the same price read as
// per pound, whose total runs from $5,820 up to $582,000 (100x) until the
// bots' unit check holds the line before it reaches the ERP. Every figure is
// the page's own ($48.50 per cwt, $5,820, $582,000, 100x); the item is the
// free-text line quoted in the pains section. Under the card, the checks the
// bots make every day run past on one quiet line, as on the other pages.

const ITEM = '3/8 A36 burned to print';
const PRICE = '$48.50';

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

export default function MsHook({ hook, strip }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  // 0 the line as ordered, 1 the unit read as per pound, 2 the total runs
  // up 100x, 3 the unit check holds it
  const [n] = useFinalLoop(ref, 3, { gaps: [900, 2100], hold: 4600, threshold: 0.4 });
  const v = useTotal(n, hook.count);
  const misread = `${hook.count.pre}${v.toLocaleString('en-US')}${hook.count.suf}`;
  const items = strip.items.map((x) => <li key={x}><a href="#bots">{x}</a></li>);

  return (
    <section className="ix-hook ms-hook">
      <div className="wrap">
        <div className="ix-hook-card ms-hook-card" ref={ref}>
          <div className="ms-hook-txt">
            <h2>{hook.heading}</h2>
            <p>{hook.text}</p>
            <a className="btn btn-primary" href={ctaHref(hook.cta)}>{hook.cta}<Icon name="arr" /></a>
          </div>

          <div className={`ms-po at-${n}`}>
            <div className="ms-po-head">
              <span className="ms-po-ic" aria-hidden="true"><Icon name="doc" /></span>
              <span className="ms-po-title">Customer PO</span>
              <span className="ms-po-item">{ITEM}</span>
            </div>
            <div className="ms-po-grid">
              <div className="ms-po-cols" aria-hidden="true"><span /><span>Unit price</span><span className="ms-po-cols-total">Line total</span></div>
              <div className="ms-po-row is-ok">
                <span className="ms-po-lab">As ordered</span>
                <span className="ms-po-price">{PRICE}<i>/ cwt</i></span>
                <span className="ms-po-total">{hook.from}</span>
              </div>
              <div className="ms-po-row is-bad">
                <span className="ms-po-lab">Read as per pound</span>
                <span className="ms-po-price">{PRICE}<i><b className="ms-po-u">{n >= 1 ? '/ lb' : '/ cwt'}</b></i></span>
                <b className="ms-po-x">100×</b>
                <span className="ms-po-total">
                  {/* the final total, invisible, holds the width; the count
                      grows inside it from the left, so nothing moves */}
                  <span className="ms-po-ghost" aria-hidden="true">{hook.to}</span>
                  <span className="ms-po-live" aria-hidden="true">{misread}</span>
                  <span className="sr-only">{hook.to}</span>
                </span>
              </div>
            </div>
            <div className="ms-po-check">
              <span className="ms-po-check-ic" aria-hidden="true"><Icon name="shield" /></span>
              <span className="ms-po-check-txt"><b>Unit check</b> Price list is per cwt</span>
              <span className="ms-po-held"><Icon name="check" />Held before ERP</span>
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
