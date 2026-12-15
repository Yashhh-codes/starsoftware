import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, ctaHref } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "What manual COA review costs": the Star team's quick estimate, with
// their sliders, defaults and sums unchanged (hours back = documents x
// minutes / 60 x the share that flows straight through; a year's labour =
// hours x hourly cost x 12; people freed = hours / 160). The sliders on
// the left; on the right the hours back and the year's labour, the
// straight-through share as a ring (from the assumption line), and the
// people freed drawn on a true scale: a hundred small figures, one per
// full-time person, filled to the exact number (the last one in part).
// The highest settings free 75 people, so a hundred always holds it.
// Every label is the page's own words.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const SHOW = [(v) => fmt(v), (v) => `${v} min`, (v) => `$${v}`];
const PEOPLE = 100;

export default function PxCost({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const [vals, setVals] = useState(() => s.inputs.map((i) => i.value));
  const [docs, mins, cost] = vals;
  const hrs = ((docs * mins) / 60) * s.rate;
  const year = hrs * cost * 12;
  const people = hrs / 160;
  const set = (k) => (e) => setVals((v) => v.map((x, i) => (i === k ? +e.target.value : x)));
  const pct = Math.round(s.rate * 100);
  const fill = (i) => Math.max(0, Math.min(1, people - i)); // how much of figure i is filled

  return (
    <section className={`sec px-cost${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`px-cost-card${on ? ' is-on' : ''}`} ref={ref}>
          <div className="px-cost-in">
            {s.inputs.map((x, i) => (
              <div className="px-cost-knob" key={x.id}>
                <div className="px-cost-knob-h">
                  <label htmlFor={`px-${x.id}`}>{x.label}</label>
                  <output htmlFor={`px-${x.id}`}>{SHOW[i] ? SHOW[i](vals[i]) : vals[i]}</output>
                </div>
                <input
                  id={`px-${x.id}`}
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
            <div className="px-cost-assume">
              <span className="px-cost-ring" style={{ '--a': `${pct}%` }} aria-hidden="true"><b>{pct}%</b></span>
              <p>{s.assumption}</p>
            </div>
          </div>

          <div className="px-cost-out" aria-live="polite">
            <div className="px-cost-sums">
              <div className="px-cost-hrs">
                <p className="px-cost-lab">{s.outLabel}</p>
                <p className="px-cost-big"><b>{fmt(hrs)}</b> {s.unit}</p>
              </div>
              <p className="px-cost-year"><b>${fmt(year)}</b><span>{s.sub[0]}</span></p>
            </div>
            <div className="px-cost-people">
              <p className="px-cost-ppl"><b>{people.toFixed(1)}</b><span>{s.sub[1]}</span></p>
              <div className="px-cost-grid" aria-hidden="true">
                {Array.from({ length: PEOPLE }, (_, i) => (
                  <i key={i} style={{ '--f': on ? fill(i) : 0, '--d': `${Math.min(i, 20) * 0.03}s` }} />
                ))}
              </div>
            </div>
            <div className="px-cost-foot">
              <a className="btn btn-primary" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
              <p>{s.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
