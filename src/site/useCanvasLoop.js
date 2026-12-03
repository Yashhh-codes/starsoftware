// Ported from the live site (starsoftware.co), chunk useCanvasLoop-DIDbb8oe.js.
import { useEffect } from 'react';
import { useReducedMotion } from './useHomeMotion';

function useCanvasLoop(d, m, f, {
  still: l = 9
} = {}) {
  const s = useReducedMotion();
  useEffect(() => {
    const t = d.current;
    if (!t) return;
    const c = t.getContext("2d"),
      b = performance.now();
    let n = 0,
      r = 0,
      h = null,
      o = 0,
      a = true;
    const v = e => {
        c.clearRect(0, 0, n, r), f(c, n, r, e, h);
      },
      p = e => {
        v((e - b) / 1e3), a && (o = requestAnimationFrame(p));
      },
      w = () => {
        const e = t.getBoundingClientRect(),
          i = Math.min(window.devicePixelRatio || 1, 2);
        n = e.width, r = e.height, t.width = Math.round(n * i), t.height = Math.round(r * i), c.setTransform(i, 0, 0, i, 0, 0), h = m(n, r), s && v(l);
      };
    w();
    const u = new ResizeObserver(w);
    if (u.observe(t), s) return () => u.disconnect();
    const g = new IntersectionObserver(([e]) => {
      a = e.isIntersecting, cancelAnimationFrame(o), a && (o = requestAnimationFrame(p));
    });
    return g.observe(t), () => {
      cancelAnimationFrame(o), u.disconnect(), g.disconnect();
    };
  }, [d, m, f, s, l]);
}
export { useCanvasLoop };
