import React, { useEffect, useState } from 'react';
import { DEMO_PATH, SAMPLE_URL } from '../../data/demo';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Small pieces shared by the industry page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ eyebrow, heading, lede, className = '', center = false }) {
  return (
    <div className={`ix-head${center ? ' is-center' : ''} ${className}`}>
      {eyebrow && <p className="ix-kicker">{eyebrow}</p>}
      <h2>{heading}</h2>
      {lede && <p className="ix-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, source
// links). It comes from their pages (src/data/lp/<slug>.html) via
// industryPages.json, so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// Where a call to action goes. The source pages pointed every button at
// their own in-page form (#demo); on the site, "Send us ..." buttons (send a
// sample) go to the contact form, and every other demo button to the demo
// booking. In-page links to other sections (#bots) stay as they are.
export function ctaHref(label, href = '#demo') {
  if (href && href.startsWith('#') && href !== '#demo') return href;
  return /^send\b/i.test(label) ? SAMPLE_URL : DEMO_PATH;
}

// Counts through `count` items every `ms` while on screen, until someone
// picks one (then it stays put). Rests on the first item with reduced motion.
export function useCycle(count, ms, active = true) {
  const reduce = usePrefersReducedMotion();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held || !active || count < 2) return undefined;
    const t = setTimeout(() => setAt((v) => (v + 1) % count), ms);
    return () => clearTimeout(t);
  }, [at, count, ms, reduce, held, active]);
  const pick = (i) => { setHeld(true); setAt(i); };
  return [at, pick, held];
}

// Arrow keys move between tabs in a tablist (each tab is a real button).
export function onTabKeys(e, count, at, pick) {
  const k = e.key;
  let next = null;
  if (k === 'ArrowRight' || k === 'ArrowDown') next = (at + 1) % count;
  else if (k === 'ArrowLeft' || k === 'ArrowUp') next = (at - 1 + count) % count;
  else if (k === 'Home') next = 0;
  else if (k === 'End') next = count - 1;
  if (next === null) return;
  e.preventDefault();
  pick(next);
  const list = e.currentTarget.closest('[role="tablist"]');
  list?.querySelectorAll('[role="tab"]')[next]?.focus();
}
