import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, ctaHref } from './parts';

// The Star team's quick estimate, with their sliders, defaults and sums:
// hours back = documents x minutes / 60 x the share that flows straight
// through; a year's labour = hours x hourly cost x 12; people freed =
// hours / 160. A bar under the hours shows the month's handling time and
// the part of it that comes back.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const SHOW = [(v) => fmt(v), (v) => `${v} min`, (v) => `$${v}`];

export default function IxRoi({ s, band = false }) {
  const [vals, setVals] = useState(() => s.inputs.map((i) => i.value));
  const [docs, mins, cost] = vals;
  const total = (docs * mins) / 60;
  const hrs = total * s.rate;
  const year = hrs * cost * 12;
  const people = hrs / 160;
  const set = (k) => (e) => setVals((v) => v.map((x, i) => (i === k ? +e.target.value : x)));

  return (
    <section className={`sec ix-roi${band ? " is-band" : ""}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-roi-box">
          <div className="ix-roi-in">
            {s.inputs.map((x, i) => (
              <div className="ix-roi-f" key={x.id}>
                <label htmlFor={`ix-${x.id}`}>{x.label}</label>
                <div className="ix-roi-r">
                  <input
                    id={`ix-${x.id}`}
                    type="range"
                    min={x.min}
                    max={x.max}
                    step={x.step}
                    value={vals[i]}
                    onChange={set(i)}
                    style={{ '--p': `${((vals[i] - x.min) / (x.max - x.min)) * 100}%` }}
                  />
                  <output htmlFor={`ix-${x.id}`}>{SHOW[i] ? SHOW[i](vals[i]) : vals[i]}</output>
                </div>
              </div>
            ))}
            <p className="ix-roi-note">{s.assumption}</p>
          </div>
          <div className="ix-roi-out" aria-live="polite">
            <p className="ix-roi-l">{s.outLabel}</p>
            <p className="ix-roi-big"><b>{fmt(hrs)}</b> {s.unit}</p>
            <div className="ix-roi-bar" aria-hidden="true"><i style={{ width: `${s.rate * 100}%` }} /></div>
            <dl>
              <div><dt>${fmt(year)}</dt><dd>{s.sub[0]}</dd></div>
              <div><dt>{people.toFixed(1)}</dt><dd>{s.sub[1]}</dd></div>
            </dl>
            <a className="btn btn-white" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
            <p className="ix-roi-fine">{s.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
