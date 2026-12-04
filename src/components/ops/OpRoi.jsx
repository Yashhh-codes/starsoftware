import React, { useState } from 'react';
import { Head } from './parts';

// The savings estimate: the Star team's seven sliders and their formula
// (receiving x 90%, orders and shipping paperwork x 75%, 160 hours a
// person-month). The answer sits on a dark panel, with one bar split into
// receiving hours and order + shipping hours so the mix is visible.

const fmt = (x) => Math.round(x).toLocaleString('en-US');

export default function OpRoi({ roi }) {
  const [v, setV] = useState(() => Object.fromEntries(roi.inputs.map((x) => [x.id, x.value])));
  const rec = (v.r1 * v.r2) / 60 * 0.9;
  const ord = (v.r3 * v.r4) / 60 * 0.75 + (v.r5 * v.r6) / 60 * 0.75;
  const h = rec + ord;
  const share = h ? rec / h : 0;

  return (
    <section className="sec op-roi" id="roi">
      <div className="wrap">
        <Head kicker={roi.kicker} heading={roi.heading} lede={roi.lede} />
        <div className="op-roi-grid">
          <div className="op-roi-in">
            {roi.inputs.map((x, i) => {
              const pct = ((v[x.id] - x.min) / (x.max - x.min)) * 100;
              return (
                <div key={x.id} className={`op-range${i > 0 && roi.inputs[i - 1].group !== x.group ? ' is-group' : ''}`}>
                  <label htmlFor={`op-${x.id}`}>{x.label} <output htmlFor={`op-${x.id}`}>{x.money ? '$' : ''}{fmt(v[x.id])}</output></label>
                  <input
                    id={`op-${x.id}`}
                    type="range"
                    min={x.min}
                    max={x.max}
                    step={x.step}
                    value={v[x.id]}
                    style={{ '--p': `${pct}%` }}
                    onChange={(e) => setV((s) => ({ ...s, [x.id]: +e.target.value }))}
                  />
                </div>
              );
            })}
          </div>
          <div className="op-roi-out" aria-live="polite">
            <p className="op-roi-t">{roi.outTitle}</p>
            <p className="op-roi-big">{fmt(h)}</p>
            <div className="op-roi-split" aria-hidden="true">
              <i style={{ flexGrow: share }} /><i style={{ flexGrow: 1 - share }} />
            </div>
            <dl className="op-roi-kv">
              <div className="k-rec"><dt>{roi.out.rec}</dt><dd>{fmt(rec)}</dd></div>
              <div className="k-ord"><dt>{roi.out.ord}</dt><dd>{fmt(ord)}</dd></div>
              <div><dt>{roi.out.fte}</dt><dd>{(h / 160).toFixed(1)}</dd></div>
              <div><dt>{roi.out.year}</dt><dd>${fmt(h * v.r7 * 12)}</dd></div>
            </dl>
            <p className="op-roi-note">{roi.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
