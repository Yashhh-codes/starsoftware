import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

const CHECK = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);
const BOT_STEPS = ['Reads every drawing', 'Builds the full BOM', 'Prices with your rules'];
const WINS = ['No re-keying', 'No missed parts', 'No margin leaks'];

// RFQ received at 9:02, Star AI bots read, build and price it, quote sent at
// 9:44. Plays once each time it scrolls into view.
export default function RfqWin() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.35 });
  const [step, setStep] = useState(reduce ? 9 : 0);
  const [minute, setMinute] = useState(reduce ? 44 : 2);

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    setStep(0);
    setMinute(2);
    const timers = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => setTimeout(() => setStep(n), 300 + n * 420));
    const t0 = performance.now() + 1500;
    let frame = 0;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1600));
      setMinute(Math.round(2 + 42 * p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(frame);
    };
  }, [reduce, onScreen]);

  const sent = step >= 5;
  return (
    <div className={`rfw${sent ? ' sent' : ''}`} ref={ref}>
      <p className="rfw-kicker">RFQ-to-quote automation <span>·</span> Star AI bots</p>
      <h4 className="rfw-h">Never lose a job <span>to a faster quote again.</span></h4>
      <p className="rfw-sub">While others are still re-keying drawings, your quote is priced and sent.</p>

      <div className="rfw-flow">
        <div className={`rfw-card${step >= 1 ? ' in' : ''}`}>
          <div className="rfw-top">
            <span className="rfw-ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18v14H3z M3.5 5.5l8.5 6.5 8.5-6.5" /></svg>
            </span>
            <div><b>RFQ received</b><small>Drawings + datasheet</small></div>
          </div>
          <div className="rfw-foot"><span className="rfw-time">9:02 AM</span><em>Received</em></div>
        </div>

        <span className={`rfw-arrow${step >= 2 ? ' in' : ''}`} aria-hidden="true" />

        <div className={`rfw-bot${step >= 2 ? ' in' : ''}`}>
          <p>Star AI bots<i aria-hidden="true" /></p>
          <ul>
            {BOT_STEPS.map((s, i) => (
              <li key={s} className={step >= 2 + i ? 'on' : undefined}><span>{CHECK}</span>{s}</li>
            ))}
          </ul>
        </div>

        <span className={`rfw-arrow${sent ? ' in' : ''}`} aria-hidden="true" />

        <div className={`rfw-card rfw-done${sent ? ' in' : ''}`}>
          <div className="rfw-top">
            <span className="rfw-ico rfw-ok">{CHECK}</span>
            <div><b>Quote sent</b><small>$179,150 · 42 parts</small></div>
          </div>
          <div className="rfw-foot"><span className="rfw-time rfw-time-on">9:{String(minute).padStart(2, '0')} AM</span><em className="rfw-first">First in</em></div>
        </div>
      </div>

      <div className={`rfw-sum${step >= 6 ? ' in' : ''}`}>
        <div className="rfw-ttq">
          <small>Time to quote</small>
          <p><s>3 days</s><span aria-hidden="true">→</span><b>42 min</b></p>
        </div>
        <ul className="rfw-wins">
          {WINS.map((w, i) => (
            <li key={w} className={step >= 7 + i ? 'on' : undefined}><span>{CHECK}</span>{w}</li>
          ))}
        </ul>
        <p className="rfw-team">Same team.<b>More wins.</b></p>
      </div>
    </div>
  );
}
