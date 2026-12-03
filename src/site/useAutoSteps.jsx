// Ported from the live site (starsoftware.co), chunk useAutoSteps-Dk4PJIUG.js.
import { useState, useRef, useEffect, useCallback } from 'react';
import { usePrefersReducedMotion, useInView } from './useMotion';

function AutoStepsToggle({
  stopped: s,
  onToggle: n,
  className: o = ""
}) {
  return <button type="button" className={o} onClick={n} data-autoplay-toggle={true}><svg viewBox="0 0 16 16" aria-hidden="true">{s ? <path d="M5 3.2v9.6L12.6 8z" fill="currentColor" /> : <path d="M4.5 3h2.4v10H4.5zM9.1 3h2.4v10H9.1z" fill="currentColor" />}</svg><span>{s ? "Play steps" : "Pause steps"}</span></button>;
}
const H = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0
};
function LiveRegion({
  text: s
}) {
  return <p aria-live="polite" style={H}>{s}</p>;
}
function useAutoSteps(s, {
  count: n,
  setAt: o,
  holdMs: c = 8e3
}) {
  const b = usePrefersReducedMotion(),
    x = useInView(s, {
      threshold: .35
    }),
    y = M(),
    [l, d] = useState(false),
    [P, f] = useState(false),
    [T, u] = useState(false),
    [p, S] = useState(false),
    [E, j] = useState(""),
    i = useRef(null);
  useEffect(() => () => clearTimeout(i.current), []);
  const g = useCallback(() => {
      clearTimeout(i.current), u(true), i.current = setTimeout(() => u(false), c);
    }, [c]),
    w = useCallback((e, a) => {
      o(e), a && j(a), g();
    }, [o, g]),
    C = useCallback(() => o(e => (e + 1) % n), [o, n]),
    h = !b;
  return {
    auto: h,
    running: h && x && y && !l && !P && !T && !p,
    stopped: p,
    toggle: () => S(e => !e),
    pick: w,
    said: E,
    hoverProps: {
      onPointerMove: e => {
        e.pointerType === "mouse" && !l && d(true);
      },
      onPointerLeave: e => {
        e.pointerType === "mouse" && (d(false), clearTimeout(i.current), u(false));
      }
    },
    focusProps: {
      onFocus: e => {
        var v, m;
        const a = (m = (v = e.target).matches) == null ? void 0 : m.call(v, ":focus-visible");
        f(!!a && !e.target.closest("[data-autoplay-toggle]"));
      },
      onBlur: e => {
        e.currentTarget.contains(e.relatedTarget) || f(false);
      }
    },
    onProgressEnd: e => {
      e.target === e.currentTarget && C();
    }
  };
}
function M() {
  const [s, n] = useState(() => typeof document > "u" || !document.hidden);
  return useEffect(() => {
    const o = () => n(!document.hidden);
    return document.addEventListener("visibilitychange", o), () => document.removeEventListener("visibilitychange", o);
  }, []), s;
}
export { AutoStepsToggle, LiveRegion, useAutoSteps };
