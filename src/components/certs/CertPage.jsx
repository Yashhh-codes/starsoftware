import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { IconSprite } from '../home/Icon';
import { usePageMeta } from '../../utils/pageMeta';
import '../../pages/Home.css';
import '../../pages/CertPages.css';

// Shell for the MTR and COA pages: the homepage's styles (.home-page) plus
// their own (CertPages.css, scoped under .cert-page), the shared navbar and
// footer, and scrolling to a #section when the URL has one.
export default function CertPage({ title, className = '', children }) {
  const { hash } = useLocation();
  usePageMeta(title);
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className={`home-page cert-page${className ? ` ${className}` : ''}`}>
      <IconSprite />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
