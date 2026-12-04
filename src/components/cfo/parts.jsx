import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import keepInPlace from '../../utils/keepInPlace';

// Small pieces shared by the CFO finance automation page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, id, className = '' }) {
  return (
    <div className={`cf-head ${className}`}>
      {kicker && <p className="cf-kicker">{kicker}</p>}
      <h2 id={id}>{heading}</h2>
      {lede && <p className="cf-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links,
// coloured marks). It comes from their page via cfoPage.json, so it is
// trusted, static content.
export function Html({ as: Tag = 'p', html, className, id }) {
  return <Tag className={className} id={id} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A row of tabs (or picker buttons) with the arrow-key behaviour of the
// WAI-ARIA tabs pattern: one tab in the tab order, arrows move between them,
// Home/End jump to the ends. `ids(i)` gives the tab's and its panel's ids.
export function Tabs({ label, items, value, onChange, ids, className = '', render, orientation = 'horizontal' }) {
  const refs = useRef([]);
  const key = (e, i) => {
    const n = items.length;
    const next = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = (next + n) % n;
    onChange(to);
    refs.current[to]?.focus();
  };
  return (
    <div className={className} role="tablist" aria-label={label} aria-orientation={orientation}>
      {items.map((item, i) => {
        const { tab, panel } = ids(i);
        return (
          <button
            key={tab}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={tab}
            aria-selected={i === value}
            aria-controls={panel}
            tabIndex={i === value ? 0 : -1}
            style={{ '--i': i }}
            onClick={(e) => { keepInPlace(e.currentTarget); onChange(i); }}
            onKeyDown={(e) => key(e, i)}
          >
            {render(item, i)}
          </button>
        );
      })}
    </div>
  );
}

// An index that steps through `count` items every `ms` while `ref` is on
// screen, until the visitor picks one (then it stays where they put it).
// Still with reduced motion.
export function useCycle(ref, count, ms = 3200) {
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held || !onScreen) return undefined;
    const t = setTimeout(() => setI((v) => (v + 1) % count), ms);
    return () => clearTimeout(t);
  }, [i, count, ms, reduce, held, onScreen]);
  const pick = (v) => { setHeld(true); setI(v); };
  return [i, pick];
}
