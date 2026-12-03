// Ported from the live site (starsoftware.co), chunk useLoop-B3Iw2Ohu.js.
import { useState, useEffect } from 'react';
import { useReducedMotion, useOnScreen } from './useHomeMotion';

function useLoop(m, t, {
  gap: n = 700,
  gaps: r,
  hold: u = 3200,
  threshold: a = .35
} = {}) {
  const o = useReducedMotion(),
    c = useOnScreen(m, {
      threshold: a
    }),
    [e, i] = useState(o ? t : 0);
  return useEffect(() => {
    if (o || !c) return;
    const d = e >= t ? u : e === 0 ? 500 : r && r[e - 1] || n,
      w = setTimeout(() => i(s => s >= t ? 0 : s + 1), d);
    return () => clearTimeout(w);
  }, [e, t, n, r, u, o, c]), [e, i];
}
export { useLoop };
