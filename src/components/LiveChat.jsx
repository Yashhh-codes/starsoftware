import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { chatWindowUrl } from '../data/chat';
import { CONTACT_EMAIL, CONTACT_URL } from '../data/demo';
import './LiveChat.css';

// The live chat's window: our own frame and heading around HubSpot's chat,
// which runs in a page of its own (public/live-chat/, which says why).
// Closing it only hides it, so a reply can still arrive; FloatingTalk.jsx
// keeps it mounted and shows the count on the star icon.
const PHONE = '(max-width: 640px)';

export default function LiveChat({ open, onClose, onEvent }) {
  const [status, setStatus] = useState('loading');
  const [src, setSrc] = useState(chatWindowUrl);
  const [attempt, setAttempt] = useState(0);
  const panel = useRef(null);
  const frame = useRef(null);
  const handlers = useRef({});
  handlers.current = { onClose, onEvent };

  useEffect(() => {
    const onMessage = (event) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.from !== 'star-live-chat') return;
      const { type, count } = event.data;
      if (type === 'ready' || type === 'failed') setStatus(type);
      if (type === 'close') handlers.current.onClose();
      else handlers.current.onEvent(type, count);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Tells the chat's page whether it is on screen.
  useEffect(() => {
    frame.current?.contentWindow?.postMessage({ from: 'star-site', open }, window.location.origin);
  }, [open, status]);

  useEffect(() => {
    if (!open) return undefined;
    panel.current?.focus({ preventScroll: true });
    // On phones the chat covers the screen: the page behind stays still, and
    // the window follows the space the on-screen keyboard leaves.
    const root = document.documentElement;
    const phone = window.matchMedia(PHONE);
    const vv = window.visualViewport;
    const fit = () => {
      root.classList.toggle('lc-open', phone.matches);
      if (!vv || !panel.current) return;
      panel.current.style.setProperty('--lc-vh', `${Math.round(vv.height)}px`);
      panel.current.style.setProperty('--lc-top', `${Math.round(vv.offsetTop)}px`);
    };
    fit();
    window.addEventListener('resize', fit);
    vv?.addEventListener('resize', fit);
    vv?.addEventListener('scroll', fit);
    return () => {
      root.classList.remove('lc-open');
      window.removeEventListener('resize', fit);
      vv?.removeEventListener('resize', fit);
      vv?.removeEventListener('scroll', fit);
    };
  }, [open]);

  const retry = () => {
    setStatus('loading');
    setSrc(chatWindowUrl());
    setAttempt((n) => n + 1);
    panel.current?.focus({ preventScroll: true });
  };

  return (
    <section
      className={`lc${open ? '' : ' is-min'}`}
      role="dialog"
      aria-label="Live chat with Star Software"
      tabIndex={-1}
      ref={panel}
      onKeyDown={(event) => { if (event.key === 'Escape') onClose(); }}
    >
      <header className="lc-head">
        <span className="lc-logo"><img src="/home/img/logo-star-white.png" alt="" width="26" height="20" /></span>
        <p className="lc-who">
          <b>Star Software</b>
          <span>Chat with our team</span>
        </p>
        <button type="button" className="lc-close" onClick={onClose} aria-label="Close the chat">
          <X size={20} strokeWidth={2} aria-hidden="true" />
        </button>
      </header>
      <div className="lc-body">
        {status === 'failed' ? (
          <div className="lc-note" role="status">
            <p className="lc-note-title">The chat didn’t open</p>
            <p>Send us a message instead and our team will get back to you.</p>
            <Link className="lc-main" to={CONTACT_URL} onClick={onClose}>Talk to us</Link>
            <p className="lc-more">
              <button type="button" onClick={retry}>Try the chat again</button>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
          </div>
        ) : (
          <>
            {status === 'loading' && (
              <div className="lc-wait" role="status">
                <span aria-hidden="true" />
                Opening the chat
              </div>
            )}
            <iframe key={attempt} ref={frame} className={status === 'ready' ? 'is-ready' : ''} src={src} title="Live chat" />
          </>
        )}
      </div>
    </section>
  );
}
