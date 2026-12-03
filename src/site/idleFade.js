// Ported from the live site (starsoftware.co), chunk idleFade-DbvwI4jQ.js.
import { useEffect } from 'react';

const w = 1200;
function idleFade(e) {
  if (!e || typeof window > "u") return () => {};
  let i = 0,
    n = false;
  const o = () => e.classList.remove("nav-idle"),
    t = () => {
      window.clearTimeout(i), o(), i = window.setTimeout(() => {
        n || e.contains(document.activeElement) || e.classList.add("nav-idle");
      }, w);
    },
    d = () => {
      n = true, o();
    },
    c = () => {
      n = false, t();
    };
  e.setAttribute("data-idle-fade", "");
  const u = [[window, "mousemove"], [window, "wheel"], [window, "scroll"], [window, "keydown"], [window, "touchstart"], [window, "pointerdown"]];
  return u.forEach(([r, s]) => r.addEventListener(s, t, {
    passive: true
  })), e.addEventListener("pointerenter", d), e.addEventListener("pointerleave", c), e.addEventListener("focusin", o), e.addEventListener("focusout", t), t(), () => {
    window.clearTimeout(i), u.forEach(([r, s]) => r.removeEventListener(s, t)), e.removeEventListener("pointerenter", d), e.removeEventListener("pointerleave", c), e.removeEventListener("focusin", o), e.removeEventListener("focusout", t), e.classList.remove("nav-idle"), e.removeAttribute("data-idle-fade");
  };
}
function useIdleFade(e) {
  useEffect(() => idleFade(e.current), [e]);
}
export { idleFade, useIdleFade };
