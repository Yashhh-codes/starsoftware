import React from 'react';

// Small pieces shared by the procurement page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '' }) {
  return (
    <div className={`pr-head ${className}`}>
      {kicker && <p className="pr-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <p className="pr-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links).
// It comes from their page (src/data/lp/procurement-automation.html) via
// procurementPage.json, so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A row of tabs that picks one panel. Arrow keys, Home and End move the
// choice (roving tabindex); each tab controls the panel `${id}-panel`.
export function Tabs({ id, label, items, at, onPick, className = '', render = (x) => x }) {
  const onKeyDown = (e) => {
    const n = items.length;
    const to = { ArrowRight: at + 1, ArrowDown: at + 1, ArrowLeft: at - 1, ArrowUp: at - 1, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = (to + n) % n;
    onPick(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };
  return (
    <div className={className} role="tablist" aria-label={label} onKeyDown={onKeyDown}>
      {items.map((x, i) => (
        <button key={i} type="button" role="tab" id={`${id}-tab-${i}`} aria-controls={`${id}-panel`} aria-selected={i === at} tabIndex={i === at ? 0 : -1} onClick={() => onPick(i)}>
          {render(x, i)}
        </button>
      ))}
    </div>
  );
}
