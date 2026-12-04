import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head } from './parts';

// Supporting documents: the six as papers on a shelf, each with its kind
// (case study, guide, PDF) on a folded corner. Case studies and the MTR
// guide open on this site; the IDP article only exists on the old site.

function Go({ href, className, children }) {
  if (href.startsWith('/')) return <Link className={className} to={href}>{children}</Link>;
  if (href.startsWith('#')) return <a className={className} href={href}>{children}</a>;
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function OpSources({ sources }) {
  return (
    <section className="sec op-src" id="sources">
      <div className="wrap">
        <Head kicker={sources.kicker} heading={sources.heading} />
        <ul className="op-src-list">
          {sources.items.map((d) => (
            <li key={d.title}>
              <Go className={`op-paper k-${d.ic.toLowerCase()}`} href={d.href}>
                <span className="op-paper-k">{d.ic}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <span className="op-paper-go" aria-hidden="true"><Icon name="right" /></span>
              </Go>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
