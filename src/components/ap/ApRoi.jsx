import React, { useState } from 'react';
import { Head } from './parts';

// The ROI estimate: sliders on the left, the result on a dark card.
// Same formula as the Star team's page: labour saving = invoices x minutes
// x 85% x hourly cost; missed discounts counted at 70% capture.
const money = (x) => `$${Math.round(x).toLocaleString('en-US')}`;
const SHOW = {
  inv: (v) => v.toLocaleString('en-US'),
  min: (v) => v,
  rate: (v) => `$${v}`,
  disc: (v) => money(v),
};

export default function ApRoi({ roi }) {
  const [v, setV] = useState(() => Object.fromEntries(roi.inputs.map(([k, , , , , start]) => [k, start])));
  const saved = (v.inv * v.min) / 60 * 0.85;
  const out = [
    [`${Math.round(saved).toLocaleString('en-US')} h`, roi.outputs.hours],
    [money(saved * v.rate * 12 + v.disc * 0.7 * 12), roi.outputs.year, true],
    [`$${((v.min / 60) * v.rate).toFixed(2)}`, roi.outputs.cost],
    [`${(saved / 160).toFixed(1)} FTE`, roi.outputs.fte],
  ];

  return (
    <section className="sec ax-roi" id="roi">
      <div className="wrap">
        <Head kicker={roi.kicker} heading={roi.heading} lede={roi.lede} />
        <div className="ax-roi-box">
          <div className="ax-roi-in">
            {roi.inputs.map(([k, label, min, max, step]) => (
              <div className="ax-range" key={k}>
                <label htmlFor={`ax-r-${k}`}>{label}<output htmlFor={`ax-r-${k}`}>{SHOW[k](v[k])}</output></label>
                <input
                  id={`ax-r-${k}`}
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={v[k]}
                  style={{ '--p': `${((v[k] - min) / (max - min)) * 100}%` }}
                  onChange={(e) => setV((s) => ({ ...s, [k]: +e.target.value }))}
                />
              </div>
            ))}
          </div>
          <div className="ax-roi-out" aria-live="polite">
            {out.map(([value, label, hot]) => (
              <div key={label} className={hot ? 'is-hot' : undefined}><b>{value}</b><span>{label}</span></div>
            ))}
            <p>{roi.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
