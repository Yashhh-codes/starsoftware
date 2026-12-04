import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Statement } from '../certs/CertSections';
import tone from './tone';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The preview's "live AI investigation" (the shared one, on /rfq-to-quote,
// shows all fifteen boxes at once). Here the same RFQ is told as five
// stages: the package arrives, intake organizes it, the agents read it,
// the risk agent flags three issues, and the quote is built. One stage is
// on screen at a time; it plays through on its own until you pick one.
// Every stage stays in the page (hidden), so all the words are there.

const STAGES = ['Package', 'Intake', 'Agents', 'Risks', 'Quote'];
const STATUS = ['Reading the package…', 'Reading the package…', 'Agents investigating…', 'Checking risks…', 'Conditional quote ready'];
const DWELL = 5200;

function Package({ inv }) {
  return (
    <ul className="rx-files">
      {inv.inputs.map(([big, name, kind, icon, c], i) => (
        <li key={name} style={{ '--c': tone(c), '--d': `${i * 0.12}s` }}>
          <span className="rx-sheet" aria-hidden="true"><Icon name={icon} /><i /><i /><i /></span>
          <b>{big}</b>
          <span>{name}</span>
          {kind && <small>{kind}</small>}
        </li>
      ))}
    </ul>
  );
}

function Intake({ inv }) {
  return (
    <div className="rx-intake">
      <ul className="rx-mini" aria-hidden="true">
        {inv.inputs.map(([, name, , icon, c]) => <li key={name} style={{ '--c': tone(c) }}><Icon name={icon} /></li>)}
      </ul>
      <span className="rx-arrow" aria-hidden="true" />
      <div className="rx-intake-card">
        <span className="rx-spark" aria-hidden="true">✦</span>
        <b>{inv.intake[0]}</b>
        <span>{inv.intake[1]}</span>
        <small>{inv.intake[2]}</small>
      </div>
    </div>
  );
}

function Agents({ inv }) {
  return (
    <div className="rx-agents">
      {inv.agents.map(([name, lines, icon, c], i) => (
        <div className="rx-agent" key={name} style={{ '--c': tone(c), '--d': `${i * 0.1}s` }}>
          <p><span className="rx-ic"><Icon name={icon} /></span>{name}</p>
          <ul>{lines.map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function Risks({ inv }) {
  return (
    <div className="rx-risks">
      <p className="rx-risks-h"><span className="rx-alert"><Icon name="alert" /></span>Quote risk agent <span>{inv.risks.length} issues found that require attention</span></p>
      <ol>
        {inv.risks.map(([t, d, route, kind], i) => (
          <li className={`is-${kind}`} key={t} style={{ '--d': `${i * 0.12}s` }}>
            <b>{t}</b>
            <span>{d}</span>
            <em>→ {route}</em>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Quote({ inv }) {
  return (
    <ol className="rx-model">
      {inv.model.map(([t, d], i) => (
        <li key={t} className={i === inv.model.length - 1 ? 'is-ready' : undefined} style={{ '--d': `${i * 0.18}s` }}>
          <span className="rx-dot" aria-hidden="true">{i === inv.model.length - 1 ? <Icon name="check" /> : i + 1}</span>
          <div><b>{t}</b><small>{d}</small></div>
        </li>
      ))}
    </ol>
  );
}

const PANES = [Package, Intake, Agents, Risks, Quote];

export default function RfqInvestigation({ investigation: inv }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [at, setAt] = useState(0);
  const [auto, setAuto] = useState(true);

  // Plays the stages through once while on screen; any pick stops it.
  useEffect(() => {
    if (reduce || !auto || !onScreen || at >= STAGES.length - 1) return undefined;
    const timer = setTimeout(() => setAt((a) => a + 1), DWELL);
    return () => clearTimeout(timer);
  }, [at, auto, onScreen, reduce]);

  const pick = (i) => { setAuto(false); setAt(i); };
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    const from = [...e.currentTarget.querySelectorAll('[role="tab"]')].indexOf(document.activeElement);
    const cur = from < 0 ? at : from;
    let i;
    if (d) i = (cur + d + STAGES.length) % STAGES.length;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = STAGES.length - 1;
    else return;
    e.preventDefault();
    pick(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };

  return (
    <section className="sec sec-soft rx-inv" id="investigation">
      <div className="wrap">
        <Statement text={inv.heading} />
        <div className="rx-win" ref={ref}>
          <div className="rx-bar">
            <span className="mh-bot"><i />Star AI agents</span>
            <b>RFQ-2291 · Northline Fabrication</b>
            <em className={at === STAGES.length - 1 ? 'is-done' : undefined} aria-live="polite">{STATUS[at]}</em>
          </div>
          <div className="rx-stages" role="tablist" aria-label="Investigation stages" onKeyDown={onKey} style={{ '--at': at }}>
            {STAGES.map((s, i) => (
              <button
                key={s}
                type="button"
                role="tab"
                id={`rx-inv-tab-${i}`}
                aria-controls={`rx-inv-panel-${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={i < at ? 'is-past' : undefined}
                onClick={() => pick(i)}
              >
                <span aria-hidden="true">{i + 1}</span>{s}
              </button>
            ))}
            <i className="rx-progress" aria-hidden="true" />
          </div>
          {PANES.map((Pane, i) => (
            <div key={STAGES[i]} className="rx-pane" id={`rx-inv-panel-${i}`} role="tabpanel" aria-labelledby={`rx-inv-tab-${i}`} hidden={i !== at}>
              <Pane inv={inv} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
