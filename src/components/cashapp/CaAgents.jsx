import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Html, LiveLog, MoreButton, useTabs } from './parts';

// What Star's agents do: the Star team's opening sentence leads and the
// rest of their answer opens on request. The four levels are a stepper,
// one level (with its AR example) open at a time, beside the Star team's
// live example of one payment going up those steps. Then the other agents
// in the same workspace, one team at a time.
const go = ([label, href], cls) => (href.startsWith('/') && !href.includes('#')
  ? <Link className={cls} to={href}>{label}</Link>
  : <a className={cls} href={href}>{label}</a>);

// The answer's bold first sentence, and the rest of it.
const splitAnswer = (html) => {
  const at = html.indexOf('</strong>');
  if (at < 0) return [html, ''];
  return [html.slice(0, at + 9), html.slice(at + 9).trim()];
};

export default function CaAgents({ agents, anim }) {
  const [open, setOpen] = useState(false);
  const [lead, rest] = splitAnswer(agents.answer);
  const groups = [];
  agents.cards.forEach((c) => {
    let g = groups.find((x) => x.name === c.kicker);
    if (!g) { g = { name: c.kicker, cards: [] }; groups.push(g); }
    g.cards.push(c);
  });
  const lv = useTabs(agents.levels.length, 'ca-lv');
  const [, title, desc, ex] = agents.levels[lv.on];
  const gt = useTabs(groups.length, 'ca-dir');
  const group = groups[gt.on];

  return (
    <section className="sec ca-agents" id="ai-agents">
      <div className="wrap">
        <div className="ca-head">
          <p className="ca-kicker">{agents.kicker}</p>
          <h2>{agents.heading}</h2>
        </div>
        <Html className="ca-agents-answer" html={lead} />
        {rest && (
          <>
            <div id="ca-agents-more" hidden={!open}><Html className="ca-agents-answer" html={rest} /></div>
            <MoreButton open={open} onToggle={() => setOpen((v) => !v)} controls="ca-agents-more" more="Read more" less="Show less" />
          </>
        )}

        <div className="ca-stair-grid">
          <div className="ca-lv">
            <div className="ca-lv-tabs" role="tablist" aria-label={agents.kicker}>
              {agents.levels.map(([no, t], i) => (
                <button key={t} {...lv.tab(i)}><em>{no}</em>{t}</button>
              ))}
            </div>
            <div className="ca-lv-panel" {...lv.panel} key={lv.on}>
              <h3>{title}</h3>
              <p>{desc}</p>
              <p className="ca-stair-ex">{ex}</p>
            </div>
          </div>
          <LiveLog cfg={anim} className="ca-stair-log" />
        </div>

        <div className="ca-dir">
          <div className="ca-dir-head">
            <h3>{agents.subheading}</h3>
            <p>{agents.sublede}</p>
          </div>
          <div className="ca-dir-tabs ca-chips" role="tablist" aria-label={agents.subheading}>
            {groups.map((g, i) => <button key={g.name} {...gt.tab(i)}>{g.name}</button>)}
          </div>
          <ul className="ca-dir-list" {...gt.panel} key={gt.on}>
            {group.cards.map((c) => {
              const here = c.link[1] === '/cash-application/';
              return (
                <li key={c.title} className={here ? 'is-here' : undefined}>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                  {here
                    ? <span className="ca-dir-link" aria-current="page">{c.link[0]}</span>
                    : go(c.link, 'ca-dir-link')}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
