import { useEffect } from 'react';
import { usePrefersReducedMotion } from './useHomeMotion';

// Runs a hero background animation on a canvas: sizes it for the screen's
// pixel density, calls `setup(w, h)` on every resize (its return value is
// passed back to `draw`), and calls `draw(ctx, w, h, seconds, state)` each
// frame while the canvas is on screen. With reduced motion it draws one
// still frame (at `still` seconds) and stops.
export default function useCanvasLoop(ref, setup, draw, { still = 9 } = {}) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const start = performance.now();
    let w = 0; let h = 0; let state = null; let frame = 0; let visible = true;

    const paint = (seconds) => { ctx.clearRect(0, 0, w, h); draw(ctx, w, h, seconds, state); };
    const tick = (now) => {
      paint((now - start) / 1000);
      if (visible) frame = requestAnimationFrame(tick);
    };
    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state = setup(w, h);
      if (reduce) paint(still);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    if (reduce) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(frame); ro.disconnect(); io.disconnect(); };
  }, [ref, setup, draw, reduce, still]);
}
