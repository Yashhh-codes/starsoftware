import React, { useEffect, useRef } from 'react';
import Icon from '../home/Icon';
import { Head, useAutoCycle } from './parts';

// Matching scenarios: a matching board. The five messy payments sit in a
// list on the left; the chosen one is drawn on the right as a diagram, the
// payment on one side, what it was applied to on the other, the lines
// between them coloured by outcome (applied, held for review, set aside).
// Under the diagram, the scenario's words. Every scenario is in the page
// (the panels share one grid cell), so the height never jumps.
//
// The diagrams are drawn from the Star team's live example for each
// scenario (their figures and labels, cashAppPage.json anims m-*).
const ROW = 56;
const WIRE = 140; // the wires' column width, fixed so the drawing is never stretched

const SCENES = {
  'm-many': {
    node: ['ACH payment', '$412,880.00', 'Remittance_Apex_0412.xlsx'],
    rows: [
      ['INV-20418', 'Matched exactly', 'ok', 'Applied'],
      ['INV-20431', 'Matched exactly', 'ok', 'Applied'],
      ['INV-20437', 'Matched exactly', 'ok', 'Applied'],
      ['34 more lines', '37 lines · $409,120.00', 'ok', 'Applied'],
      ['1 line', 'Difference $3,760.00', 'warn', 'Review'],
    ],
    links: ['ok', 'ok', 'ok', 'ok', 'warn'],
  },
  'm-partial': {
    node: ['Partial payment', '$12,000.00', 'Note: "release 2 only"'],
    rows: [
      ['Released lines', '60% of $20,000.00', 'ok', 'Applied'],
      ['Balance', '$8,000.00 · reason recorded', 'warn', 'Open'],
      ['Payment request', 'On release 3 shipment', 'info', 'Scheduled'],
    ],
    links: ['ok', 'muted', 'muted'],
  },
  'm-fuzzy': {
    node: ['Email remittance', '$22,960.00', '"inv 2935 + PO 7781"'],
    rows: [
      ['Candidate set A', 'Sums to $22,960.00', 'muted', 'Set aside'],
      ['Candidate set B · PO 7781', 'Sums to $22,960.00', 'ok', '93%'],
      ['Mapping remembered', '"2935" style → INV-2093x', 'info', 'Learned'],
    ],
    links: ['muted', 'ok', 'none'],
  },
  'm-entity': {
    node: ['Wire', '$412,880.00', 'Apex Heavy Equipment'],
    rows: [
      ['Forge US', 'USD 318,400', 'ok', 'Posted'],
      ['Forge Canada', 'CAD 129,300', 'ok', 'Posted'],
      ['FX difference', '$184.10 booked', 'info', 'FX'],
    ],
    links: ['ok', 'ok', 'muted'],
  },
  'm-over': {
    node: ['Payment', '$9,480.00', 'For INV-20901'],
    rows: [
      ['INV-20901', 'Already paid 04/03', 'warn', 'Duplicate'],
      ['Held on account', 'Per policy', 'info', 'On account'],
      ['Customer notified', 'Refund or apply to next invoice', 'info', 'Sent'],
    ],
    links: ['warn', 'ok', 'muted'],
  },
};

const TALLEST = Math.max(...Object.values(SCENES).map((sc) => sc.rows.length)) * ROW;

function Board({ scene, cfg, on }) {
  const r = scene.rows.length;
  const h = r * ROW;
  const mid = h / 2;
  return (
    <figure className="ca-mb-fig" aria-label={cfg.alt}>
      <div className="ca-mb-head" aria-hidden="true">
        <b>{cfg.title}</b>
      </div>
      <div className="ca-mb-board" aria-hidden="true" style={{ height: TALLEST }}>
        <div className="ca-mb-node">
          <small>{scene.node[0]}</small>
          <b>{scene.node[1]}</b>
          <em>{scene.node[2]}</em>
        </div>
        <svg className="ca-mb-wires" viewBox={`0 0 ${WIRE} ${h}`} style={{ width: WIRE, height: h }}>
          {scene.links.map((tone, i) => tone !== 'none' && (
            <path
              key={i}
              className={`is-${tone}${on ? ' is-drawn' : ''}`}
              style={{ transitionDelay: `${0.12 * i}s` }}
              d={`M0 ${mid} C${WIRE / 2} ${mid} ${WIRE / 2} ${i * ROW + ROW / 2} ${WIRE} ${i * ROW + ROW / 2}`}
              pathLength="1"
            />
          ))}
        </svg>
        <ol className="ca-mb-rows">
          {scene.rows.map(([name, note, tone, chip], i) => (
            <li key={name} className={`is-${tone}`} style={{ height: ROW, transitionDelay: `${0.12 * i + 0.25}s` }}>
              <span><b>{name}</b><small>{note}</small></span>
              <span className={`ca-chip is-${tone === 'muted' ? 'work' : tone}`}>{chip}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="ca-mb-foot" aria-hidden="true">
        <span>{cfg.foot[0]}</span><span>{cfg.foot[1]}</span>
      </div>
    </figure>
  );
}

export default function CaMatching({ matching, anims }) {
  const ref = useRef(null);
  const tabs = useRef([]);
  const count = matching.tabs.length;
  // The scenarios move on by themselves while on screen (pausing while the
  // pointer rests on the list; a picked one stays twice as long).
  const { at, pick, hold } = useAutoCycle(ref, count, 7600, { threshold: 0.25 });
  const choose = (n) => pick(n);

  // On phones the list scrolls sideways: keep the current tab in view.
  useEffect(() => {
    const el = tabs.current[at];
    const list = el?.parentElement;
    if (el && list && list.scrollWidth > list.clientWidth) list.scrollTo({ left: el.offsetLeft - 16, behavior: 'smooth' });
  }, [at]);

  const key = (e) => {
    const to = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: count - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + count) % count;
    choose(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="sec ca-match" id="matching">
      <div className="wrap">
        <Head kicker={matching.kicker} heading={matching.heading} lede={matching.lede} />
        <div className="ca-mb" ref={ref}>
          <div className="ca-mb-list" role="tablist" aria-label={matching.label} aria-orientation="vertical" onKeyDown={key} {...hold}>
            {matching.tabs.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-controls={t.id}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                onClick={() => choose(i)}
              >
                <em>{String(i + 1).padStart(2, '0')}</em>
                <span>{t.label}</span>
              </button>
            ))}
          </div>
          <div className="ca-mb-panels">
            {matching.tabs.map((t, i) => (
              <div
                key={t.id}
                className={`ca-mb-panel${i === at ? ' is-on' : ''}`}
                role="tabpanel"
                id={t.id}
                aria-labelledby={`tab-${t.id}`}
                aria-hidden={i !== at}
              >
                <Board scene={SCENES[t.anim]} cfg={anims[t.anim]} on={i === at} />
                <div className="ca-mb-copy">
                  <div>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                  <ul className="ca-checks">
                    {t.checks.map((c) => <li key={c}><Icon name="check" /><span>{c}</span></li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
