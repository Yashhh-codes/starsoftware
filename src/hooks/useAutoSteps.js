import { useCallback, useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from './useMotion';

// Plays a step-by-step section by itself, like a GIF: while it is on screen
// and the tab is visible, each step shows for a while, then the next, and
// after the last it starts again. The timing lives in CSS: the active step
// draws a progress bar (an element whose animation lasts the step's
// duration), and the end of that animation moves on, so a pause freezes the
// bar where it is and the step carries on from there.
//
// It holds still while the mouse is over the steps or their panel, while a
// keyboard user is inside the section, for `holdMs` after a click or tap,
// and for good once the visitor presses the pause button (until they press
// play). With reduced motion it never plays; clicking still works.
//
// Only the visitor's own picks are announced (`said`), not the autoplay,
// so screen readers aren't talked over every few seconds.
export function useAutoSteps(ref, { count, setAt, holdMs = 8000 }) {
  const reduce = usePrefersReducedMotion();
  const inView = useInView(ref, { threshold: 0.35 });
  const visible = usePageVisible();
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [said, setSaid] = useState('');
  const holdTimer = useRef(null);

  useEffect(() => () => clearTimeout(holdTimer.current), []);

  const hold = useCallback(() => {
    clearTimeout(holdTimer.current);
    setHeld(true);
    holdTimer.current = setTimeout(() => setHeld(false), holdMs);
  }, [holdMs]);

  // The visitor picked step `i` (click, tap, arrow key, prev/next).
  const pick = useCallback((i, announce) => {
    setAt(i);
    if (announce) setSaid(announce);
    hold();
  }, [setAt, hold]);

  const next = useCallback(() => setAt((v) => (v + 1) % count), [setAt, count]);

  const auto = !reduce;
  const running = auto && inView && visible && !hover && !focused && !held && !stopped;

  // Spread on the area that pauses on hover (the steps and their panel).
  // Hover counts only once the mouse actually moves there, so a cursor
  // resting where the page scrolls past doesn't stop the play.
  const hoverProps = {
    onPointerMove: (e) => { if (e.pointerType === 'mouse' && !hover) setHover(true); },
    onPointerLeave: (e) => {
      if (e.pointerType !== 'mouse') return;
      setHover(false);
      clearTimeout(holdTimer.current);
      setHeld(false);
    },
  };

  // Spread on the section: keyboard focus inside pauses it (but not focus
  // on the pause/play button itself, so "play" plays straight away).
  const focusProps = {
    onFocus: (e) => {
      const keyboard = e.target.matches?.(':focus-visible');
      setFocused(Boolean(keyboard) && !e.target.closest('[data-autoplay-toggle]'));
    },
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
    },
  };

  // The progress bar of the active step: give it a `key` of the step so it
  // restarts, and this handler so its animation's end moves on.
  const onProgressEnd = (e) => {
    if (e.target === e.currentTarget) next();
  };

  const toggle = () => setStopped((v) => !v);

  return { auto, running, stopped, toggle, pick, said, hoverProps, focusProps, onProgressEnd };
}

function usePageVisible() {
  const [visible, setVisible] = useState(() => typeof document === 'undefined' || !document.hidden);
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);
  return visible;
}
