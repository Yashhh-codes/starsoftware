import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, Console, Go } from './parts';

// AR by industry. Six photo tiles choose the industry; its panel answers
// the question, then one view at a time: where the time goes today, what
// Star is built for, and that industry's own questions. A side column plays
// the Star team's example for that industry, with the deductions it codes,
// where remittances come from and the ERPs folded underneath.
const PHOTOS = {
  'ind-steel-service-centers': '/ar/img/ind-steel-service-centers.webp',
  'ind-steel-metal-manufacturing': '/ar/img/ind-steel-mill.webp',
  'ind-pharma-manufacturing': '/ar/img/ind-pharma.webp',
  'ind-wholesale-distribution': '/ar/img/ar-ind-wholesale.webp',
  'ind-pipe-valves-fittings': '/ar/img/ind-pvf.webp',
  'ind-general-manufacturing': '/ar/img/ar-ind-general.webp',
};
const SIDE_ICONS = ['list', 'mail', 'layers'];

function Panel({ it, shown, anim }) {
  const views = [
    ['pains', it.pains.heading],
    it.built && ['built', it.built.heading],
    it.faq && ['faq', it.faq.heading],
  ].filter(Boolean);
  const [view, setView] = useState(0);
  const tabs = useRef([]);
  const key = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const j = (view + step + views.length) % views.length;
    setView(j);
    tabs.current[j]?.focus();
  };
  const vid = (k) => `${it.id}-${views[k][0]}`;

  return (
    <article className="ar-ipanel" role="tabpanel" id={it.id} aria-labelledby={`tab-${it.id}`} hidden={!shown}>
      <div className="ar-imain">
        <h3>{it.title}</h3>
        <p className="ar-ilede">{it.text}</p>

        <div className="ar-seg" role="tablist" aria-label={it.title} onKeyDown={key}>
          {views.map(([k, label], j) => (
            <button
              key={k} type="button" role="tab" id={`tab-${vid(j)}`} aria-controls={vid(j)} aria-selected={j === view}
              tabIndex={j === view ? 0 : -1} ref={(el) => { tabs.current[j] = el; }} onClick={() => setView(j)}
            >
              {label}
            </button>
          ))}
        </div>

        {views.map(([k], j) => (
          <div key={k} className="ar-iview" role="tabpanel" id={vid(j)} aria-labelledby={`tab-${vid(j)}`} hidden={j !== view}>
            {k === 'pains' && (
              <ul className="ar-pains">
                {it.pains.list.map((p) => <li key={p}><span aria-hidden="true"><Icon name="clock" /></span>{p}</li>)}
              </ul>
            )}
            {k === 'built' && <p className="ar-built">{it.built.text}</p>}
            {k === 'faq' && (
              <div className="ar-ifaq">
                {it.faq.items.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}<Icon name="plus" /></summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            )}
          </div>
        ))}

        <Go label={it.more[0]} href={it.more[1]} />
      </div>

      <aside className="ar-iside">
        {shown && <Console anim={anim} className="ar-con-ind" />}
        <div className="ar-iside-folds">
          {it.side.map(([h, list], k) => (
            <details key={h} className={`ar-iside-b is-${k}`}>
              <summary><Icon name={SIDE_ICONS[k]} />{h}<Icon name="plus" /></summary>
              <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          ))}
        </div>
      </aside>
    </article>
  );
}

export default function ArIndustries({ industries, anims }) {
  const items = industries.items;
  const [pick, setPick] = useState(0);
  const tabs = useRef([]);

  const key = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const j = (pick + step + items.length) % items.length;
    setPick(j);
    tabs.current[j]?.focus();
  };

  return (
    <section className="sec ar-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} lede={industries.lede} />

        <div className="ar-tiles" role="tablist" aria-label={industries.tabsLabel} onKeyDown={key}>
          {items.map((it, i) => (
            <button
              key={it.id} type="button" role="tab" id={`tab-${it.id}`} aria-controls={it.id} aria-selected={i === pick}
              tabIndex={i === pick ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => setPick(i)}
            >
              <img src={PHOTOS[it.id]} alt="" width="320" height="200" loading="lazy" />
              <b>{it.tab[0]}</b>
              <span>{it.tab[1]}</span>
            </button>
          ))}
        </div>

        {items.map((it, i) => (
          <Panel key={it.id} it={it} shown={i === pick} anim={anims[it.anim]} />
        ))}
      </div>
    </section>
  );
}
