// Ported from the live site (starsoftware.co), chunk useMotion-C9zHDUus.js.
import { useState, useEffect, useRef } from 'react';

const v = "(prefers-reduced-motion: reduce)";
function usePrefersReducedMotion() {
  const [r, i] = useState(() => typeof window < "u" && window.matchMedia ? window.matchMedia(v).matches : false);
  return useEffect(() => {
    if (!window.matchMedia) return;
    const t = window.matchMedia(v),
      n = () => i(t.matches);
    return t.addEventListener("change", n), () => t.removeEventListener("change", n);
  }, []), r;
}
const b = Array.from({
  length: 11
}, (r, i) => i / 10);
function useInView(r, {
  threshold: i = .25,
  rootMargin: t = "0px",
  once: n = false
} = {}) {
  const [a, s] = useState(false);
  return useEffect(() => {
    const o = r.current;
    if (!o) return;
    if (!("IntersectionObserver" in window)) {
      s(true);
      return;
    }
    const d = new IntersectionObserver(([u]) => {
      const f = u.boundingClientRect.height,
        l = u.rootBounds && f ? u.rootBounds.height / f * .9 : 1;
      u.isIntersecting && u.intersectionRatio >= Math.min(i, l) ? (s(true), n && d.disconnect()) : n || s(false);
    }, {
      threshold: b,
      rootMargin: t
    });
    return d.observe(o), () => d.disconnect();
  }, [r, i, t, n]), a;
}
function w() {
  const [r, i] = useState(() => typeof document > "u" || !document.hidden);
  return useEffect(() => {
    const t = () => i(!document.hidden);
    return document.addEventListener("visibilitychange", t), () => document.removeEventListener("visibilitychange", t);
  }, []), r;
}
function useReveal(r, i) {
  useEffect(() => {
    const t = r.current;
    if (!t) return;
    const n = [...t.querySelectorAll("[data-reveal]:not([data-in])")];
    if (!("IntersectionObserver" in window)) {
      n.forEach(e => e.setAttribute("data-in", ""));
      return;
    }
    const a = e => {
        e.setAttribute("data-in", ""), s.unobserve(e);
      },
      s = new IntersectionObserver(e => {
        for (const h of e) h.isIntersecting && a(h.target);
      }, {
        threshold: .12,
        rootMargin: "0px 0px -6% 0px"
      });
    n.forEach(e => s.observe(e));
    let o = 0;
    const d = () => {
        o = 0;
        for (const e of n) !e.hasAttribute("data-in") && e.getBoundingClientRect().bottom <= 0 && a(e);
      },
      u = () => {
        o || (o = requestAnimationFrame(d));
      };
    window.addEventListener("scroll", u, {
      passive: true
    });
    const f = e => {
        e.hasAttribute("data-in") || n.includes(e) || (n.push(e), s.observe(e));
      },
      l = new MutationObserver(e => {
        for (const h of e) h.addedNodes.forEach(m => {
          m.nodeType === 1 && (m.matches("[data-reveal]") && f(m), m.querySelectorAll("[data-reveal]").forEach(f));
        });
      });
    return l.observe(t, {
      childList: true,
      subtree: true
    }), () => {
      s.disconnect(), l.disconnect(), window.removeEventListener("scroll", u), o && cancelAnimationFrame(o);
    };
  }, [r, i]);
}
function useStepper(r, i) {
  const [t, n] = useState(0),
    a = w(),
    s = useRef(null);
  return useEffect(() => {
    if (!(!i || !a)) return s.current = setTimeout(() => n(o => (o + 1) % r.length), r[t]), () => clearTimeout(s.current);
  }, [t, i, a, r]), [t, n];
}
export { useReveal, useInView, useStepper, usePrefersReducedMotion };
