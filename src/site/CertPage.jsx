// Ported from the live site (starsoftware.co), chunk CertPage-BSquptNM.js.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePageMeta } from './core';
import { Navbar, Footer } from './Footer';
import { IconSprite } from './useHomeMotion';

function CertPage({
  title: s,
  className: t = "",
  children: o
}) {
  const {
    hash: r
  } = useLocation();
  return usePageMeta(s), useEffect(() => {
    if (!r) return;
    const n = requestAnimationFrame(() => {
      var a;
      return (a = document.getElementById(r.slice(1))) == null ? void 0 : a.scrollIntoView();
    });
    return () => cancelAnimationFrame(n);
  }, [r]), <div className={`home-page cert-page${t ? ` ${t}` : ""}`}><IconSprite /><Navbar /><main>{o}</main><Footer /></div>;
}
export { CertPage };
