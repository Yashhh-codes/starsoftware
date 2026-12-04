import { useEffect, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Counts 0..steps while `ref` is on screen, one step per `gap` ms (or per
// `gaps[i]`), holds on the last step for `hold` ms, then starts again.
// With reduced motion it rests on the last step.
export default function useLoop(ref, steps, { gap = 700, gaps, hold = 3200, threshold = 0.35 } = {}) {
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold });
  const [n, setN] = useState(reduce ? steps : 0);
  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const wait = n >= steps ? hold : n === 0 ? 500 : (gaps && gaps[n - 1]) || gap;
    const timer = setTimeout(() => setN((v) => (v >= steps ? 0 : v + 1)), wait);
    return () => clearTimeout(timer);
  }, [n, steps, gap, gaps, hold, reduce, onScreen]);
  return [n, setN];
}
