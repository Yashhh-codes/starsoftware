import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Statement } from '../certs/CertSections';

// The preview's ROI (the shared one stacks the four figures over a photo,
// then the benchmark and the calculator side by side). Here the four
// figures stand on their own, each drawn as a small chart of its own
// number, and the benchmark and the calculator share one panel, one at a
// time.

// Small drawings of each figure, in the order of roi.stats.
const FIGURES = [
  // 60% less manual work: the share of the bar that goes.
  () => <span className="rx-meter"><i style={{ '--from': 0, '--to': 60 }} /></span>,
  // 2-3x more RFQs: one block today, two to three with Star.
  () => <span className="rx-blocks"><i /><i /><i className="is-maybe" /></span>,
  // 70-90% faster: the range on a 0-100 track.
  () => <span className="rx-meter"><i style={{ '--from': 70, '--to': 90 }} /></span>,
  // +2-5% margin: the range on a 0-10 point scale.
  () => <span className="rx-meter is-scale"><i style={{ '--from': 20, '--to': 50 }} /></span>,
];

// The deck's illustrative ROI example (slide 39) as a calculator, as on the
// shared section: 3 estimators x 20 h, 60% less effort, $36.51/h.
const RATE = 75940 / 52 / 40;
const REDUCTION = 0.6;
function Calculator({ source }) {
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(20);
  const total = people * hours;
  const saved = total * REDUCTION;
  const yearly = Math.round(saved * RATE * 52);
  return (
    <div className="ro-example">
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
        <div className="ro-total" aria-live="polite"><dt>Annual labor capacity released</dt><dd>{`$${yearly.toLocaleString('en-US')}`}</dd></div>
      </dl>
      <small>{source}</small>
    </div>
  );
}

function Benchmark({ roi }) {
  return (
    <div className="ro-bench">
      <div className="ro-donuts">
        {roi.benchmarks.map(([pct, text]) => (
          <div key={pct}>
            <span className="ro-donut" style={{ '--p': parseInt(pct, 10) }}><b>{pct}</b></span>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <blockquote>{roi.quote}</blockquote>
      <small>{roi.benchmarkSource}</small>
    </div>
  );
}

const TABS = [
  ['Industry benchmark', null],
  ['Illustrative ROI calculator', '(labor only)'],
];

export default function RfqRoi({ roi }) {
  const [at, setAt] = useState(0);
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    const from = [...e.currentTarget.querySelectorAll('[role="tab"]')].indexOf(document.activeElement);
    const cur = from < 0 ? at : from;
    if (!d) return;
    e.preventDefault();
    const i = (cur + d + TABS.length) % TABS.length;
    setAt(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };
  return (
    <section className="sec sec-soft rx-roi" id="roi">
      <div className="wrap">
        <Statement text={roi.heading} />
        <ul className="rx-stats">
          {roi.stats.map(([big, name, text, icon], i) => (
            <li key={name}>
              <p><Icon name={icon} />{name}</p>
              <b>↑ {big}</b>
              <span aria-hidden="true">{FIGURES[i]()}</span>
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="rx-ro-panel">
          <div className="rx-ro-tabs" role="tablist" aria-label="ROI" onKeyDown={onKey}>
            {TABS.map(([t, sub], i) => (
              <button
                key={t}
                type="button"
                role="tab"
                id={`rx-ro-tab-${i}`}
                aria-controls={`rx-ro-panel-${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
              >
                {t}{sub && <span> {sub}</span>}
              </button>
            ))}
          </div>
          <div id="rx-ro-panel-0" role="tabpanel" aria-labelledby="rx-ro-tab-0" hidden={at !== 0}><Benchmark roi={roi} /></div>
          <div id="rx-ro-panel-1" role="tabpanel" aria-labelledby="rx-ro-tab-1" hidden={at !== 1}><Calculator source={roi.exampleSource} /></div>
        </div>
      </div>
    </section>
  );
}
