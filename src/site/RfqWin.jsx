// Ported from the live site (starsoftware.co), chunk RfqWin-BhGeQzzk.js.
import { useRef, useState, useEffect } from 'react';
import { useReducedMotion, useOnScreen } from './useHomeMotion';

const d = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>,
  N = ["Reads every drawing", "Builds the full BOM", "Prices with your rules"],
  v = ["No re-keying", "No missed parts", "No margin leaks"];
function RfqWin() {
  const o = useRef(null),
    n = useReducedMotion(),
    h = useOnScreen(o, {
      threshold: .35
    }),
    [e, m] = useState(n ? 9 : 0),
    [u, x] = useState(n ? 44 : 2);
  useEffect(() => {
    if (n || !h) return;
    m(0), x(2);
    const r = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(a => setTimeout(() => m(a), 300 + a * 420)),
      i = performance.now() + 1500;
    let l = 0;
    const j = a => {
      const f = Math.min(1, Math.max(0, (a - i) / 1600));
      x(Math.round(2 + 42 * f)), f < 1 && (l = requestAnimationFrame(j));
    };
    return l = requestAnimationFrame(j), () => {
      r.forEach(clearTimeout), cancelAnimationFrame(l);
    };
  }, [n, h]);
  const c = e >= 5;
  return <div className={`rfw${c ? " sent" : ""}`} ref={o}><p className="rfw-kicker">RFQ-to-quote automation <span>·</span> Star AI bots</p><h4 className="rfw-h">Never lose a job <span>to a faster quote again.</span></h4><p className="rfw-sub">While others are still re-keying drawings, your quote is priced and sent.</p><div className="rfw-flow"><div className={`rfw-card${e >= 1 ? " in" : ""}`}><div className="rfw-top"><span className="rfw-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h18v14H3z M3.5 5.5l8.5 6.5 8.5-6.5" /></svg></span><div><b>RFQ received</b><small>Drawings + datasheet</small></div></div><div className="rfw-foot"><span className="rfw-time">9:02 AM</span><em>Received</em></div></div><span className={`rfw-arrow${e >= 2 ? " in" : ""}`} aria-hidden="true" /><div className={`rfw-bot${e >= 2 ? " in" : ""}`}><p>Star AI bots<i aria-hidden="true" /></p><ul>{N.map((r, i) => <li key={r} className={e >= 2 + i ? "on" : void 0}><span>{d}</span>{r}</li>)}</ul></div><span className={`rfw-arrow${c ? " in" : ""}`} aria-hidden="true" /><div className={`rfw-card rfw-done${c ? " in" : ""}`}><div className="rfw-top"><span className="rfw-ico rfw-ok">{d}</span><div><b>Quote sent</b><small>$179,150 · 42 parts</small></div></div><div className="rfw-foot"><span className="rfw-time rfw-time-on">9:{String(u).padStart(2, "0")} AM</span><em className="rfw-first">First in</em></div></div></div><div className={`rfw-sum${e >= 6 ? " in" : ""}`}><div className="rfw-ttq"><small>Time to quote</small><p><s>3 days</s><span aria-hidden="true">→</span><b>42 min</b></p></div><ul className="rfw-wins">{v.map((r, i) => <li key={r} className={e >= 7 + i ? "on" : void 0}><span>{d}</span>{r}</li>)}</ul><p className="rfw-team">Same team.<b>More wins.</b></p></div></div>;
}
export { RfqWin };
