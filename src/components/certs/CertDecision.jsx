import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { keepIds } from '../../utils/keepIds';

// The client's "QA automation: how the AI decides" diagrams (Website 2026
// deck, slides 14 and 23), rebuilt in HTML. The certificate comes in, each
// source lights up, the checks tick, then the recommendation appears. Plays
// once when it scrolls into view.
// The section around it: heading and the scenario on top, diagram below.
// `dark` sets the section on the navy background, with the panel lit up.
export function CertDecisionSection({ decision, live = false, dark = false }) {
  return (
    <section className={`sec ${dark ? 'sec-dark dc-dark' : 'sec-soft'}`} id="decide">
      <div className="wrap">
        <div className="dc-intro">
          <h2 className="statement">{decision.heading[0]} <span>{decision.heading[1]}</span></h2>
          <div className="dc-story">
            {decision.story.map((p, i) => (
              <p key={p}>{p}{i === decision.story.length - 1 && <> <b>{decision.question}</b></>}</p>
            ))}
          </div>
        </div>
        <CertDecision decision={decision} live={live} />
      </div>
    </section>
  );
}

// With `live`, it plays in a framed panel like the homepage's MTR card and
// loops while on screen: slower steps, a bot status, moving connectors.
export default function CertDecision({ decision, live = false }) {
  const { incoming, sources, checks, rec, agents, refs } = decision;
  const firstCheck = 2 + sources.length;
  const last = firstCheck + checks.length;
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  // Stacked on narrow screens the diagram is several screens tall, so start
  // it as soon as its top shows.
  const [threshold] = useState(() => (typeof window !== 'undefined' && window.innerWidth < 1100 ? 0.04 : 0.25));
  const onScreen = useInView(ref, { threshold, once: !live });
  const [step, setStep] = useState(reduce ? last : 0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const gap = live ? 620 : 300;
    setStep(0);
    const timers = Array.from({ length: last }, (_, i) => setTimeout(() => setStep(i + 1), 350 + i * gap));
    if (live) timers.push(setTimeout(() => setCycle((c) => c + 1), 350 + last * gap + 4800));
    return () => timers.forEach(clearTimeout);
  }, [reduce, onScreen, last, live, cycle]);

  const checking = step >= firstCheck && step < last;

  return (
    <>
      <div className={`dc${live ? ' is-live' : ''}`} ref={ref}>
        {live && (
          <div className="dc-bar" aria-hidden="true">
            <span className="mh-bot"><i />Star AI bot</span>
            <b>{incoming.title}: QA decision</b>
            <em className={step >= last ? 'is-done' : undefined}>{step >= last ? 'Recommendation ready' : checking ? 'Checking…' : step >= 2 ? 'Gathering context…' : 'Reading certificate…'}</em>
          </div>
        )}
        <div className={`dc-col dc-mtr${step >= 1 ? ' is-in' : ''}`}>
          <span className="dc-n">1</span>
          <h4>{incoming.title}</h4>
          <p className="dc-q">Supplier certificate</p>
          <div className="dc-doc" aria-hidden="true">
            <b>{incoming.docTitle}</b>
            {[90, 70, 84, 60, 78, 66].map((w) => <i key={w} style={{ width: `${w}%` }} />)}
            <span className="dc-pdf">PDF</span>
          </div>
          <p className="dc-a">{keepIds(incoming.text)}</p>
        </div>

        <span className={`dc-arrow${step >= 2 ? ' is-in' : ''}`} aria-hidden="true" />

        <ol className="dc-col dc-sources">
          {sources.map((s, i) => (
            <li key={s.title} className={step >= 2 + i ? 'is-in' : undefined} style={{ '--c': s.c }}>
              <span className="dc-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{s.icon}</svg></span>
              <div>
                <h4><span>{i + 2}.</span> {s.title}</h4>
                <p className="dc-q">{s.q}</p>
                <p className="dc-a">{keepIds(s.a)}</p>
              </div>
            </li>
          ))}
        </ol>

        <span className={`dc-arrow${step >= firstCheck ? ' is-in' : ''}`} aria-hidden="true" />

        <div className={`dc-col dc-eval${step >= firstCheck ? ' is-in' : ''}`}>
          <h4><span className="dc-spark" aria-hidden="true">✦</span>AI evaluation</h4>
          <ul>
            {checks.map((c, i) => (
              <li key={c} className={step >= firstCheck + i ? 'is-in' : undefined}><span><Icon name="check" /></span>{c}</li>
            ))}
          </ul>
          {agents && (
            <div className="dc-agents">
              <p>AI agents involved</p>
              <ul>{agents.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          )}
        </div>

        <span className={`dc-arrow${step >= last ? ' is-in' : ''}`} aria-hidden="true" />

        <div className={`dc-col dc-rec${step >= last ? ' is-in' : ''}`}>
          <p className="dc-rec-k"><Icon name="alert" />AI recommendation</p>
          <p className="dc-rec-h">{rec.title}</p>
          {rec.groups.map((g) => (
            <div key={g.heading || 'findings'}>
              {g.heading && <p className="dc-find-h">{g.heading}</p>}
              <ul className="dc-find">
                {g.items.map(([kind, text]) => (
                  <li key={text} className={`is-${kind}`}><span><Icon name={kind === 'x' ? 'x' : 'alert'} /></span>{text}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="dc-next-h">Suggested next steps</p>
          <ol className="dc-next">
            {rec.next.map((t) => <li key={t}>{t}</li>)}
          </ol>
          {rec.impact && <p className="dc-impact"><b>Production impact: {rec.impact[0]}.</b> {rec.impact[1]}</p>}
        </div>
      </div>
      {refs && (
        <div className="dc-refs">
          <p><Icon name="book" />Guidelines referenced</p>
          <ul>{refs.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      )}
    </>
  );
}
