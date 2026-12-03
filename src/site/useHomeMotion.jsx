// Ported from the live site (starsoftware.co), chunk useHomeMotion-BdfPKcb1.js.
import { useState, useEffect, useLayoutEffect } from 'react';

const v = {
  arr: ["0 0 10 10", <path d="M3.5 2l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />],
  left: ["0 0 16 16", <path d="M13 8H3M7 4L3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />],
  right: ["0 0 16 16", <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />],
  expand: ["0 0 16 16", <path d="M9.5 3H13v3.5M13 3L9 7M6.5 13H3V9.5M3 13l4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />],
  plus: ["0 0 16 16", <path d="M8 3.5v9M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />],
  close: ["0 0 20 20", <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />],
  check: ["0 0 16 16", <path d="M3.5 8.4l2.9 2.9 6.1-6.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />],
  x: ["0 0 16 16", <path d="M4.5 4.5l7 7m0-7l-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />],
  alert: ["0 0 16 16", <path d="M8 4.2v4.6M8 11.3v.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />],
  play: ["0 0 16 16", <path d="M5 3.2v9.6L12.6 8z" fill="currentColor" />],
  doc: ["0 0 20 20", <path d="M5 2.5h7l3.5 3.5v11.5H5z M12 2.5V6h3.5 M7.5 10h5 M7.5 13h5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />],
  mail: ["0 0 20 20", <path d="M3 5h14v10.5H3z M3 5.5l7 5.5 7-5.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />],
  chat: ["0 0 20 20", <path d="M3.5 4h13v9h-7l-4 3.5V13h-2z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />],
  book: ["0 0 20 20", <path d="M3 4.5h5c1 0 2 .8 2 2V17c0-.8-.7-1.5-1.5-1.5H3z M17 4.5h-5c-1 0-2 .8-2 2V17c0-.8.7-1.5 1.5-1.5H17z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />],
  checkSquare: ["0 0 20 20", <><rect x="3" y="3" width="14" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M6.8 10.2l2.2 2.2 4.3-4.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></>],
  layers: ["0 0 20 20", <path d="M10 3l7 3.6-7 3.6-7-3.6z M3 10.2l7 3.6 7-3.6 M3 13.6l7 3.6 7-3.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />],
  route: ["0 0 20 20", <><circle cx="5" cy="5" r="2" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="15" cy="15" r="2" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M7 5h4.5a3 3 0 010 6h-3a3 3 0 000 6H13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>],
  shield: ["0 0 20 20", <path d="M10 2.5l6 2.5v4.5c0 3.8-2.5 6.7-6 8-3.5-1.3-6-4.2-6-8V5z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />],
  user: ["0 0 20 20", <><circle cx="10" cy="7" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M3.8 17c.8-3.2 3.3-5 6.2-5s5.4 1.8 6.2 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>],
  list: ["0 0 20 20", <path d="M7 5.5h10M7 10h10M7 14.5h10M3.5 5.5h.1M3.5 10h.1M3.5 14.5h.1" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />],
  trace: ["0 0 20 20", <><circle cx="5" cy="5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="15" cy="15" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M7 5h4a3 3 0 013 3v4.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2" /></>],
  clock: ["0 0 20 20", <><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M10 6v4.2l2.8 1.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></>],
  pulse: ["0 0 20 20", <path d="M2 10.5h3.5l2-5 3.5 9 2-4.5H18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />],
  upload: ["0 0 20 20", <path d="M10 13V4M6 7.5l4-4 4 4M4 13.5v2.5h12v-2.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />]
};
function IconSprite() {
  return <svg width="0" height="0" style={{
    position: "absolute"
  }} aria-hidden="true">{Object.entries(v).map(([r, [s, o]]) => <symbol key={r} id={`hp-i-${r}`} viewBox={s}>{o}</symbol>)}</svg>;
}
function Icon({
  name: r,
  className: s
}) {
  return <svg className={s} aria-hidden="true"><use href={`#hp-i-${r}`} /></svg>;
}
const x = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  const [r, s] = useState(() => typeof window < "u" && window.matchMedia(x).matches);
  return useEffect(() => {
    const o = window.matchMedia(x),
      i = () => s(o.matches);
    return o.addEventListener("change", i), () => o.removeEventListener("change", i);
  }, []), r;
}
function useMediaQuery(r) {
  const [s, o] = useState(() => typeof window < "u" && window.matchMedia(r).matches);
  return useEffect(() => {
    const i = window.matchMedia(r),
      n = () => o(i.matches);
    return n(), i.addEventListener("change", n), () => i.removeEventListener("change", n);
  }, [r]), s;
}
function useOnScreen(r, {
  threshold: s = .2,
  once: o = false
} = {}) {
  const [i, n] = useState(false);
  return useEffect(() => {
    const t = r.current;
    if (!t) return;
    if (!("IntersectionObserver" in window)) {
      n(true);
      return;
    }
    const c = new IntersectionObserver(([a]) => {
      a.isIntersecting ? (n(true), o && c.disconnect()) : o || n(false);
    }, {
      threshold: s
    });
    return c.observe(t), () => c.disconnect();
  }, [r, s, o]), i;
}
const m = ["on", "out", "flag", "shake", "dim", "ok"];
function useCycle(r, s, o, {
  fade: i = true
} = {}) {
  const n = useReducedMotion();
  useEffect(() => {
    const t = r.current;
    if (!t) return;
    const c = l => t.querySelector(`[data-k="${l}"]`),
      a = s(t);
    let u = [],
      h = false;
    const k = () => {
        u.forEach(clearTimeout), u = [];
      },
      j = () => m.forEach(l => t.querySelectorAll(`.${l}`).forEach(p => p.classList.remove(l)));
    if (n) {
      t.classList.add("instant"), j(), a.forEach(([, l]) => l(c, true));
      return;
    }
    const f = () => {
        k(), t.classList.add("instant"), j(), t.offsetWidth, t.classList.remove("instant"), i && (t.style.opacity = 1), a.forEach(([l, p]) => u.push(setTimeout(() => p(c, false), l))), i && u.push(setTimeout(() => {
          t.style.opacity = 0;
        }, o - 450)), u.push(setTimeout(f, o)), h = true;
      },
      L = () => {
        k(), h = false, t.style.opacity = 1;
      };
    if (i && (t.style.transition = "opacity .45s ease"), !("IntersectionObserver" in window)) return f(), k;
    const M = new IntersectionObserver(([l]) => {
      l.isIntersecting && !h ? f() : !l.isIntersecting && h && L();
    }, {
      threshold: .15
    });
    return M.observe(t), () => {
      M.disconnect(), k();
    };
  }, [n]);
}
function useFitScale(r, s, o, i = 1) {
  useLayoutEffect(() => {
    const n = r.current;
    if (!n) return;
    const t = () => {
      const a = n.clientWidth;
      if (!a) return;
      const u = +(n.dataset.h || o),
        h = Math.min(i, a / s);
      n.style.height = `${u * h}px`, n.firstElementChild.style.transform = `scale(${h})`;
    };
    t(), n.refit = t;
    const c = "ResizeObserver" in window ? new ResizeObserver(t) : null;
    return c == null || c.observe(n), window.addEventListener("resize", t), () => {
      c == null || c.disconnect(), window.removeEventListener("resize", t);
    };
  }, [r, s, o, i]);
}
export { Icon, useOnScreen, useFitScale, useCycle, useMediaQuery, IconSprite, useReducedMotion };
