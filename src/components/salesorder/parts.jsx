import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';

// Small pieces shared by the sales order automation page's sections.

// A section's kicker, heading and lead paragraph (the lead may carry the
// Star team's own <strong> markup).
export function Head({ kicker, heading, lede, className = '' }) {
  return (
    <div className={`so-head ${className}`}>
      {kicker && <p className="so-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <Html className="so-lede" html={lede} />}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links).
// It comes from their page via salesOrderPage.json, so it is trusted,
// static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A list of short claims, each with a tick.
export function Checks({ items, className = '' }) {
  return (
    <ul className={`so-checks ${className}`}>
      {items.map((t) => <li key={t}><Icon name="check" /><Html as="span" html={t} /></li>)}
    </ul>
  );
}

// A status chip inside the drawn product windows.
export function Chip({ kind = 'mute', children, className = '' }) {
  return <span className={`so-chip is-${kind} ${className}`}>{children}</span>;
}

// The window the drawn product UI sits in: a title bar with the bot's name
// and a live dot, then the body. `label` describes what plays inside.
export const Win = React.forwardRef(function Win({ bar, live, label, caption, className = '', children }, ref) {
  return (
    <figure className={`so-win ${className}`} ref={ref}>
      <div className="so-win-in" role="img" aria-label={label}>
        <div className="so-win-bar" aria-hidden="true">
          <span className="so-win-dots"><i /><i /><i /></span>
          <b>{bar}</b>
          {live && <span className="so-win-live"><i />{live}</span>}
        </div>
        <div className="so-win-body" aria-hidden="true">{children}</div>
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
});

// Tabs with real tab semantics and arrow-key movement. Every panel stays in
// the page (hidden when not chosen), so all of the copy is there for search
// and screen readers that browse by heading.
export function Tabs({ id, labels, children, className = '', listClass = '', onPick }) {
  const [at, setAt] = useState(0);
  const refs = useRef([]);
  const pick = (i) => { setAt(i); if (onPick) onPick(i); };
  const key = (e) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (at + d + labels.length) % labels.length;
    pick(n);
    refs.current[n]?.focus();
  };
  const panels = React.Children.toArray(children);
  return (
    <div className={`so-tabs ${className}`}>
      <div className={`so-tablist ${listClass}`} role="tablist" onKeyDown={key}>
        {labels.map((l, i) => (
          <button
            key={typeof l === 'string' ? l : i}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === at}
            aria-controls={`${id}-p${i}`}
            tabIndex={i === at ? 0 : -1}
            onClick={() => pick(i)}
          >{l}</button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div key={i} className="so-tabpanel" role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== at} tabIndex={0}>
          {p}
        </div>
      ))}
    </div>
  );
}
