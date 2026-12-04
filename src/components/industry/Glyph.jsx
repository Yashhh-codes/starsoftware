import React from 'react';

// Line glyphs for the Star team's feature and problem cards. Their pages
// marked each card with an emoji; here each emoji maps to a drawn glyph in
// the site's line style, so the cards read as one set on every system.

const P = {
  ruler: 'M3 14.5L14.5 3l2.5 2.5L5.5 17z M6.5 11.5l1.6 1.6 M8.8 9.2l1.2 1.2 M11 7l1.6 1.6',
  book: 'M4 3.5h9.5a2 2 0 012 2v11H6a2 2 0 01-2-2z M4 14.5a2 2 0 012-2h9.5 M7.5 7h5',
  list: 'M5 3.5h10v13H5z M8 3.5V2.5h4v1 M7.5 8h5 M7.5 11h5 M7.5 14h3',
  loop: 'M15.5 8A6 6 0 004.6 6.2 M4.5 3v3.4h3.4 M4.5 12a6 6 0 0010.9 1.8 M15.5 17v-3.4h-3.4',
  scale: 'M10 3v14 M6 17h8 M4 6h12 M4 6l-2 5h4z M16 6l-2 5h4z',
  flag: 'M4.5 17V3 M4.5 3.5h10l-2 3.2 2 3.3h-10',
  factory: 'M2.5 17V8l4 2.5V8l4 2.5V8l4 2.5V3.5h3V17z M6 14h2 M10 14h2',
  question: 'M7.3 7.4a2.8 2.8 0 115 1.7c-.8.8-2.3 1.4-2.3 3 M10 15.2v.1',
  worker: 'M5.5 9a4.5 4.5 0 019 0 M4 9h12 M10 4.5V6 M6 17c.6-2.6 2.1-4 4-4s3.4 1.4 4 4',
  alert: 'M10 3l7.5 13.5h-15z M10 8.2v3.6 M10 14v.1',
  shuffle: 'M3 6h3.5c3 0 4 8 7 8H17 M3 14h3.5c1.3 0 2.2-1.5 3-3.2 M13.5 6H17 M15 4l2 2-2 2 M15 12l2 2-2 2',
  flask: 'M8 3h4 M8.7 3v5L4 16a1 1 0 00.9 1.5h10.2A1 1 0 0016 16l-4.7-8V3 M6 13h8',
  truck: 'M2.5 5.5h9v8h-9z M11.5 8.5h3.5l2.5 3v2h-6 M5.5 15.5a1.5 1.5 0 100-.1 M14.5 15.5a1.5 1.5 0 100-.1',
  target: 'M10 17a7 7 0 110-14 7 7 0 010 14z M10 13.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7z M10 10.1v-.2',
  receipt: 'M5 2.5h10v15l-2-1.3-1.7 1.3-1.3-1.3-1.3 1.3L7 16.2l-2 1.3z M7.5 6.5h5 M7.5 9.5h5 M7.5 12.5h3',
  bolt: 'M7 3h6l1.5 3-1.5 3H7L5.5 6z M8.5 9v8 M11.5 9v8 M8.5 12h3 M8.5 15h3',
  trend: 'M3 15l4.5-4.5 3 3L17 7 M13 7h4v4',
  trendDown: 'M3 6l4.5 4.5 3-3L17 14 M13 14h4v-4',
  dollar: 'M13.5 6.5c-.5-1.3-1.8-2-3.5-2-2 0-3.4 1-3.4 2.6 0 3.6 7 1.8 7 5.6 0 1.6-1.5 2.8-3.6 2.8-1.8 0-3.2-.8-3.7-2.2 M10 3v14',
  check: 'M3.5 3.5h13v13h-13z M6.8 10.2l2.2 2.2 4.3-4.6',
  link: 'M8.5 11.5a3 3 0 004.2 0l2.6-2.6a3 3 0 00-4.2-4.2l-1 1 M11.5 8.5a3 3 0 00-4.2 0l-2.6 2.6a3 3 0 004.2 4.2l1-1',
  books: 'M3.5 3.5h3v13h-3z M6.5 3.5h3v13h-3z M10.5 4.5l2.8-.8 3.3 12-2.8.8z',
  mail: 'M3 5h14v10.5H3z M3 5.5l7 5.5 7-5.5',
  clock: 'M10 17a7 7 0 110-14 7 7 0 010 14z M10 6v4.2l2.8 1.8',
  doc: 'M5 2.5h7l3.5 3.5v11.5H5z M12 2.5V6h3.5 M7.5 10h5 M7.5 13h5',
  globe: 'M10 17a7 7 0 110-14 7 7 0 010 14z M3 10h14 M10 3c-2.2 2-2.2 12 0 14 M10 3c2.2 2 2.2 12 0 14',
  microscope: 'M8 3l3 1.5-2.5 5L5.5 8z M7 9.5l3.5 1.8 M4 17h12 M12 17a4.5 4.5 0 00-1.5-8',
  germ: 'M10 14a4 4 0 110-8 4 4 0 010 8z M10 6V3 M10 17v-3 M6 10H3 M17 10h-3 M7.2 7.2L5 5 M15 15l-2.2-2.2 M12.8 7.2L15 5 M5 15l2.2-2.2',
  handshake: 'M2.5 8l3-2.5 4 1.5 3-1.5 5 2.5 M2.5 8v5l2.5 1 M17.5 8v5l-3 1.5 M7.5 10l3 2.5c.8.7 2 0 1.6-1L10 9 M5 14l3 2.5 M8 13l3 2.5',
  leaf: 'M4 16C4 9 8.5 4 16.5 3.5 16 11.5 11 16 4 16z M4 16l6.5-6.5',
  dish: 'M2.5 11c0 2.5 3.4 4.5 7.5 4.5s7.5-2 7.5-4.5 M2.5 11c0-1.5 3.4-2.7 7.5-2.7s7.5 1.2 7.5 2.7 M7 10.5h.1 M11 9.8h.1 M9.5 12h.1',
  hourglass: 'M5.5 3h9 M5.5 17h9 M6.5 3c0 4 7 4 7 7s-7 3-7 7 M13.5 3c0 4-7 4-7 7s7 3 7 7',
  user: 'M10 10a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4z M3.8 17c.8-3.2 3.3-5 6.2-5s5.4 1.8 6.2 5',
  cloud: 'M6 15.5a3.5 3.5 0 01-.4-7 4.5 4.5 0 018.7-.8A3.8 3.8 0 0114.5 15.5z',
  plug: 'M7 3v4 M13 3v4 M5 7h10v3a5 5 0 01-10 0z M10 15v2.5',
  pen: 'M4 16l1-4 8.5-8.5 3 3L8 15z M11.5 5.5l3 3 M4 16h12',
  shield: 'M10 2.5l6 2.5v4.5c0 3.8-2.5 6.7-6 8-3.5-1.3-6-4.2-6-8V5z M7.3 10l1.9 1.9 3.6-3.8',
  lock: 'M5 9h10v8H5z M7 9V6.5a3 3 0 016 0V9 M10 12.2v2',
  box: 'M10 2.5l7 3.5v8l-7 3.5L3 14V6z M3 6l7 3.5L17 6 M10 9.5v8',
  hash: 'M8 3l-1.5 14 M13.5 3L12 17 M4 7.5h13 M3 12.5h13',
  pin: 'M10 17.5s-5.5-5.4-5.5-9.5a5.5 5.5 0 0111 0c0 4.1-5.5 9.5-5.5 9.5z M10 10a2 2 0 100-4 2 2 0 000 4z',
  send: 'M3 9.5L17 3l-5 14-2.7-5.8z M9.3 11.2L17 3',
  back: 'M8 4L4 8l4 4 M4 8h8.5a4.5 4.5 0 010 9H9',
  cow: 'M5 6.5h10v6.5a3 3 0 01-3 3H8a3 3 0 01-3-3z M5 6.5L3 4.5 M15 6.5l2-2 M8 12.5h.1 M12 12.5h.1 M8 3.5v3 M12 3.5v3',
};

const MAP = {
  '📐': 'ruler', '📘': 'book', '📋': 'list', '🔁': 'loop', '⚖️': 'scale', '⚖': 'scale', '🇺🇸': 'flag', '🏭': 'factory',
  '❓': 'question', '🧑‍🏭': 'worker', '👷': 'worker', '⚠️': 'alert', '🔀': 'shuffle', '🧪': 'flask', '⚗️': 'flask',
  '🚚': 'truck', '🎯': 'target', '🧾': 'receipt', '🔩': 'bolt', '📈': 'trend', '📉': 'trendDown', '$': 'dollar', '💲': 'dollar',
  '✅': 'check', '🔗': 'link', '📚': 'books', '✉': 'mail', '📨': 'send', '⏱': 'clock', '📄': 'doc', '📝': 'pen', '✍️': 'pen',
  '🌍': 'globe', '📖': 'book', '🔬': 'microscope', '🦠': 'germ', '🤝': 'handshake', '🐄': 'cow', '🧫': 'dish', '⏳': 'hourglass',
  '👤': 'user', '📏': 'ruler', '☁️': 'cloud', '🔌': 'plug', '🛡️': 'shield', '🔒': 'lock', '📦': 'box', '🔢': 'hash',
  '📍': 'pin', '↩️': 'back',
};

export default function Glyph({ emoji, className = 'ix-glyph' }) {
  const d = P[MAP[emoji]] || P.doc;
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
