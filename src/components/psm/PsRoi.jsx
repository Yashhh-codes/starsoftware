import React, { useState } from 'react';
import { Head } from './parts';

// "Illustrative ROI model": the Star team's worked example beside their
// calculator. The example reads as a short sum (volume × minutes saved ÷ 60
// × rate) arriving at their three figures; the calculator's sliders move
// one large answer and a bar of the hours freed.

const fmt = (n) => new Intl.NumberFormat('en-US').format(n);

function Slider({ id, label, value, out, min, max, step, onChange }) {
  return (
    <div className="ps-slider">
      <label htmlFor={id}>{label} <strong>{out}</strong></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--p': `${((value - min) / (max - min)) * 100}%` }} />
    </div>
  );
}

export default function PsRoi({ roi }) {
  const { example: ex, calc } = roi;
  const [volume, setVolume] = useState(2000);
  const [mins, setMins] = useState(5);
  const [rate, setRate] = useState(35);
  const annual = Math.round(volume * mins / 60 * rate * 12);
  const hours = Math.round(volume * mins / 60);

  return (
    <section className="sec ps-roi" id="roi">
      <div className="wrap">
        <Head kicker={roi.kicker} heading={roi.heading} />
        <div className="ps-roi-grid">
          <div className="ps-roi-ex">
            <h3>{ex.title}</h3>
            <p>{ex.text}</p>
            <ol className="ps-roi-sum">
              {ex.stats.map(([v, l], i) => (
                <li key={v} style={{ '--d': `${i * 0.15}s` }}><strong>{v}</strong><span>{l}</span></li>
              ))}
            </ol>
            <p className="ps-roi-note">{ex.note}</p>
          </div>

          <div className="ps-roi-calc">
            <h3>{calc.title}</h3>
            <Slider id="ps-roi-volume" label={calc.volume} value={volume} out={fmt(volume)} min={200} max={10000} step={100} onChange={setVolume} />
            <Slider id="ps-roi-minutes" label={calc.minutes} value={mins} out={mins} min={1} max={15} step={1} onChange={setMins} />
            <Slider id="ps-roi-rate" label={calc.rate} value={rate} out={`$${rate}`} min={15} max={100} step={5} onChange={setRate} />
            <div className="ps-roi-result" aria-live="polite">
              <span>{calc.result}</span>
              <strong>${fmt(annual)}</strong>
              <i aria-hidden="true"><em style={{ width: `${Math.min(100, (hours / 2500) * 100)}%` }} /></i>
            </div>
            <p className="ps-roi-note">{calc.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
