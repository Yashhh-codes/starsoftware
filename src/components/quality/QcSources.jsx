import React from 'react';
import { Link } from 'react-router-dom';
import { Head } from './parts';

// Supporting documents: three drawn document covers, each linking to where
// the details live on this site (or to the request form for the checklist).
export default function QcSources({ sources }) {
  return (
    <section className="sec qc-src" id="sources">
      <div className="wrap">
        <Head kicker={sources.kicker} heading={sources.heading} />
        <ul className="qc-src-grid">
          {sources.items.map(([ic, title, text, label, href]) => (
            <li key={title}>
              <span className="qc-src-cover" aria-hidden="true"><b>{ic}</b><i /><i /><i /></span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                {href.startsWith('/')
                  ? <Link className="qc-link" to={href}>{label}</Link>
                  : <a className="qc-link" href={href}>{label}</a>}
              </div>
            </li>
          ))}
        </ul>
        <p className="qc-note">{sources.note}</p>
      </div>
    </section>
  );
}
