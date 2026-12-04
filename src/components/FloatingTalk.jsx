import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import './FloatingTalk.css';

// "Talk to us" (client, Nov 20): one floating button on every page, in place
// of the industry pages' own "Book a demo" pill. It appears once the visitor
// has scrolled past the first screen, and steps aside while the footer (which
// has its own call to action and links) is on screen. Not on the contact page.
const HIDDEN_ON = ['/contact'];

export default function FloatingTalk() {
  const { pathname } = useLocation();
  const hiddenHere = HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (hiddenHere) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const past = window.scrollY > vh * 0.9;
      // Looked up each time: pages load lazily, so the footer can arrive later.
      const footer = document.querySelector('footer');
      const footerIn = footer ? footer.getBoundingClientRect().top < vh : false;
      setShow(past && !footerIn);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [hiddenHere, pathname]);

  if (hiddenHere) return null;

  return (
    <div className={`ftalk${show ? ' is-on' : ''}`}>
      <Link className="ftalk-btn" to="/contact">
        <MessageCircle size={18} strokeWidth={2.2} aria-hidden="true" />
        Talk to us
      </Link>
    </div>
  );
}
