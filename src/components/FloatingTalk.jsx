import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import './FloatingTalk.css';

// "Talk to us" (client, Nov 20): one floating button on every page, in place
// of the industry pages' own "Book a demo" pill. It appears once the visitor
// has scrolled past the first screen, and steps aside while the footer (which
// has its own call to action and links) is on screen. Not on the contact page.
//
// On phones it is a small round button that shows only while the visitor
// scrolls back up, so it never sits over text being read (Yash, Dec 4: it
// covered headings).
const HIDDEN_ON = ['/contact/'];
const PHONE = '(max-width: 640px)';

export default function FloatingTalk() {
  const { pathname } = useLocation();
  const here = pathname.replace(/\/+$/, '');
  const hiddenHere = HIDDEN_ON.map((p) => p.replace(/\/+$/, '')).some((p) => here === p || here.startsWith(`${p}/`));
  const [show, setShow] = useState(false);
  const lastY = useRef(0);
  const goingUp = useRef(false);

  useEffect(() => {
    if (hiddenHere) return undefined;
    let frame = 0;
    lastY.current = window.scrollY;
    goingUp.current = false;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      // Small moves (and the address bar sliding) don't change direction.
      if (y < lastY.current - 8) goingUp.current = true;
      else if (y > lastY.current + 8) goingUp.current = false;
      if (Math.abs(y - lastY.current) > 8) lastY.current = y;
      const past = y > vh * 0.9;
      // Looked up each time: pages load lazily, so the footer can arrive later.
      const footer = document.querySelector('footer');
      const footerIn = footer ? footer.getBoundingClientRect().top < vh : false;
      const phone = window.matchMedia(PHONE).matches;
      setShow(past && !footerIn && (!phone || goingUp.current));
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
      <Link className="ftalk-btn" to="/contact/">
        <MessageCircle size={18} strokeWidth={2.2} aria-hidden="true" />
        <span className="ftalk-label">Talk to us</span>
      </Link>
    </div>
  );
}
