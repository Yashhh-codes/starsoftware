import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from './useHomeMotion';

// Fits a product demo drawn at a fixed size into its container. Two drawings
// are supported: `wide` (desktop) and `narrow` (phones), each { w, h, max }.
// The wide one is used while the container is at least `breakpoint` px wide.
// Returns the layout in use, so the demo can switch its markup or classes.
export function useDemoStage(wrapRef, { wide, narrow, breakpoint }) {
  const [mode, setMode] = useState('wide');

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const fit = () => {
      const available = wrap.clientWidth;
      if (!available) return;
      const next = available >= breakpoint ? 'wide' : 'narrow';
      const size = next === 'wide' ? wide : narrow;
      const scale = Math.min(size.max ?? 1, available / size.w);
      const offset = Math.max(0, (available - size.w * scale) / 2);
      wrap.style.height = `${size.h * scale}px`;
      const stage = wrap.firstElementChild;
      stage.style.width = `${size.w}px`;
      stage.style.height = `${size.h}px`;
      stage.style.transform = `translateX(${offset}px) scale(${scale})`;
      setMode(next);
    };
    fit();
    const observer = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    observer?.observe(wrap);
    window.addEventListener('resize', fit);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [wrapRef, wide, narrow, breakpoint]);

  return mode;
}

// A looping playhead (in ms) for a demo. It runs only while `ref`'s element is
// on screen and the visitor hasn't paused it. With reduced motion it never
// runs and rests at `restAt`, a meaningful finished state.
//
// `derive(ms)` maps the playhead to a small value (a string or number) that
// the demo renders from; the component re-renders only when that value
// changes. `onFrame(ms)` runs on every frame for cheap imperative updates
// (such as typed text) that shouldn't re-render React.
export function useDemoClock(ref, { total, restAt, derive, onFrame }) {
  const reduce = usePrefersReducedMotion();
  const inView = useInView(ref, { threshold: 0.2 });
  const [paused, setPaused] = useState(false);
  const time = useRef(reduce ? restAt : 0);
  const deriveRef = useRef(derive);
  const frameRef = useRef(onFrame);
  deriveRef.current = derive;
  frameRef.current = onFrame;
  const [view, setView] = useState(() => derive(time.current));

  const seek = useCallback((ms) => {
    time.current = ms;
    frameRef.current?.(ms);
    setView(deriveRef.current(ms));
  }, []);

  useEffect(() => {
    if (reduce) seek(restAt);
  }, [reduce, restAt, seek]);

  // Apply the first frame's imperative state once the DOM exists.
  useEffect(() => {
    frameRef.current?.(time.current);
  }, []);

  const running = inView && !reduce && !paused;
  useEffect(() => {
    if (!running) return undefined;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      let next = time.current + Math.min(now - last, 100);
      last = now;
      if (next >= total) next = 0;
      seek(next);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, total, seek]);

  return { view, seek, paused: paused || reduce, setPaused, reduce };
}
