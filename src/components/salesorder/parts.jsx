import React from 'react';
import Icon from '../home/Icon';

// Small pieces shared by the sales order automation page's sections.

// A section's kicker, heading and lead paragraph (the lead may carry the
// Star team's own <strong> markup).
export function Head({ kicker, heading, lede, className = '' }) {
  return (
    <div className={`so-head ${className}`}>
      {kicker && <p className="so-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <Html className="so-lede" html={lede} />}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links).
// It comes from their page via salesOrderPage.json, so it is trusted,
// static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

// A list of short claims, each with a tick.
export function Checks({ items, className = '' }) {
  return (
    <ul className={`so-checks ${className}`}>
      {items.map((t) => <li key={t}><Icon name="check" /><Html as="span" html={t} /></li>)}
    </ul>
  );
}
