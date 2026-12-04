import React, { useEffect, useRef, useState } from 'react';
import { useFitScene, useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// From the client's "Accounts payable hero" (docs/Accounts payable hero.html):
// a rolling list of the tasks Star takes off the payables team, and an invoice
// being read. Uses the file's "scroll wheel" style.
const TASKS = [
  'Two-way matching',
  'Three-way matching',
  'GL coding',
  'Department cost splits',
  'Double-billing checks',
  'Price variance limits',
  'Credit note application',
];
const FADE = [1, 0.45, 0.22, 0];
const STEP_MS = 1800;

function TaskWheel() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [active, setActive] = useState(3);

  useEffect(() => {
    if (!onScreen) return undefined;
    const timer = setInterval(() => setActive((a) => (a + 1) % TASKS.length), reduce ? 3500 : STEP_MS);
    return () => clearInterval(timer);
  }, [onScreen, reduce]);

  const n = TASKS.length;
  return (
    <div className="aph-left" ref={ref}>
      <p className="aph-intro">Let your payables team stop spending hours on:</p>
      <div className="aph-wheel">
        <ul aria-label="Accounts payable tasks handled automatically">
          {TASKS.map((task, i) => {
            const d = ((i - active + n + 3) % n) - 3;
            return (
              <li
                key={task}
                className={`aph-w${d === 0 ? ' on' : ''}${d === 3 ? ' jump' : ''}`}
                style={{ transform: `translateY(${d * 44}px)`, opacity: FADE[Math.abs(d)] }}
              >
                <span className="aph-dm" aria-hidden="true" />
                <span>{task}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function InvoiceScene() {
  const wrapRef = useRef(null);
  useFitScene(wrapRef, 480, 580);
  return (
    <div className="scene-wrap aph-scene" ref={wrapRef}>
      <div
        className="stage aph-inv"
        role="img"
        aria-label="Invoice being processed: payment terms read, due date calculated, early-payment saving found"
      >
        <div className="aph-sheet aph-s1" />
        <div className="aph-sheet aph-s2" />
        <div className="aph-paper">
          <div className="aph-top">
            <div className="aph-brand"><i /><b /></div>
            <div className="aph-no">INV-58217</div>
          </div>
          <div className="aph-line" style={{ width: 120, marginTop: 48 }} />
          <div className="aph-line aph-light" style={{ width: 90 }} />
          <div className="aph-grid">
            {[0, 1, 2].map((k) => (
              <React.Fragment key={k}><div className="aph-line aph-light" /><div className="aph-rule" /></React.Fragment>
            ))}
          </div>
          <div className="aph-rule" style={{ marginTop: 62 }} />
          {[0, 1].map((k) => (
            <React.Fragment key={k}>
              <div className="aph-cols"><div className="aph-line aph-light" /><div className="aph-line aph-light" /><div className="aph-line aph-light" /><div className="aph-line" /></div>
              <div className="aph-rule" />
            </React.Fragment>
          ))}
        </div>

        <div className="aph-pill aph-working">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className="aph-spin">
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
          </svg>
          <span>Working out payment date</span>
        </div>
        <div className="aph-card" style={{ right: -22, top: 196 }}><span>Issued on</span><b>12 Mar 2026</b></div>
        <div className="aph-card" style={{ left: -22, top: 284 }}><span>Payment terms</span><b>2% if paid in 10 days, net 45</b></div>
        <div className="aph-card" style={{ right: -22, top: 432 }}><span>Invoice total</span><b className="aph-big">$18,400</b></div>
        <div className="aph-pill aph-saving">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.6 2.5L16 9.5" />
          </svg>
          <span>Early-pay saving found</span>
          <em>$368</em>
        </div>
      </div>
    </div>
  );
}

export default function ApHero() {
  return (
    <div className="aph">
      <TaskWheel />
      <InvoiceScene />
    </div>
  );
}
