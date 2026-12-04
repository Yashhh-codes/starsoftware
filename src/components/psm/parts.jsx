import React from 'react';
import Icon from '../home/Icon';

// Small pieces shared by the procurement & supplier management page's
// sections (/procurement-supplier-management, scoped to .psm-x).

// A section's kicker, heading (optionally with an accented tail) and lede.
export function Head({ kicker, heading, lede, center = false, className = '' }) {
  const h = Array.isArray(heading) ? <>{heading[0]}<em>{heading[1]}</em></> : heading;
  return (
    <div className={`ps-head${center ? ' is-center' : ''}${className ? ` ${className}` : ''}`}>
      {kicker && <p className="ps-kicker">{kicker}</p>}
      <h2>{h}</h2>
      {lede && <p className="ps-lede">{lede}</p>}
    </div>
  );
}

// A link or button label: the Star team's trailing "→" becomes the site's arrow.
export function Label({ text }) {
  if (!text.endsWith(' →')) return text;
  return <>{text.slice(0, -2)}<Icon name="arr" /></>;
}

// A status chip: ok | warn | bad | info | gray.
export function Chip({ tone = 'info', dot = false, children, className = '' }) {
  return <span className={`ps-chip is-${tone}${className ? ` ${className}` : ''}`}>{dot && <i />}{children}</span>;
}

// Line icons drawn for this page (24px box, stroked). The node icons are the
// Star team's own, from their workflow diagram.
const PATHS = {
  user: 'M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  ack: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  truck: 'M1 3h15v13H1zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  cert: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9 7 23l5-3 5 3-1.2-9.1',
  match: 'M3 6h18M3 12h18M3 18h12',
  pay: 'M2 5h20v14H2zM2 10h20',
  rfq: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  quote: 'M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  so: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0',
  ship: 'M21 16V8l-9-5-9 5v8l9 5zM3.3 7 12 12l8.7-5M12 22V12',
  inv: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8',
  cash: 'M20 12V8H6a2 2 0 0 1 0-4h12v4M4 6v12a2 2 0 0 0 2 2h14v-4M18 12a2 2 0 0 0 0 4h4v-4z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  camera: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  coil: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  drum: 'M5 5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5-3.1-2.5-7-2.5S5 3.6 5 5zM5 5v14c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5',
  box: 'M21 16V8l-9-5-9 5v8l9 5zM3.3 7 12 12l8.7-5M12 22V12',
  bar: 'M3 20h18M5 16h14M7 12h10M4 20l1-4M20 20l-1-4',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  doc: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  cal: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
  flask: 'M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10',
};

export function Ico({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={PATHS[name]} />
    </svg>
  );
}
