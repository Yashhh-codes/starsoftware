import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import './FloatingTalk.css';
import { CHAT_MODE, chatForVisitor, savedChat, saveChatState } from '../data/chat';

// The chat window, and HubSpot's chat in it, load only when someone opens it.
const LiveChat = lazy(() => import('./LiveChat'));

// "Talk to us" (client, Nov 20): one floating button on every page, in place
// of the industry pages' own "Book a demo" pill. It appears once the visitor
// has scrolled past the first screen, and steps aside while the footer (which
// has its own call to action and links) is on screen. Not on the contact page.
//
// On phones it is a small round button that shows only while the visitor
// scrolls back up, so it never sits over text being read (Yash, Dec 4: it
// covered headings).
//
// Where the live chat is on (CHAT_MODE in src/data/chat.js), a star icon takes
// this place and opens it; "Talk to us" is still in the navbar. The icon stays
// a link to the contact page underneath, for a visitor whose browser can't
// load the chat or who opens it in a new tab. Once a conversation has started
// the icon stays on screen (on phones, when a reply is waiting).
const HIDDEN_ON = ['/contact/'];
const PHONE = '(max-width: 640px)';

export default function FloatingTalk() {
  const { pathname } = useLocation();
  const here = pathname.replace(/\/+$/, '');
  const hiddenHere = HIDDEN_ON.map((p) => p.replace(/\/+$/, '')).some((p) => here === p || here.startsWith(`${p}/`));
  const [show, setShow] = useState(false);
  const [chatOn, setChatOn] = useState(CHAT_MODE === 'on');
  // The chat window: null until it is first opened, then "open" or "min".
  const [chat, setChat] = useState(null);
  const [started, setStarted] = useState(false);
  const [unread, setUnread] = useState(0);
  const button = useRef(null);
  // A conversation under way comes back after a reload.
  useEffect(() => {
    if (CHAT_MODE === 'off' || !chatForVisitor()) return;
    setChatOn(true);
    const saved = savedChat();
    if (!saved) return;
    setStarted(true);
    setChat(saved === 'open' ? 'open' : 'min');
  }, []);
  useEffect(() => {
    if (chat) saveChatState(started ? chat : '');
  }, [chat, started]);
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

  const openChat = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button) return;
    event.preventDefault();
    setUnread(0);
    setChat('open');
  };
  const failed = useRef(false);
  const closeChat = () => {
    // A chat that couldn't load starts afresh next time.
    setChat(failed.current ? null : 'min');
    failed.current = false;
    // Back to where the keyboard was, once the button can be reached again.
    requestAnimationFrame(() => button.current?.focus({ preventScroll: true }));
  };
  const onChatEvent = (type, count) => {
    if (type === 'ready' || type === 'failed') failed.current = type === 'failed';
    if (type === 'started') setStarted(true);
    if (type === 'ended') setStarted(false);
    if (type === 'unread') setUnread(count);
  };

  if (hiddenHere && !chat) return null;

  const open = chat === 'open';
  const waiting = unread > 0 && !open;
  const on = !open && ((show && !hiddenHere) || waiting);

  return (
    <>
      {chat && (
        <ChatBoundary>
          <Suspense fallback={null}>
            <LiveChat open={open} onClose={closeChat} onEvent={onChatEvent} />
          </Suspense>
        </ChatBoundary>
      )}
      <div className={`ftalk${on ? ' is-on' : ''}${started && !open ? ' is-kept' : ''}`}>
        {chatOn ? (
          <Link className="ftalk-chat" to="/contact/" ref={button} onClick={openChat}>
            <span className="ftalk-tip">Chat with us</span>
            <span className="ftalk-mark"><img src="/home/img/logo-star-white.png" alt="" width="38" height="29" /></span>
            {waiting && (
              <span className="ftalk-count">
                {unread > 9 ? '9+' : unread}
                <span className="ftalk-sr">{unread === 1 ? ' new reply' : ' new replies'}</span>
              </span>
            )}
          </Link>
        ) : (
          <Link className="ftalk-btn" to="/contact/">
            <MessageCircle size={18} strokeWidth={2.2} aria-hidden="true" />
            <span className="ftalk-label">Talk to us</span>
          </Link>
        )}
      </div>
    </>
  );
}

// If the chat's code can't load (lost connection, very old browser), the
// visitor goes to the contact page instead of a broken window.
class ChatBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    window.location.assign('/contact/');
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
