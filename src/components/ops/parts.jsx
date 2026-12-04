import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Small pieces shared by the operations and manufacturing page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '', id }) {
  return (
    <div className={`op-head ${className}`}>
      {kicker && <p className="op-kicker">{kicker}</p>}
      <h2 id={id}>{heading}</h2>
      {lede && <p className="op-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline links. It comes from
// their page via opsPage.json, so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A figure such as "99.9%", "10M+" or "24/7" that counts up from zero the
// first time it comes on screen. Figures without a leading number (and
// reduced motion) are shown as they are.
const NUM = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/;
export function Counter({ value, className }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.4, once: true });
  const m = NUM.exec(value);
  const counts = m && !value.includes('/');
  const [shown, setShown] = useState(counts && !reduce ? 0 : null);

  useEffect(() => {
    if (!counts || reduce || !seen) return undefined;
    const target = parseFloat(m[2]);
    const start = performance.now();
    let frame = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1300);
      const eased = 1 - (1 - t) ** 3;
      setShown(t >= 1 ? null : target * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, reduce, counts]); // eslint-disable-line react-hooks/exhaustive-deps

  let text = value;
  if (shown !== null && m) {
    const places = (m[2].split('.')[1] || '').length;
    text = `${m[1]}${shown.toFixed(places)}${m[3]}`;
  }
  return (
    <b ref={ref} className={className}>
      <span aria-hidden="true">{text}</span>
      <span className="sr-only">{value}</span>
    </b>
  );
}

// Asks the use case tabs to open an area and scroll to it (the hero's job
// links point at the areas).
export const UC_EVENT = 'op:use-case';
export function openUseCase(e, id) {
  e.preventDefault();
  window.dispatchEvent(new CustomEvent(UC_EVENT, { detail: id }));
}

// Arrow keys move between the tabs of a tablist (and select them), as the
// ARIA tabs pattern expects; the buttons are the tablist's children.
export function tabKeys(at, setAt, count) {
  return (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? count - 1 : d ? (at + d + count) % count : -1;
    if (to < 0) return;
    e.preventDefault();
    setAt(to);
    e.currentTarget.parentElement.children[to]?.focus();
  };
}
