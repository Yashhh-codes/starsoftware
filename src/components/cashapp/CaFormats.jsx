import React, { useEffect, useRef, useState } from 'react';
import { Head } from './parts';
import { useFinalLoop } from '../salesorder/ssr';

// Remittance formats: every format on show, four on each side, each wired
// into one remittance record in the middle: the wires curve from each card
// into an intake port on the record's side, so everything flows in. A pulse
// runs down each format's wire in turn and the record names the source it
// just read; its fields stay the same whatever the format, which is the
// section's point ("no templates").
// The field names are the ones step 2 of "How it works" lists; their values
// are an illustrative example reusing the page's own figures.
const p = (d) => <path d={d} />;
const GLYPH = [
  p('M3.5 6.5h17v11h-17z M3.5 6.5l8.5 6.5 8.5-6.5'),
  p('M6 3.5h8.5L18 7v13.5H6z M14.5 3.5V7H18 M8.5 13.5h7M8.5 16.5h5'),
  p('M3.5 5h17v14h-17z M3.5 9.5h17M3.5 14h17M9.5 5v14M15 5v14'),
  p('M8 7l-4.5 5L8 17M16 7l4.5 5-4.5 5M13.5 5.5l-3 13'),
  p('M3.5 9.5 12 4.5l8.5 5M5 9.5v8M9.7 9.5v8M14.3 9.5v8M19 9.5v8M3.5 20h17'),
  p('M2.5 7h19v10h-19z M5.5 10.5h6M5.5 13.5h4M15 13.5h3.5'),
  p('M5 4.5h14v15H5z M8 8.5h8M8 11.5h8M8 14.5h5'),
  p('M3.5 5h17v14h-17z M3.5 8.5h17 M12 11v5M9.5 13.5 12 16l2.5-2.5'),
];
const FIELDS = [
  ['Payer', 'Coastline Fab'],
  ['Payment amount', '$48,210.00'],
  ['Trace number', '021000021 · 8841'],
  ['Invoice references', '6 invoices'],
  ['Discounts taken', '$0.00'],
  ['Deduction notes', 'None'],
];

const GAP = 72;

// One side's wires: from the middle of each card's inner edge to the
// record's port at the column's mid-height. Measured, so they meet exactly.
function Wires({ col, side, on, offset }) {
  const [geo, setGeo] = useState(null);
  useEffect(() => {
    const el = col.current;
    if (!el) return undefined;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const ys = [...el.querySelectorAll('.ca-fx-card')].map((c) => {
        const r = c.getBoundingClientRect();
        return r.top - box.top + r.height / 2;
      });
      setGeo({ h: box.height, ys });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [col]);
  if (!geo) return null;
  const mid = geo.h / 2;
  const [x0, x1] = side === 'left' ? [0, GAP - 6] : [GAP, 6];
  return (
    <svg className={`ca-fx-wires is-${side}`} width={GAP} height={geo.h} style={{ width: GAP, height: geo.h }} viewBox={`0 0 ${GAP} ${geo.h}`} aria-hidden="true">
      {geo.ys.map((y, i) => (
        <path
          key={i}
          className={i + offset === on ? 'is-on' : undefined}
          d={`M${x0} ${y} C${(x0 + x1) / 2} ${y} ${(x0 + x1) / 2} ${mid} ${x1} ${mid}`}
        />
      ))}
    </svg>
  );
}

export default function CaFormats({ formats }) {
  const left = useRef(null);
  const right = useRef(null);
  const ref = useRef(null);
  const count = formats.items.length;
  const [n] = useFinalLoop(ref, count, { gap: 1500, hold: 1500 });
  const on = Math.max(0, Math.min(count, n) - 1);
  const half = Math.ceil(count / 2);
  const card = ([title, text], i) => (
    <li key={title} className={`ca-fx-card${i === on ? ' is-on' : ''}`}>
      <span className="ca-fx-glyph" aria-hidden="true">
        <svg viewBox="0 0 24 24">{GLYPH[i] || GLYPH[1]}</svg>
      </span>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </li>
  );
  return (
    <section className="sec ca-formats" id="formats">
      <div className="wrap">
        <Head kicker={formats.kicker} heading={formats.heading} lede={formats.lede} className="is-center" />
        <div className="ca-fx" ref={ref}>
          <div className="ca-fx-col is-left" ref={left}>
            <ul className="ca-fx-side">{formats.items.slice(0, half).map((it, i) => card(it, i))}</ul>
            <Wires col={left} side="left" on={on} offset={0} />
          </div>
          <figure className="ca-fx-rec">
            <span className="ca-fx-port is-left" aria-hidden="true" />
            <span className="ca-fx-port is-right" aria-hidden="true" />
            <figcaption className="sr-only">Illustration: whichever format a remittance arrives in, Star reads it into the same remittance record.</figcaption>
            <div className="ca-fx-rec-head" aria-hidden="true">
              <b>Remittance record</b>
              <span className="ca-chip is-info" key={on}>{formats.items[on][0]}</span>
            </div>
            <dl aria-hidden="true">
              {FIELDS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="ca-fx-rec-foot" aria-hidden="true">
              <span className="ca-chip is-ok">Ready to match</span>
            </div>
          </figure>
          <div className="ca-fx-col is-right" ref={right}>
            <ul className="ca-fx-side">{formats.items.slice(half).map((it, i) => card(it, i + half))}</ul>
            <Wires col={right} side="right" on={on} offset={half} />
          </div>
        </div>
      </div>
    </section>
  );
}
