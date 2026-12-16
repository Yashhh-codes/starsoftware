import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, ctaHref } from '../industry/parts';

// "What document handling costs a contractor": the Star team's quick
// estimate, with their sliders, defaults and sums unchanged (hours back =
// documents x minutes / 60 x the share that flows straight through; a
// year's labour = hours x hourly cost x 12; people freed = hours / 160).
// The inputs on the left, each with its value set large; the results on the
// right, and under them one comparison drawn on a true scale from the same
// numbers: the manual minutes a document takes today against with Star,
// where only the share that does not flow straight through is reviewed.
// Every label is the page's own words, except the comparison's two names.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const SHOW = [(v) => [fmt(v), ''], (v) => [v, 'min'], (v) => [`$${v}`, 'an hour']];
const ENDS = [(v) => fmt(v), (v) => `${v} min`, (v) => `$${v}`];
const one = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export default function CxCost({ s, band = false }) {
  const [vals, setVals] = useState(() => s.inputs.map((i) => i.value));
  const [docs, mins, cost] = vals;
  const hrs = ((docs * mins) / 60) * s.rate;
  const year = hrs * cost * 12;
  const people = hrs / 160;
  const after = mins * (1 - s.rate);
  const pct = Math.round(s.rate * 100);
  const set = (k) => (e) => setVals((v) => v.map((x, i) => (i === k ? +e.target.value : x)));

  return (
    <section className={`sec cx-cost${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="cx-ct">
          <div className="cx-ct-in">
            {s.inputs.map((x, i) => {
              const [big, unit] = SHOW[i] ? SHOW[i](vals[i]) : [vals[i], ''];
              return (
                <div className="cx-ct-knob" key={x.id}>
                  <label htmlFor={`cx-${x.id}`}>{x.label}</label>
                  <output htmlFor={`cx-${x.id}`}><b>{big}</b><span>{unit}</span></output>
                  <input
                    id={`cx-${x.id}`}
                    type="range"
                    min={x.min}
                    max={x.max}
                    step={x.step}
                    value={vals[i]}
                    onChange={set(i)}
                    style={{ '--p': `${((vals[i] - x.min) / (x.max - x.min)) * 100}%` }}
                  />
                  <span className="cx-ct-ends" aria-hidden="true"><i>{ENDS[i](x.min)}</i><i>{ENDS[i](x.max)}</i></span>
                </div>
              );
            })}
            <p className="cx-ct-assume"><span aria-hidden="true">{pct}%</span>{s.assumption}</p>
          </div>

          <div className="cx-ct-out" aria-live="polite">
            <p className="cx-ct-lab">{s.outLabel}</p>
            <p className="cx-ct-big"><b>{fmt(hrs)}</b><span>{s.unit}</span></p>
            <div className="cx-ct-kpis">
              <p><b>${fmt(year)}</b><span>{s.sub[0]}</span></p>
              <p><b>{one(people)}</b><span>{s.sub[1]}</span></p>
            </div>
            <figure className="cx-ct-cmp" aria-hidden="true">
              <figcaption>{s.inputs[1].label}</figcaption>
              <div className="cx-ct-bar is-today"><span>Today</span><i><em /></i><b>{one(mins)} min</b></div>
              <div className="cx-ct-bar is-star"><span>With Star</span><i><em style={{ transform: `scaleX(${after / mins})` }} /></i><b>{one(after)} min</b></div>
            </figure>
            <div className="cx-ct-foot">
              <a className="btn btn-primary" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
              <p>{s.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
