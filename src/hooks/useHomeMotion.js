import { useEffect, useLayoutEffect, useState } from 'react';

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

// True when the visitor has asked for less motion. Animations on the homepage
// check this and show their final state instead.
export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(() => typeof window !== 'undefined' && window.matchMedia(REDUCE_QUERY).matches);

  useEffect(() => {
    const query = window.matchMedia(REDUCE_QUERY);
    const onChange = () => setReduce(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return reduce;
}

// Whether a media query matches, kept up to date as the window changes.
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);

  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    onChange();
    list.addEventListener('change', onChange);
    return () => list.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

// Whether `ref`'s element is on screen. With `once`, it stays true after the
// first time, for reveal-on-scroll effects that shouldn't replay.
export function useInView(ref, { threshold = 0.2, once = false } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, once]);

  return inView;
}

// Classes a timeline adds while it plays; cleared before every loop.
const TIMELINE_CLASSES = ['on', 'out', 'flag', 'shake', 'dim', 'ok'];

// Plays a looping illustration while `ref`'s element is on screen. `build`
// returns [[ms, fn(q, instant)], ...], where q('key') finds [data-k="key"]
// inside the element. The scene fades out just before each loop restarts.
// With reduced motion every step is applied at once and nothing loops.
export function useTimeline(ref, build, length, { fade = true } = {}) {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const q = (key) => root.querySelector(`[data-k="${key}"]`);
    const events = build(root);
    let timers = [];
    let running = false;
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };
    const reset = () =>
      TIMELINE_CLASSES.forEach((c) => root.querySelectorAll(`.${c}`).forEach((el) => el.classList.remove(c)));

    if (reduce) {
      root.classList.add('instant');
      reset();
      events.forEach(([, fn]) => fn(q, true));
      return undefined;
    }

    const play = () => {
      clear();
      root.classList.add('instant');
      reset();
      void root.offsetWidth;
      root.classList.remove('instant');
      if (fade) root.style.opacity = 1;
      events.forEach(([at, fn]) => timers.push(setTimeout(() => fn(q, false), at)));
      if (fade) timers.push(setTimeout(() => { root.style.opacity = 0; }, length - 450));
      timers.push(setTimeout(play, length));
      running = true;
    };
    const stop = () => {
      clear();
      running = false;
      root.style.opacity = 1;
    };
    if (fade) root.style.transition = 'opacity .45s ease';

    if (!('IntersectionObserver' in window)) {
      play();
      return clear;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) play();
        else if (!entry.isIntersecting && running) stop();
      },
      { threshold: 0.15 }
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      clear();
    };
    // `build` and `length` describe a fixed scene, so the effect only reruns
    // when the motion preference changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
}

// Scales a fixed-size illustration (drawn at `width` x `height`) down to fit
// its container, never above `max`.
export function useFitScene(ref, width, height, max = 1) {
  useLayoutEffect(() => {
    const wrap = ref.current;
    if (!wrap) return undefined;
    const fit = () => {
      const available = wrap.clientWidth;
      if (!available) return;
      const h = +(wrap.dataset.h || height);
      const scale = Math.min(max, available / width);
      wrap.style.height = `${h * scale}px`;
      wrap.firstElementChild.style.transform = `scale(${scale})`;
    };
    fit();
    wrap.refit = fit;
    const observer = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    observer?.observe(wrap);
    window.addEventListener('resize', fit);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [ref, width, height, max]);
}
