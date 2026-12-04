import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, Html, LiveLog } from './parts';

// How it works: the six steps as a numbered rail. The chosen step shows
// the Star team's live panel for that step, with the step's words beside it.

export default function CaSteps({ how, anims }) {
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const step = how.steps[at];

  const key = (e) => {
    const last = how.steps.length - 1;
    const to = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + how.steps.length) % how.steps.length;
    setAt(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="sec ca-steps" id="how-it-works">
      <div className="wrap">
        <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />
        <div className="ca-steps-grid">
          <div className="ca-rail" role="tablist" aria-label={how.label} aria-orientation="vertical">
            {how.steps.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`tab-${s.id}`}
                aria-controls={s.id}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
                onKeyDown={key}
              >
                <em>{s.no}</em>
                <span><b>{s.name}</b><small>{s.sub}</small></span>
              </button>
            ))}
          </div>

          <div className="ca-step" role="tabpanel" id={step.id} aria-labelledby={`tab-${step.id}`} key={step.id}>
            <LiveLog cfg={anims[step.anim]} className="ca-step-log" />
            <div className="ca-step-copy">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <ul className="ca-checks">
                {step.checks.map((c) => <li key={c}><Icon name="check" /><Html as="span" html={c} /></li>)}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
