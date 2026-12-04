import React, { useState } from 'react';
import Icon from '../home/Icon';

// Small pieces shared by the AP page's sections.

// Text with **bold** and _emphasis_ (emphasis only at word starts, so
// names such as ap_invoices stay as they are).
const MARK = /\*\*([^*]+)\*\*|(^|\s)_([^_]+)_(?=$|[\s.,·])/g;
export function rich(text) {
  const out = [];
  let last = 0;
  let m;
  MARK.lastIndex = 0;
  while ((m = MARK.exec(text))) {
    const start = m.index + (m[2] ? m[2].length : 0);
    out.push(text.slice(last, start));
    out.push(m[1] ? <b key={start}>{m[1]}</b> : <em key={start}>{m[3]}</em>);
    last = MARK.lastIndex;
  }
  out.push(text.slice(last));
  return out;
}

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '' }) {
  return (
    <div className={`ax-head ${className}`}>
      {kicker && <p className="ax-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <p className="ax-lede">{rich(lede)}</p>}
    </div>
  );
}

// Questions with one answer open at a time. `numbered` puts 01, 02...
// before each question.
export function QaList({ items, numbered = false, className = '' }) {
  const [open, setOpen] = useState(0);
  return (
    <div className={`ax-qa ${className}`}>
      {items.map(([q, a], i) => (
        <div key={q} className={i === open ? 'is-open' : undefined}>
          <button type="button" aria-expanded={i === open} onClick={() => setOpen(i === open ? -1 : i)}>
            <span>{numbered && <i>{String(i + 1).padStart(2, '0')}</i>}{q}</span><Icon name="plus" />
          </button>
          <p hidden={i !== open}>{a}</p>
        </div>
      ))}
    </div>
  );
}

// Arrow keys move between the tabs of a tablist (and Home / End).
export function tabKeys(count, at, setAt) {
  return (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let i;
    if (step) i = (at + step + count) % count;
    else if (e.key === 'Home') i = 0;
    else if (e.key === 'End') i = count - 1;
    else return;
    e.preventDefault();
    setAt(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };
}

// The app window frame used by the product views (rules, report, terms).
export function AppWindow({ label, on, children, className = '' }) {
  return (
    <div className={`ax-app ${className}`} role="figure" aria-label={label}>
      <div className="ax-app-sb" aria-hidden="true"><i />{[0, 1, 2, 3].map((k) => <span key={k} className={k === on ? 'on' : undefined} />)}</div>
      <div className="ax-app-main">{children}</div>
    </div>
  );
}
