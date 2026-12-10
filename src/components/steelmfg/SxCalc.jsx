import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, ctaHref } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "What cert and order paperwork costs a producer": the Star team's quick
// estimate, with their sliders, defaults and sums (hours back = documents x
// minutes / 60 x the share that flows straight through; a year's labour =
// hours x hourly cost x 12; people freed = hours / 160). One card: the three
// sliders side by side across the top; under them the results band: the
// hours back, big; a bar of the month's handling split the way the
// assumption says (80% straight through, the rest reviewed by your team),
// on a true scale; the year's labour and the people freed; then the
// button and the note. Every label is the page's own words.

const fmt = (n) => n.toLocaleString('en-US', { maximumFractionDigits: 0 });
const SHOW = [(v) => fmt(v), (v) => `${v} min`, (v) => `$${v}`];

export default function SxCalc({ s, band = false }) {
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

  return (
    <section className={`sec sx-calc-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-calc${on ? ' is-on' : ''}`} ref={ref}>
          <div className="sx-calc-in">
            {s.inputs.map((x, i) => (
              <div className="sx-knob" key={x.id}>
                <label htmlFor={`sx-${x.id}`}>{x.label}</label>
                <output htmlFor={`sx-${x.id}`}>{SHOW[i] ? SHOW[i](vals[i]) : vals[i]}</output>
                <input
                  id={`sx-${x.id}`}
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

          <div className="sx-calc-out" aria-live="polite">
            <div className="sx-calc-hrs">
              <p className="sx-calc-lab">{s.outLabel}</p>
              <p className="sx-calc-big"><b>{fmt(hrs)}</b> {s.unit}</p>
            </div>
            <div className="sx-calc-split">
              <div className="sx-calc-bar" aria-hidden="true">
                <i className="b-auto" style={{ width: `${pct}%` }}><span>{pct}%</span></i>
                <i className="b-team" style={{ width: `${100 - pct}%` }}><span>{100 - pct}%</span></i>
              </div>
              <p className="sx-calc-assume">{s.assumption}</p>
            </div>
            <div className="sx-calc-sums">
              <p><b>${fmt(year)}</b><span>{s.sub[0]}</span></p>
              <p><b><Icon name="user" />{people.toFixed(1)}</b><span>{s.sub[1]}</span></p>
            </div>
          </div>

          <div className="sx-calc-foot">
            <a className="btn btn-primary" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
            <p>{s.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
