import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Statement } from './CertSections';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { hero, investigation, radar, roi } from '../../data/rfqPage';

// The RFQ page's sections from the Website 2026 deck (Oct 30), slides 38 to
// 41: the hero's step flow, the live investigation, the risk radar and the
// ROI. Shared by /rfq-to-quote and the rebuilt preview, which passes photos
// (each section is unchanged without one).

// Counts n from 0 up to `steps` once it scrolls into view.
// With `loop`, it starts again after a pause while still on screen.
function useSteps(ref, steps, gap = 380, loop = false) {
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.2, once: !loop });
  const [n, setN] = useState(reduce ? steps : 0);
  const [cycle, setCycle] = useState(0);
  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    setN(0);
    const timers = Array.from({ length: steps }, (_, i) => setTimeout(() => setN(i + 1), 300 + i * gap));
    if (loop) timers.push(setTimeout(() => setCycle((c) => c + 1), 300 + steps * gap + 5000));
    return () => timers.forEach(clearTimeout);
  }, [reduce, onScreen, steps, gap, loop, cycle]);
  return n;
}

// The RFQ → Quote steps, lighting up one after another.
export function FlowSteps() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.4 });
  const [at, setAt] = useState(reduce ? hero.flow.length - 1 : 0);
  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const timer = setTimeout(() => setAt((a) => (a + 1) % (hero.flow.length + 2)), at >= hero.flow.length - 1 ? 1600 : 700);
    return () => clearTimeout(timer);
  }, [at, reduce, onScreen]);
  return (
    <ol className="rq-flow" aria-label="RFQ to quote steps" ref={ref}>
      {hero.flow.map((s, i) => <li key={s} className={i <= at ? (i === at ? 'is-on' : 'is-done') : undefined}>{s}</li>)}
    </ol>
  );
}

export function Investigation({ photo }) {
  const ref = useRef(null);
  const n = useSteps(ref, 6, 620, true);
  const inv = investigation;
  return (
    <section className={`sec sec-dark dc-dark${photo ? ' has-photo' : ''}`} id="investigation">
      {photo && <div className="rq-sec-bg" aria-hidden="true"><img src={photo} alt="" loading="lazy" width="1088" height="608" /></div>}
      <div className="wrap">
        <Statement text={inv.heading} />
        <div className="iv is-live" ref={ref}>
          <div className="dc-bar" aria-hidden="true">
            <span className="mh-bot"><i />Star AI agents</span>
            <b>RFQ-2291 · Northline Fabrication</b>
            <em className={n >= 6 ? 'is-done' : undefined}>{n >= 6 ? 'Conditional quote ready' : n >= 4 ? 'Checking risks…' : n >= 3 ? 'Agents investigating…' : 'Reading the package…'}</em>
          </div>
          <div className={`iv-inputs${n >= 1 ? ' is-in' : ''}`}>
            {inv.inputs.map(([big, name, kind, icon, c]) => (
              <div className="iv-in" key={name} style={{ '--c': c }}>
                <span className="iv-ic"><Icon name={icon} /></span>
                <div><b>{big}</b> {name}{kind && <small>{kind}</small>}</div>
              </div>
            ))}
          </div>
          <span className={`iv-down${n >= 2 ? ' is-in' : ''}`} aria-hidden="true" />
          <div className={`iv-intake${n >= 2 ? ' is-in' : ''}`}>
            <span className="iv-spark" aria-hidden="true">✦</span>
            <b>{inv.intake[0]}</b><span>{inv.intake[1]}</span><small>{inv.intake[2]}</small>
          </div>
          <span className={`iv-down${n >= 3 ? ' is-in' : ''}`} aria-hidden="true" />
          <div className="iv-agents">
            {inv.agents.map(([name, lines, icon, c], i) => (
              <div className={`iv-agent${n >= 3 ? ' is-in' : ''}`} key={name} style={{ '--c': c, transitionDelay: `${i * 0.12}s` }}>
                <p><span className="iv-ic"><Icon name={icon} /></span>{name}</p>
                <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
              </div>
            ))}
          </div>
          <span className={`iv-down${n >= 4 ? ' is-in' : ''}`} aria-hidden="true" />
          <div className="iv-bottom">
            <div className={`iv-risk${n >= 4 ? ' is-in' : ''}`}>
              <p className="iv-risk-h"><Icon name="alert" />Quote risk agent <span>{inv.risks.length} issues found that require attention</span></p>
              <div className="iv-risks">
                {inv.risks.map(([t, d, route, kind]) => (
                  <div className={`iv-r is-${kind}`} key={t}>
                    <b>{t}</b><small>{d}</small><em>→ {route}</em>
                  </div>
                ))}
              </div>
            </div>
            <ol className="iv-model">
              {inv.model.map(([t, d], i) => (
                <li key={t} className={`${n >= 5 + (i === 2 ? 1 : 0) ? 'is-in' : ''}${i === 2 ? ' is-ready' : ''}`}>
                  <b>{t}</b><small>{d}</small>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Radar({ photo }) {
  const ref = useRef(null);
  const n = useSteps(ref, radar.items.length + 2, 320);
  const shown = Math.min(n, radar.items.length);
  const score = Math.round((radar.score * Math.min(n, radar.items.length + 1)) / (radar.items.length + 1));
  const left = radar.items.slice(0, 3);
  const right = radar.items.slice(3);
  const card = ([t, badge, lines, kind], i) => (
    <div className={`rd-c is-${kind}${shown > i ? ' is-in' : ''}`} key={t}>
      <p><span className="rd-ic"><Icon name={kind === 'ok' ? 'check' : 'alert'} /></span><b>{t}</b><em>{badge}</em></p>
      <ul>{lines.map((l) => <li key={l}>{l}</li>)}</ul>
    </div>
  );
  return (
    <section className="sec" id="radar">
      <div className="wrap">
        {photo ? (
          <div className="rq-head-photo">
            <Statement text={radar.heading} />
            <img src={photo[0]} alt={photo[1]} loading="lazy" width="1088" height="608" />
          </div>
        ) : <Statement text={radar.heading} />}
        <div className="rd" ref={ref}>
          <div className="rd-col">{left.map((x, i) => card(x, i))}</div>
          <div className="rd-gauge" role="img" aria-label={`Quote risk score ${radar.score} out of 100`}>
            <span className="rd-sweep" aria-hidden="true" />
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="50" className="rd-track" />
              <circle cx="60" cy="60" r="50" className="rd-fill" style={{ strokeDashoffset: 314 - (314 * score) / 100 }} />
            </svg>
            <div><b>{score}</b><span>/ 100</span><small>Quote risk score</small></div>
          </div>
          <div className="rd-col">{right.map((x, i) => card(x, i + 3))}</div>
          <div className={`rd-verdict${n > radar.items.length ? ' is-in' : ''}`}>
            <Icon name="alert" /><b>{radar.verdict[0]}</b><span>{radar.verdict[1]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// The deck's illustrative ROI example (slide 39) as a calculator. It opens on
// the deck's own figures: 3 estimators x 20 h, 60% less effort, $36.51/h.
const RATE = 75940 / 52 / 40;
const REDUCTION = 0.6;
function RoiCalculator() {
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(20);
  const total = people * hours;
  const saved = total * REDUCTION;
  const yearly = Math.round(saved * RATE * 52);
  const money = (v) => `$${v.toLocaleString('en-US')}`;
  return (
    <div className="ro-example">
      <p className="ro-k">Illustrative ROI calculator <span>(labor only)</span></p>
      <div className="ro-sliders">
        <label>
          <span>Number of estimators <b>{people}</b></span>
          <input type="range" min="1" max="20" value={people} onChange={(e) => setPeople(+e.target.value)} />
        </label>
        <label>
          <span>RFQ hours per estimator per week <b>{hours}</b></span>
          <input type="range" min="5" max="40" step="1" value={hours} onChange={(e) => setHours(+e.target.value)} />
        </label>
      </div>
      <dl>
        <div><dt>Total RFQ hours per week</dt><dd>{total}</dd></div>
        <div><dt>Manual effort reduction with Star</dt><dd>60%</dd></div>
        <div><dt>Hours saved per week</dt><dd>{Math.round(saved * 10) / 10}</dd></div>
        <div><dt>Hourly cost (based on $75,940/year)</dt><dd>${RATE.toFixed(2)}</dd></div>
        <div className="ro-total" aria-live="polite"><dt>Annual labor capacity released</dt><dd>{money(yearly)}</dd></div>
      </dl>
      <small>{roi.exampleSource}</small>
    </div>
  );
}

export function Roi({ photo }) {
  return (
    <section className="sec sec-soft" id="roi">
      <div className="wrap">
        <Statement text={roi.heading} />
        <div className={`ro-stats${photo ? ' has-photo' : ''}`}>
          {photo && <img className="ro-stats-bg" src={photo} alt="" loading="lazy" width="1088" height="608" />}
          {roi.stats.map(([big, name, text, icon]) => (
            <div className="ro-stat" key={name}>
              <p><span className="ico"><Icon name={icon} /></span>{name}</p>
              <b>↑ {big}</b>
              <span>{text}</span>
            </div>
          ))}
        </div>
        <div className="ro-grid">
          <div className="ro-bench">
            <p className="ro-k">Industry benchmark</p>
            <div className="ro-donuts">
              {roi.benchmarks.map(([pct, text]) => (
                <div key={pct}>
                  <span className="ro-donut" style={{ '--p': parseInt(pct, 10) }}><b>{pct}</b></span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <small>{roi.benchmarkSource}</small>
            <blockquote>{roi.quote}</blockquote>
          </div>
          <RoiCalculator />
        </div>
      </div>
    </section>
  );
}
