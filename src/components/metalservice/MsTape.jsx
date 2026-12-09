import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { ctaHref } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "What re-keying costs a service center": the Star team's quick estimate,
// with their sliders, defaults and sums (hours back = documents x minutes /
// 60 x the share that flows straight through; a year's labour = hours x
// hourly cost x 12; people freed = hours / 160). The heading and sliders on
// the left; on the right the estimate printed as an adding-machine tape,
// line by line, so the arithmetic is on show. Every label on the tape is
// the page's own words. The tape feeds out of its printer when it comes
// into view (the build writes it out).

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const SHOW = [(v) => fmt(v), (v) => `${v} min`, (v) => `$${v}`];

export default function MsTape({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const out = SERVER || reduce || seen;
  const [vals, setVals] = useState(() => s.inputs.map((i) => i.value));
  const [docs, mins, cost] = vals;
  const total = (docs * mins) / 60;
  const hrs = total * s.rate;
  const year = hrs * cost * 12;
  const people = hrs / 160;
  const set = (k) => (e) => setVals((v) => v.map((x, i) => (i === k ? +e.target.value : x)));
  const pct = `${Math.round(s.rate * 100)}%`;

  return (
    <section className={`sec ms-tape-sec${band ? ' is-band' : ''}`}>
      <div className="wrap ms-tape-grid">
        <div className="ms-tape-left">
          <p className="ix-kicker">{s.eyebrow}</p>
          <h2>{s.heading}</h2>
          <p className="ix-lede">{s.lede}</p>
          <div className="ms-sliders">
            {s.inputs.map((x, i) => (
              <div className="ms-slider" key={x.id}>
                <div className="ms-slider-top">
                  <label htmlFor={`ms-${x.id}`}>{x.label}</label>
                  <output htmlFor={`ms-${x.id}`}>{SHOW[i] ? SHOW[i](vals[i]) : vals[i]}</output>
                </div>
                <input
                  id={`ms-${x.id}`}
                  type="range"
                  min={x.min}
                  max={x.max}
                  step={x.step}
                  value={vals[i]}
                  onChange={set(i)}
                  style={{ '--p': `${((vals[i] - x.min) / (x.max - x.min)) * 100}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="ms-tape-right" ref={ref}>
          <div className="ms-printer" aria-hidden="true"><i /></div>
          <div className={`ms-tape-wrap${out ? ' is-out' : ''}`}>
          <div className="ms-tape" aria-live="polite">
            <ol className="ms-tape-lines">
              <li><span className="op" /><span className="lab">{s.inputs[0].label}</span><b>{fmt(docs)}</b></li>
              <li><span className="op">×</span><span className="lab">{s.inputs[1].label}</span><b>{mins} min</b></li>
              <li className="is-small"><span className="op">×</span><span className="lab">{s.assumption}</span><b>{pct}</b></li>
              <li className="is-total">
                <span className="op">=</span>
                <span className="lab">{s.outLabel}</span>
                <b><strong>{fmt(hrs)}</strong> {s.unit}</b>
              </li>
              <li><span className="op">×</span><span className="lab">{s.inputs[2].label}</span><b>${cost} × 12</b></li>
              <li className="is-sum"><span className="op">=</span><span className="lab">{s.sub[0]}</span><b>${fmt(year)}</b></li>
              <li className="is-sum"><span className="op">÷160</span><span className="lab">{s.sub[1]}</span><b>{people.toFixed(1)}</b></li>
            </ol>
          </div>
          </div>
          <div className="ms-tape-cta">
            <a className="btn btn-primary" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
            <p>{s.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
