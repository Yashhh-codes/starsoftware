import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Breadcrumb, { PageKicker } from '../Breadcrumb';
import useLoop from '../coa/useLoop';
import './ProductHero.css';
import { splitAfter } from '../../utils/splitAfter';

// The one hero for the product and team pages, built to match the Star
// team's procurement hero (client, Nov 20: one family across the site): a
// light lavender ground with a faint grid and one purple glow; on the left
// the breadcrumb, an optional eyebrow pill, a short headline (its key words
// in the brand gradient with a gradient bar under them), a bold tagline, a
// short lead, the purple button with a text link beside it, and a row of
// three figures; on the right the product at work as one white app window.
// Each page passes its own words and its own window.
//
// title: the h1 (wrap the key words in <em>). tagline (or sub): the bold
// line under it. lead: a string is split after its first sentences (about
// four lines); the rest is not dropped but set under the hero, in `more`'s
// place, with whatever the page passes as `more` (jump links, dates).
// ctas: [[label, href, icon?], [label, href]]: the first is the purple
// button, the second a text link with a chevron. figures: [[value, label]]
// (three); below: anything else under them (a note, a ✓ list).
const LEAD_WORDS = 50;
const LEAD_ALL = 56;

// Whole sentences, up to about LEAD_WORDS words (at least one); a lead of
// up to LEAD_ALL words stays whole.
export function splitLead(text) {
  if (typeof text !== 'string') return [text, null];
  if (text.split(/\s+/).length <= LEAD_ALL) return [text, null];
  const parts = splitAfter(text, /([.!?])\s+(?=[A-Z“"(])/);
  let words = 0;
  let i = 0;
  while (i < parts.length) {
    const w = parts[i].split(/\s+/).length;
    if (i > 0 && words + w > LEAD_WORDS) break;
    words += w;
    i += 1;
  }
  return [parts.slice(0, i).join(' '), i < parts.length ? parts.slice(i).join(' ') : null];
}

export default function ProductHero({
  className = '', trail, eyebrow, title, tagline, sub, lead, ctas = [], figures, below, more, visual, after, id,
}) {
  const [primary, secondary] = ctas;
  const [leadNow, leadRest] = splitLead(lead);
  const line = tagline || sub;
  // A product page (its trail starts at Products) gets the product pages'
  // one label, its name in capitals; team pages keep their own eyebrow.
  const productName = trail?.[0]?.[0] === 'Products' ? trail[trail.length - 1][0] : null;
  return (
    <section className={`ph ${className}`} id={id}>
      <div className="wrap ph-grid">
        <div className="ph-copy">
          <Breadcrumb trail={trail} className="ph-crumbs" />
          {productName ? (
            <PageKicker>{productName}</PageKicker>
          ) : (
            eyebrow && <p className="ph-eyebrow"><i aria-hidden="true" />{eyebrow}</p>
          )}
          <h1 className="ph-h">{title}</h1>
          {line && <p className="ph-sub">{line}</p>}
          {leadNow && <p className="ph-p">{leadNow}</p>}
          {(primary || secondary) && (
            <div className="ph-cta">
              {primary && <a className="btn btn-primary btn-lg" href={primary[1]}>{primary[2] && <Icon name={primary[2]} />}{primary[0]}<Icon name="arr" /></a>}
              {secondary && <a className="ph-link" href={secondary[1]}>{secondary[0]}<Icon name="arr" /></a>}
            </div>
          )}
          {figures && figures.length > 0 && (
            <dl className="ph-figs">
              {figures.map(([v, l]) => <div key={l}><dt className={String(v).length > 8 ? 'is-long' : undefined}>{v}</dt><dd>{l}</dd></div>)}
            </dl>
          )}
          {below && <div className="ph-below">{below}</div>}
        </div>
        <div className="ph-visual">{visual}</div>
      </div>
      {(leadRest || more) && (
        <div className="wrap ph-more">
          {leadRest && <p className="ph-more-p">{leadRest}</p>}
          {more}
        </div>
      )}
      {after}
    </section>
  );
}

// The main white card: an app window with its three dots, a title and,
// on the right, a live status.
export function HeroWindow({ title, status, done = false, className = '', label, children, innerRef }) {
  return (
    <figure className={`ph-win ${className}`} aria-label={label} ref={innerRef}>
      <div className="ph-win-bar">
        <span className="ph-dots" aria-hidden="true"><i /><i /><i /></span>
        <b>{title}</b>
        {status && <em className={done ? 'is-done' : undefined}><i aria-hidden="true" />{status}</em>}
      </div>
      <div className="ph-win-body">{children}</div>
    </figure>
  );
}

// A strip of three figures across the top of a window, under its title bar
// (like the procurement desk's): [[value, label, tone?]], tone 'ok'/'warn'.
export function HeroKpis({ items }) {
  return (
    <div className="ph-kpis" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map(([v, l, tone]) => <span key={l} className={tone ? `is-${tone}` : undefined}><b>{v}</b>{l}</span>)}
    </div>
  );
}

// The procurement desk's window, for pages whose example is a feed of
// documents or events: a KPI strip, the rows (an icon tile, title, sub, a
// tag pill and a status), one row at a time active, and a dark panel under
// them with the active row's checks. Rows before the active one show their
// result; rows after it wait, dimmed.
// rows: [{ ic, title, sub, tag, st, tone: 'ok'|'warn'|'brand', checks }]
// where checks is [[text, tone]] (default: the sub split at " · ").
const TILE = ['#635bff', '#0092b8', '#8b5cf6', '#0e7a55', '#d97706', '#e5484d', '#493ee5'];

export function HeroDesk({ title, status, label, kpis, rows, panelLabel, foot, dense = false, className = '', gap = 1800, hold = 4200, innerRef }) {
  const own = useRef(null);
  const ref = innerRef || own;
  const [n] = useLoop(ref, rows.length, { gap, hold, threshold: 0.2 });
  const at = Math.min(Math.max(n, 1), rows.length) - 1;
  const cur = rows[at];
  const checks = cur.checks || (cur.sub ? cur.sub.split(' · ').map((t) => [t, cur.tone === 'warn' ? 'warn' : 'ok']) : []);
  return (
    <figure className={`ph-win ph-desk${dense ? ' is-dense' : ''} ${className}`} aria-label={label} ref={ref}>
      <div className="ph-win-bar">
        <span className="ph-dots" aria-hidden="true"><i /><i /><i /></span>
        <b>{title}</b>
        {status && <em className="is-done"><i aria-hidden="true" />{status}</em>}
      </div>
      {kpis && <HeroKpis items={kpis} />}
      <ol className="ph-desk-rows" aria-hidden="true">
        {rows.map((r, i) => (
          <li key={`${r.title}-${i}`} className={i < at ? 'is-done' : i === at ? 'is-now' : 'is-next'}>
            <span className="ph-desk-ic" style={{ background: r.c || TILE[i % TILE.length] }}>{r.ic}</span>
            <span className="ph-desk-doc"><b>{r.title}</b>{r.sub && <small>{r.sub}</small>}</span>
            {r.tag && <span className="ph-desk-tag">{r.tag}</span>}
            <span className={`ph-desk-st is-${r.tone || 'ok'}`}><i />{r.st}</span>
          </li>
        ))}
      </ol>
      <div className="ph-desk-panel" aria-hidden="true">
        <p className="ph-desk-ph">{(panelLabel || cur.tag || cur.ic) && <span>{panelLabel || cur.tag || cur.ic}</span>}<b>{cur.title}</b></p>
        <ul key={at}>
          {checks.map(([t, tone], k) => <li key={t} className={`is-${tone}`} style={{ '--d': k }}>{t}</li>)}
        </ul>
        {cur.st && <span className="ph-desk-out">→ {cur.st}</span>}
      </div>
      {foot && <p className="ph-desk-foot">{foot}</p>}
    </figure>
  );
}

// A small floating status chip at a corner of the window: a coloured icon,
// a short line and an optional note. `at`: 'top' (overlapping the top right
// corner) or 'bottom' (overlapping the bottom left corner); `tone`: 'ok',
// 'warn' or 'brand'.
export function HeroChip({ icon = 'check', tone = 'ok', at = 'top', title, note }) {
  return (
    <p className={`ph-chip is-${at} is-${tone}`} aria-hidden="true">
      <span><Icon name={icon} /></span>
      <span><b>{title}</b>{note && <small>{note}</small>}</span>
    </p>
  );
}

// A short ✓ list.
export function HeroChecks({ items, label }) {
  return (
    <ul className="ph-checks" aria-label={label}>
      {items.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
    </ul>
  );
}
