import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The COA agents as a release desk, floating on a photo of a QA specialist
// at her screens: each agent has a switch, they turn on one by one, and the
// selected agent's job shows beneath. Click an agent to read about it.

export default function AgentDesk({ agents }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.35 });
  const total = agents.items.length;
  const [on, setOn] = useState(reduce ? total : 0);
  const [sel, setSel] = useState(0);
  const [auto, setAuto] = useState(!reduce);
  useEffect(() => {
    if (!auto || !onScreen) return undefined;
    const timer = setTimeout(() => {
      if (on >= total) { setOn(0); setSel(0); return; }
      setSel(on);
      setOn(on + 1);
    }, on === 0 ? 600 : on >= total ? 4200 : 1700);
    return () => clearTimeout(timer);
  }, [on, total, auto, onScreen]);

  const a = agents.items[sel];
  const pick = (i) => { setAuto(false); setSel(i); setOn(total); };

  return (
    <section className="sec cz-desk-sec" id="agents">
      <div className="wrap">
        <h2 className="statement">{agents.heading[0]} <span>{agents.heading[1]}</span></h2>
        <div className="cz-desk" ref={ref}>
          <img className="cz-desk-photo" src="/home/img/cert/coa-gen-agents.webp" alt="A quality specialist reviews certificates on two screens beside the production line" loading="lazy" />
          <div className="cz-desk-card">
          <ul className="cz-switches">
            {agents.items.map((x, i) => (
              <li key={x.title} className={`${i < on ? 'is-on' : ''}${i === sel ? ' is-sel' : ''}`} style={{ '--c': x.c }}>
                <button type="button" onClick={() => pick(i)} aria-pressed={i === sel}>
                  <span className="cz-sw-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{x.icon}</svg></span>
                  <b>{x.title}</b>
                  <span className="cz-switch" aria-hidden="true"><i /></span>
                </button>
              </li>
            ))}
          </ul>
          <article className="cz-agent" key={a.title} style={{ '--c': a.c }}>
            {a.tag && <em>{a.tag}</em>}
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <p className="cz-agent-n">{Math.min(on, total)} of {total} agents on</p>
          </article>
          </div>
        </div>
      </div>
    </section>
  );
}
