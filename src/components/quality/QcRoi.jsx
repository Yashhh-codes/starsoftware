import React, { useState } from 'react';
import { Head } from './parts';

// The Star team's calculator, the same arithmetic as on their page: the
// sliders on the left, the hours returned on the navy panel, and the four
// published benefits below.

const money = (v) => `$${Math.round(v).toLocaleString('en-US')}`;
const show = { n: (v) => v.toLocaleString('en-US'), m: (v) => `${v} min`, r: (v) => `$${v}`, x: (v) => `${v}%` };

function calc({ n, m, r, x }) {
  const share = x / 100;
  const manualHrs = (n * m) / 60;
  const autoHrs = (n * 1 + n * share * 10) / 60;
  const saved = manualHrs - autoHrs;
  const manualCost = manualHrs * r;
  const autoCost = autoHrs * r + n * 1.5;
  return {
    hrs: `${Math.round(saved).toLocaleString('en-US')} hrs`,
    outs: [money(Math.max(0, (manualCost - autoCost) * 12)), (saved / 160).toFixed(1), `$${((m / 60) * r).toFixed(2)}`, `${Math.round((saved / manualHrs) * 100)}%`],
  };
}

export default function QcRoi({ roi }) {
  const [v, setV] = useState(() => Object.fromEntries(roi.sliders.map((s) => [s.id, s.value])));
  const out = calc(v);
  return (
    <section className="sec qc-roi" id="roi">
      <div className="wrap">
        <Head kicker={roi.kicker} heading={roi.heading} lede={roi.lede} />
        <div className="qc-roi-grid">
          <div className="qc-roi-in">
            {roi.sliders.map((s) => {
              const pct = ((v[s.id] - s.min) / (s.max - s.min)) * 100;
              return (
                <div key={s.id} className="qc-roi-row">
                  <label htmlFor={`qc-roi-${s.id}`}>{s.label} <b>{show[s.id](v[s.id])}</b></label>
                  <input
                    id={`qc-roi-${s.id}`}
                    type="range"
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    value={v[s.id]}
                    style={{ '--p': `${pct}%` }}
                    onChange={(e) => setV((o) => ({ ...o, [s.id]: Number(e.target.value) }))}
                  />
                </div>
              );
            })}
            <p className="qc-note">{roi.assume}</p>
          </div>
          <div className="qc-roi-out" aria-live="polite">
            <p className="qc-roi-lbl">{roi.outLabel}</p>
            <p className="qc-roi-big">{out.hrs}</p>
            <dl>
              {roi.outs.map((label, i) => <div key={label}><dt>{out.outs[i]}</dt><dd>{label}</dd></div>)}
            </dl>
            <p className="qc-roi-pub">{roi.published}</p>
          </div>
        </div>
        <ul className="qc-roi-cards">
          {roi.cards.map(([tag, big, text]) => (
            <li key={tag}><span className="qc-pill">{tag}</span><h3>{big}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
