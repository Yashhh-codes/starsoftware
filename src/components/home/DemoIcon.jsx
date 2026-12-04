import React from 'react';

// Line icons used inside the two product demos (order automation and workflow
// studio). Drawn on a 20 x 20 grid with the current text colour.
const PATHS = {
  sparkle: 'M10 2.5l1.6 4.6 4.6 1.6-4.6 1.6L10 15l-1.6-4.7L3.8 8.7l4.6-1.6z',
  mail: 'M3 5h14v10.5H3z M3 5.5l7 5.5 7-5.5',
  tag: 'M3 3.5h6.5l7.5 7.5-6 6-7.5-7.5z M6.6 6.6h.1',
  history: 'M3.5 10a6.5 6.5 0 1 0 2-4.7 M3.5 3.5v3h3 M10 6.5v3.8l2.6 1.6',
  box: 'M10 2.8l6.5 3.4v7.6L10 17.2l-6.5-3.4V6.2z M3.5 6.2L10 9.6l6.5-3.4 M10 9.6v7.6',
  card: 'M2.8 5h14.4v10H2.8z M2.8 8.3h14.4 M5.5 12.3h3',
  scale: 'M10 3v14 M6 17h8 M4 6.5h12 M4 6.5L2 11h4z M16 6.5L14 11h4z M10 3.5h.1',
  userCheck: 'M8 9.2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2.8 16.5c.6-3 2.7-4.6 5.2-4.6 1.2 0 2.3.3 3.2 1 M12.5 14.5l1.6 1.6 3.2-3.4',
  percent: 'M15 5L5 15 M6 7.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z M14 15.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z',
  doc: 'M5 2.5h7l3.5 3.5v11.5H5z M12 2.5V6h3.5 M7.5 10h5 M7.5 13h5',
  swap: 'M4 7h12l-3-3 M16 13H4l3 3',
  flame: 'M10 17.2c3 0 5-2 5-4.8 0-3.3-2.6-5-3.5-8.4-1.9 1.3-2.4 3.4-2.2 5-1-.6-1.7-1.6-1.9-2.6C6 7.8 5 9.7 5 12.4c0 2.8 2 4.8 5 4.8z',
  layers: 'M10 3l7 3.6-7 3.6-7-3.6z M3 10.2l7 3.6 7-3.6 M3 13.6l7 3.6 7-3.6',
  copy: 'M7 7h10v10H7z M4 13V3.5h9.5',
  cycle: 'M16 10a6 6 0 1 1-1.8-4.3 M16 3.5v3.3h-3.3 M7.8 10.2l1.6 1.6 3-3.2',
  shield: 'M10 2.5l6 2.5v4.5c0 3.8-2.5 6.7-6 8-3.5-1.3-6-4.2-6-8V5z M7.4 10l1.8 1.8 3.4-3.6',
  truck: 'M2.5 5.5h9.5v8H2.5z M12 8.5h3l2.5 3v2H12 M5.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M14.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  check: 'M4.5 10.4l3.6 3.6 7.4-8',
  x: 'M5.5 5.5l9 9m0-9l-9 9',
  alert: 'M10 5v6 M10 14.4v.2',
  info: 'M10 9v5.5 M10 5.8v.2',
  arrow: 'M4 10h12 M11.5 5.5L16 10l-4.5 4.5',
  back: 'M16 10H4 M8.5 5.5L4 10l4.5 4.5',
  search: 'M8.8 15a6.2 6.2 0 1 0 0-12.4 6.2 6.2 0 0 0 0 12.4z M13.3 13.3l4 4',
  save: 'M4 3.5h9.5l2.5 2.5v10.5H4z M7 3.5v4h6v-4 M7 16.5v-5h6v5',
  home: 'M3.5 9.2L10 3.5l6.5 5.7 M5.5 7.6v8.9h9V7.6',
  flow: 'M10 3v4 M10 7l-5 4.5 M10 7l5 4.5 M3.5 11.5h3v4h-3z M13.5 11.5h3v4h-3z',
  bot: 'M5 7.5h10v8H5z M10 4v3.5 M8 11h.1 M12 11h.1 M2.8 10.5v2 M17.2 10.5v2',
  users: 'M7.5 9a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z M2.5 16.5c.5-2.8 2.5-4.4 5-4.4s4.5 1.6 5 4.4 M13 4a2.6 2.6 0 0 1 0 5 M15 12.3c1.3.6 2.2 2 2.5 4.2',
  pulse: 'M2 10.5h3.5l2-5 3.5 9 2-4.5H18',
  cart: 'M2.5 3.5h2.2l1.8 9h9l1.8-6.5H5.5 M8 16.5h.1 M14.5 16.5h.1',
  star: 'M10 2.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7z',
  grid: 'M3.5 3.5h5.5v5.5H3.5z M11 3.5h5.5v5.5H11z M3.5 11h5.5v5.5H3.5z M11 11h5.5v5.5H11z',
  chat: 'M3.5 4h13v9h-7l-4 3.5V13h-2z',
  play: 'M6.5 4.5v11l9-5.5z',
  pause: 'M7 4.5v11 M13 4.5v11',
};

export default function DemoIcon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} fill={name === 'play' ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
