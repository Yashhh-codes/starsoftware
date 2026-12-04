import React, { useRef, useState } from 'react';
import useLoop from '../coa/useLoop';
import { Head, Lead, Console, Go } from './parts';

// What Star's agents do. On a dark band over a scanner photo: the four
// levels (read, verify, analyse, decide) as a ladder that lights up in step
// with the Star team's "beyond data entry" example beside it (its last step,
// acting, belongs to "decide and act"). Only the lit level shows its detail;
// picking a level holds the ladder and the example there. Below, the agents
// across the business, one department at a time, this page's own first.
export default function ArAgents({ agents, anim }) {
  const ref = useRef(null);
  const [loopN] = useLoop(ref, anim.steps.length, { gap: 1700, hold: 4200 });
  const [held, setHeld] = useState(null);
  const n = held === null ? loopN : held + 1;
  const level = Math.max(0, Math.min(n, agents.levels.length) - 1);

  const groups = [];
  agents.cards.forEach((c) => {
    const g = groups.find((x) => x.name === c[0]);
    if (g) g.cards.push(c); else groups.push({ name: c[0], cards: [c] });
  });
  const [group, setGroup] = useState(0);
  const tabs = useRef([]);
  const key = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const j = (group + step + groups.length) % groups.length;
    setGroup(j);
    tabs.current[j]?.focus();
  };

  return (
    <section className="sec ar-agents" id="ai-agents">
      <div className="wrap">
        <div className="ar-agents-band" ref={ref}>
          <img className="ar-agents-bg" src="/ar/img/ar-agents.webp" alt="" width="1088" height="608" loading="lazy" />
          <div className="ar-agents-copy">
            <p className="ar-kicker">{agents.kicker}</p>
            <h2>{agents.heading}</h2>
            <Lead className="ar-agents-answer" html={agents.answer} />
            <ol className="ar-ladder">
              {agents.levels.map(([no, h, p, ex], i) => (
                <li key={h} className={i < level ? 'is-done' : i === level ? 'is-now' : undefined}>
                  <h3>
                    <button type="button" aria-expanded={i === level} aria-controls={`ar-level-${i}`} onClick={() => setHeld(i)}>
                      <em>{no}</em>{h}
                    </button>
                  </h3>
                  <div id={`ar-level-${i}`} className="ar-ladder-d" hidden={i !== level}>
                    <p>{p}</p>
                    <p className="ar-ex">{ex}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <Console anim={anim} n={n} />
        </div>

        <div className="ar-dir">
          <Head heading={agents.acrossHeading} lede={agents.acrossLede} as="h3" />
          <div className="ar-seg" role="tablist" aria-label={agents.acrossHeading} onKeyDown={key}>
            {groups.map((g, i) => (
              <button
                key={g.name} type="button" role="tab" id={`tab-ar-dir-${i}`} aria-controls={`ar-dir-${i}`} aria-selected={i === group}
                tabIndex={i === group ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => setGroup(i)}
              >
                {g.name}
              </button>
            ))}
          </div>
          {groups.map((g, i) => (
            <div key={g.name} className="ar-dir-cards" role="tabpanel" id={`ar-dir-${i}`} aria-labelledby={`tab-ar-dir-${i}`} hidden={i !== group}>
              {g.cards.map(([, h, p, label, href]) => (
                <article key={h} className="ar-dir-card">
                  <h4>{h}</h4>
                  <p>{p}</p>
                  <Go label={label} href={href} />
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
