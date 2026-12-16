import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "The paperwork that keeps the job moving." The lede ends "so nothing
// holds up a payment", so the six documents are drawn around the payment
// they hold up: a progress payment in the middle, held, with three documents
// wired into it from each side. The documents clear in turn: each is ticked,
// its wire lights into the payment and a segment of the payment's bar fills;
// when all six are clear the payment is released. Every word is on the page
// from the start; only ticks, wires, segments and the status change, so
// nothing moves. The build writes the payment released. On a phone the
// documents are compact rows and each one's words open under its title
// (one at a time; all stay in the HTML).

function Doc({ x, i, on, open, onToggle }) {
  return (
    <li className={`cx-rl-doc${on ? ' is-on' : ''}${open ? ' is-open' : ''}`}>
      <div className="cx-rl-dh">
        <span className="cx-rl-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
        <h3>{x.title}</h3>
        <span className="cx-rl-ck" aria-hidden="true"><Icon name="check" /></span>
        <button type="button" className="cx-rl-more" aria-expanded={open} aria-controls={`cx-rl-p-${i}`} aria-label={x.title} onClick={onToggle}>
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      <p id={`cx-rl-p-${i}`}>{x.text}</p>
      <ul className="cx-rl-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      <span className={`cx-rl-wire${i < 3 ? ' is-l' : ' is-r'}`} aria-hidden="true"><i /><b /></span>
    </li>
  );
}

export default function CxRelease({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  // 0 all held, 1..count documents cleared in turn, count + 1 payment released
  const [n] = useFinalLoop(ref, count + 1, { gap: 1100, hold: 5200, threshold: 0.25 });
  const cleared = Math.min(n, count);
  const released = n > count;
  const half = Math.ceil(count / 2);
  const [open, setOpen] = useState(0);
  const doc = (x, i) => <Doc key={x.title} x={x} i={i} on={cleared > i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />;

  return (
    <section className={`sec cx-rel${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`cx-rl${released ? ' is-released' : ''}`} ref={ref}>
          <ul className="cx-rl-docs is-l">
            {s.items.slice(0, half).map((x, i) => doc(x, i))}
          </ul>

          <div className="cx-rl-pay" aria-hidden="true">
            <span className="cx-rl-pay-ic"><Glyph emoji="$" /></span>
            <b className="cx-rl-pay-t">Progress payment</b>
            <span className="cx-rl-state">
              <em className="is-held"><Icon name="clock" />Payment held</em>
              <em className="is-paid"><Icon name="check" />Payment released</em>
            </span>
            <span className="cx-rl-meter">
              <span className="cx-rl-seg">
                {s.items.map((x, i) => <i key={x.title} className={cleared > i ? 'is-on' : undefined} />)}
              </span>
              <small><b>{cleared}</b> of {count} documents cleared</small>
            </span>
          </div>

          <ul className="cx-rl-docs is-r">
            {s.items.slice(half).map((x, k) => doc(x, half + k))}
          </ul>
        </div>
      </div>
    </section>
  );
}
