import React, { useRef, useState } from 'react';
import keepInPlace from '../../utils/keepInPlace';

// Shared pieces for the quality and compliance page (.qc-x): the section
// heading, accessible tabs (arrow keys move between them), the small
// pass / fail lines the Star team draws on their cards, and the case
// picker used by both sets of use cases.

export function Head({ kicker, heading, lede, id, className = '' }) {
  return (
    <div className={`qc-head ${className}`}>
      {kicker && <p className="qc-kicker">{kicker}</p>}
      <h2 id={id}>{heading}</h2>
      {lede && <p className="qc-lede">{lede}</p>}
    </div>
  );
}

// Tabs that follow the ARIA pattern: one tab in the tab order, arrows,
// Home and End move between them, the panel is labelled by its tab.
export function useTabs(count, id, start = 0) {
  const [on, setOn] = useState(start);
  const refs = useRef([]);
  const move = (k) => { setOn(k); refs.current[k]?.focus(); };
  const onKeyDown = (e) => {
    const keys = { ArrowRight: on + 1, ArrowDown: on + 1, ArrowLeft: on - 1, ArrowUp: on - 1, Home: 0, End: count - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    move((keys[e.key] + count) % count);
  };
  const tab = (i) => ({
    id: `${id}-t${i}`,
    type: 'button',
    role: 'tab',
    'aria-selected': i === on,
    'aria-controls': `${id}-p`,
    tabIndex: i === on ? 0 : -1,
    // --i and the panel's --at let a phone layout open the panel under its tab
    style: { '--i': i },
    onClick: (e) => { keepInPlace(e.currentTarget); setOn(i); },
    onKeyDown,
    ref: (el) => { refs.current[i] = el; },
  });
  const panel = { id: `${id}-p`, role: 'tabpanel', 'aria-labelledby': `${id}-t${on}`, tabIndex: 0, style: { '--at': on } };
  return { on, setOn, tab, panel };
}

// A card's worked example: lines of [text, tone] parts, tone g / r / y.
export function Mini({ lines, className = '' }) {
  return (
    <p className={`qc-mini ${className}`}>
      {lines.map((parts, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {parts.map(([t, tone], k) => (tone ? <span key={k} className={`qc-${tone}`}>{t}</span> : <React.Fragment key={k}>{t}</React.Fragment>))}
        </React.Fragment>
      ))}
    </p>
  );
}

export function Pill({ tone, children }) {
  return <span className={`qc-pill${tone ? ` is-${tone}` : ''}`}>{children}</span>;
}

// One use case laid out as the Star team's cards are: the level, the
// title, problem (or situation) and what the bot does, any worked example,
// and the result.
export function CaseDetail({ item }) {
  return (
    <article className="qc-case">
      <Pill tone={item.tone}>{item.level}</Pill>
      <h3>{item.title}</h3>
      <dl>
        {item.pairs.map(([dt, dd], i) => (
          <div key={dt} className={i === 0 ? 'is-problem' : 'is-bot'}>
            <dt>{dt}</dt>
            <dd>{dd}</dd>
          </div>
        ))}
      </dl>
      {item.mini && <Mini lines={item.mini} />}
      <p className="qc-num"><span aria-hidden="true" />{item.num}</p>
    </article>
  );
}

// A list of use cases down the side; the chosen one opens beside it.
export function CasePicker({ items, id, label }) {
  const t = useTabs(items.length, id);
  return (
    <div className="qc-picker">
      <div className="qc-picker-list" role="tablist" aria-label={label} aria-orientation="vertical">
        {items.map((it, i) => (
          <button key={it.title} {...t.tab(i)}>
            <small>{it.level}</small>
            <b>{it.title}</b>
          </button>
        ))}
      </div>
      <div className="qc-picker-panel" {...t.panel} key={t.on}>
        <CaseDetail item={items[t.on]} />
      </div>
    </div>
  );
}
