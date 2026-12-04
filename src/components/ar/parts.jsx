import React, { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { keepIds } from '../../utils/keepIds';

// Small pieces shared by the AR automation page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '', as: H = 'h2' }) {
  return (
    <div className={`ar-head ${className}`}>
      {kicker && <p className="ar-kicker">{kicker}</p>}
      <H>{heading}</H>
      {lede && <p className="ar-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links).
// It comes from their page (src/data/lp/ar-automation.html) via arPage.json,
// so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A long paragraph of theirs shown by its first sentence, with the rest a
// "Read more" away. Nothing is reworded: the lead is their own sentence.
export function Lead({ html, className }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const m = /\.(<\/strong>)?\s/.exec(html);
  if (!m) return <Html className={className} html={html} />;
  const cut = m.index + m[0].length - 1;
  return (
    <div className={`ar-lead ${className || ''}`}>
      <p id={id} dangerouslySetInnerHTML={{ __html: open ? html : html.slice(0, cut) }} />
      <button type="button" className="ar-more" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        {open ? 'Show less' : 'Read more'}<Icon name="plus" />
      </button>
    </div>
  );
}

// "Show all" for a list cut to its first few items.
export function ShowAll({ open, onToggle, count, controls, className = '' }) {
  return (
    <button type="button" className={`ar-more ${className}`} aria-expanded={open} aria-controls={controls} onClick={onToggle}>
      {open ? 'Show fewer' : `Show all ${count}`}<Icon name="plus" />
    </button>
  );
}

// Their page was written as static files ("cash-application.html",
// "ar-automation.html#collections"); on this site those are routes, and
// links back to this page become in-page anchors.
export function route(href) {
  if (href.startsWith('ar-automation.html')) return href.replace('ar-automation.html', '') || '#top';
  return href.replace(/^([a-z-]+)\.html/, '/$1');
}

// A link label without its trailing arrow (the arrow is drawn as an icon).
export const bare = (label) => label.replace(/\s*→\s*$/, '');

export function Go({ label, href, className = 'ar-link' }) {
  const to = route(href);
  const inner = <>{bare(label)}<Icon name="arr" /></>;
  if (to.startsWith('/')) return <Link className={className} to={to}>{inner}</Link>;
  return <a className={className} href={to}>{inner}</a>;
}

// One of the Star team's live examples (window.STAR_ANIMS on their page):
// a workspace window that plays its steps one by one, with the document it
// read, the bars it compared and the day's totals. `n` can be passed in when
// another part of the section follows the same steps.
export function Console({ anim, className = '', n: outside, label }) {
  const ref = useRef(null);
  const [own] = useLoop(ref, anim.steps.length, { gap: 1500, hold: 4200 });
  const n = outside ?? own;
  return (
    <figure className={`ar-con ${className}`} ref={ref} aria-label={label || anim.alt}>
      <div className="ar-con-bar">
        <span className="ar-con-dots" aria-hidden="true"><i /><i /><i /></span>
        <b>{anim.title}</b>
        <em><i aria-hidden="true" />{anim.tag}</em>
      </div>
      {anim.doc && (
        <div className="ar-con-doc">
          <p><Icon name="doc" />{anim.doc.name}</p>
          <dl>{anim.doc.lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      )}
      {anim.bars && (
        <div className="ar-con-bars">
          <p>{anim.barsTitle}</p>
          {anim.bars.map(([k, w, v, kind]) => (
            <div key={k} className={`ar-bar ${kind ? `is-${kind}` : ''}`}>
              <span>{k}</span>
              <i><b style={{ width: w }} /></i>
              <em>{v}</em>
            </div>
          ))}
        </div>
      )}
      <ol className="ar-con-steps">
        {anim.steps.map(([time, title, sub, kind, chip], i) => (
          <li key={title} className={i < n ? (i === n - 1 ? 'is-now' : 'is-done') : undefined}>
            <time>{time}</time>
            <div><b>{keepIds(title)}</b><span>{keepIds(sub)}</span></div>
            <em className={`ar-chip is-${kind}`}>{chip}</em>
          </li>
        ))}
      </ol>
      <div className="ar-con-foot">{anim.foot.map((f) => <span key={f}>{f}</span>)}</div>
    </figure>
  );
}
