import React, { useRef } from 'react';

// Small pieces shared by the sales & estimating page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '', dark = false }) {
  return (
    <div className={`es-head${dark ? ' is-dark' : ''} ${className}`}>
      {kicker && <p className="es-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <p className="es-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold). It comes
// from their page via estimatingPage.json, so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A row of tabs: real buttons with role="tab", one in the tab order at a
// time, arrow keys / Home / End move between them (and select).
export function Tabs({ id, label, items, active, onChange, className = '', render }) {
  const refs = useRef([]);
  const go = (i) => {
    const n = (i + items.length) % items.length;
    onChange(n);
    refs.current[n]?.focus();
  };
  const onKey = (e, i) => {
    const vertical = e.currentTarget.parentElement.getAttribute('aria-orientation') === 'vertical';
    const next = vertical ? 'ArrowDown' : 'ArrowRight';
    const prev = vertical ? 'ArrowUp' : 'ArrowLeft';
    if (e.key === next) { e.preventDefault(); go(i + 1); }
    else if (e.key === prev) { e.preventDefault(); go(i - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(items.length - 1); }
  };
  return (
    <div className={`es-tabs ${className}`} role="tablist" aria-label={label} aria-orientation={className.includes('is-vertical') ? 'vertical' : undefined}>
      {items.map((it, i) => (
        <button
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="tab"
          id={`${id}-tab-${i}`}
          aria-selected={i === active}
          aria-controls={`${id}-panel`}
          tabIndex={i === active ? 0 : -1}
          onClick={() => onChange(i)}
          onKeyDown={(e) => onKey(e, i)}
        >
          {render ? render(it, i) : it}
        </button>
      ))}
    </div>
  );
}

// The panel a <Tabs> row controls.
export function Panel({ id, active, className = '', children }) {
  return (
    <div className={`es-panel ${className}`} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} key={active}>
      {children}
    </div>
  );
}
