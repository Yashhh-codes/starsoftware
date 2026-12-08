import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, ctaHref } from '../industry/parts';

// The Star team's quick estimate, with their sliders, defaults and sums
// unchanged: hours back = documents x minutes / 60 x the share that flows
// straight through; a year's labour = hours x hourly cost x 12; people
// freed = hours / 160. The sum is written out live under the sliders (the
// figures only), and the result panel draws it: the month's handling hours
// split into the part that comes back and the part your team still
// reviews, and the people freed as figures filling in.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const SHOW = [(v) => fmt(v), (v) => `${v} min`, (v) => `$${v}`];
const MAX_PEOPLE = 10;

function People({ n }) {
  const count = Math.min(Math.max(Math.ceil(n), 1), MAX_PEOPLE);
  return (
    <span className="mf-people" aria-hidden="true">
      {Array.from({ length: count }, (_, k) => {
        const f = Math.max(0, Math.min(1, n - k));
        return (
          <i key={k}>
            <Icon name="user" />
            <span style={{ width: `${f * 100}%` }}><Icon name="user" /></span>
          </i>
        );
      })}
    </span>
  );
}

export default function MfRoi({ s, band = false }) {
  const [vals, setVals] = useState(() => s.inputs.map((i) => i.value));
  const [docs, mins, cost] = vals;
  const total = (docs * mins) / 60;
  const hrs = total * s.rate;
  const year = hrs * cost * 12;
  const people = hrs / 160;
  const set = (k) => (e) => setVals((v) => v.map((x, i) => (i === k ? +e.target.value : x)));

  return (
    <section className={`sec mf-roi${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="mf-calc">
          <div className="mf-calc-in">
            {s.inputs.map((x, i) => (
              <div className="mf-slider" key={x.id}>
                <div className="mf-slider-top">
                  <label htmlFor={`mf-${x.id}`}>{x.label}</label>
                  <output htmlFor={`mf-${x.id}`}>{SHOW[i] ? SHOW[i](vals[i]) : vals[i]}</output>
                </div>
                <input
                  id={`mf-${x.id}`}
                  type="range"
                  min={x.min}
                  max={x.max}
                  step={x.step}
                  value={vals[i]}
                  onChange={set(i)}
                  style={{ '--p': `${((vals[i] - x.min) / (x.max - x.min)) * 100}%` }}
                />
                <p className="mf-slider-ends" aria-hidden="true">
                  <span>{SHOW[i] ? SHOW[i](x.min) : x.min}</span>
                  <span>{SHOW[i] ? SHOW[i](x.max) : x.max}</span>
                </p>
              </div>
            ))}
            <p className="mf-calc-sum" aria-hidden="true">
              <b>{fmt(docs)}</b><span>×</span><b>{mins} min</b><span>÷ 60 =</span><b>{fmt(total)} {s.unit}</b>
              <span>× {Math.round(s.rate * 100)}% =</span><b className="is-out">{fmt(hrs)} {s.unit}</b>
            </p>
            <p className="mf-calc-note">{s.assumption}</p>
          </div>

          <div className="mf-calc-out" aria-live="polite">
            <p className="mf-calc-l">{s.outLabel}</p>
            <p className="mf-calc-big"><b>{fmt(hrs)}</b> {s.unit}</p>
            <div className="mf-calc-bar" aria-hidden="true">
              <i style={{ width: `${s.rate * 100}%` }}><span>{fmt(hrs)} {s.unit}</span></i>
              <span>{fmt(total - hrs)} {s.unit}</span>
            </div>
            <dl>
              <div><dt>${fmt(year)}</dt><dd>{s.sub[0]}</dd></div>
              <div><dt>{people.toFixed(1)}</dt><dd>{s.sub[1]}</dd><People n={people} /></div>
            </dl>
            <a className="btn btn-white" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
            <p className="mf-calc-fine">{s.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
