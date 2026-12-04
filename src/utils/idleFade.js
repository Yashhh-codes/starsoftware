import { useEffect } from 'react';

// Section navs fade while the reader rests (client, Nov 25; the same
// behaviour as the Star team's pages). With a mouse: the nav fades after a
// short pause and comes back as soon as the mouse moves, the page scrolls or
// a key is pressed. On touch screens: it shows while the page scrolls or is
// tapped and fades after the same pause. It never fades while the pointer
// is over it or one of its links has keyboard focus. The look is in
// index.css ([data-idle-fade]); this only sets and clears the class.
const IDLE_MS = 1200;

export function idleFade(nav) {
  if (!nav || typeof window === 'undefined') return () => {};
  let timer = 0;
  let over = false;

  const show = () => nav.classList.remove('nav-idle');
  const arm = () => {
    window.clearTimeout(timer);
    show();
    timer = window.setTimeout(() => {
      if (over || nav.contains(document.activeElement)) return;
      nav.classList.add('nav-idle');
    }, IDLE_MS);
  };
  const enter = () => { over = true; show(); };
  const leave = () => { over = false; arm(); };

  nav.setAttribute('data-idle-fade', '');
  const on = [
    [window, 'mousemove'], [window, 'wheel'], [window, 'scroll'], [window, 'keydown'],
    [window, 'touchstart'], [window, 'pointerdown'],
  ];
  on.forEach(([target, type]) => target.addEventListener(type, arm, { passive: true }));
  nav.addEventListener('pointerenter', enter);
  nav.addEventListener('pointerleave', leave);
  nav.addEventListener('focusin', show);
  nav.addEventListener('focusout', arm);
  arm();

  return () => {
    window.clearTimeout(timer);
    on.forEach(([target, type]) => target.removeEventListener(type, arm));
    nav.removeEventListener('pointerenter', enter);
    nav.removeEventListener('pointerleave', leave);
    nav.removeEventListener('focusin', show);
    nav.removeEventListener('focusout', arm);
    nav.classList.remove('nav-idle');
    nav.removeAttribute('data-idle-fade');
  };
}

// The same for a nav rendered by React: pass a ref to the <nav>.
export function useIdleFade(ref) {
  useEffect(() => idleFade(ref.current), [ref]);
}
