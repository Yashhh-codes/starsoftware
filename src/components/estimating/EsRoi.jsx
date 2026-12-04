import React, { useState } from 'react';
import { Head } from './parts';

// "What would faster quoting be worth to your team?": the Star team's
// calculator, with their model unchanged (85% of the manual effort removed
// per quote; 1 FTE = 1,880 hours; extra orders = RFQs a year × the lift).
// Sliders on the left; the answer on the right, led by the hours returned.

const f = (n) => Math.round(n).toLocaleString('en-US');

export default function EsRoi({ roi }) {
  const [v, setV] = useState(() => Object.fromEntries(roi.fields.map((x) => [x.id, x.value])));
  const set = (id) => (e) => setV((o) => ({ ...o, [id]: Number(e.target.value) }));

  const hrs = (v.q * 12 * v.m * 0.85) / 60;
  const lab = hrs * v.c;
  const fte = hrs / 1880;
  const ord = (v.q * 12 * v.u) / 100;
  const rev = ord * v.v;
  const shown = { q: f(v.q), v: f(v.v) };

  return (
    <section className="sec es-roi" id="roi">
      <div className="wrap">
        <Head kicker={roi.kicker} heading={roi.heading} lede={roi.lede} />
        <div className="es-roi-grid">
          <div className="es-roi-in">
            {roi.fields.map((x) => {
              const pct = ((v[x.id] - x.min) / (x.max - x.min)) * 100;
              return (
                <div className="es-field" key={x.id}>
                  <label htmlFor={`es-roi-${x.id}`}>
                    <span>{x.label}</span>
                    <output htmlFor={`es-roi-${x.id}`}>{shown[x.id] ?? v[x.id]}</output>
                  </label>
                  <input
                    type="range"
                    id={`es-roi-${x.id}`}
                    min={x.min}
                    max={x.max}
                    step={x.step}
                    value={v[x.id]}
                    onChange={set(x.id)}
                    style={{ '--p': `${pct}%` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="es-roi-out" aria-live="polite">
            <p className="es-roi-h">{roi.out.hours}</p>
            <p className="es-roi-big">{f(hrs)}</p>
            <dl>
              <div><dt>{roi.out.labour}</dt><dd>${f(lab)}</dd></div>
              <div><dt>{roi.out.fte}</dt><dd>{fte.toFixed(1)}</dd></div>
              <div><dt>{roi.out.orders}</dt><dd>{f(ord)}</dd></div>
              <div><dt>{roi.out.revenue}</dt><dd>${f(rev)}</dd></div>
              <div><dt>{roi.out.response[0]}</dt><dd>{roi.out.response[1]}</dd></div>
            </dl>
            <small>{roi.note}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
