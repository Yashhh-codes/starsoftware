import React from 'react';
import { Head, Ico } from './parts';

// "What Star reads": the Star team's sixteen supplier and customer document
// types drift past in two slow rows, and a reading lens in the middle picks
// each one out as it passes: many documents, one place they are read.
// The lit copy inside the lens is the same rows, clipped to the lens, so
// the two always line up. Still with reduced motion.

function Track({ items, rev, lit }) {
  const all = [...items, ...items];
  return (
    <div className={`ps-track${rev ? ' is-rev' : ''}`} aria-hidden={lit || undefined}>
      {all.map((t, i) => (
        <span key={`${t}-${i}`} className="ps-pill" aria-hidden={i >= items.length || undefined}>
          <Ico name="doc" />{t}
        </span>
      ))}
    </div>
  );
}

export default function PsDocs({ documents }) {
  return (
    <section className="sec ps-docs" id="documents">
      <div className="wrap">
        <Head kicker={documents.kicker} heading={documents.heading} lede={documents.lede} center />
      </div>
      <div className="ps-reel">
        <div className="ps-reel-rows">
          {documents.rows.map((r, i) => <Track key={r[0]} items={r} rev={i === 1} />)}
        </div>
        <div className="ps-reel-rows is-lit" aria-hidden="true">
          {documents.rows.map((r, i) => <Track key={r[0]} items={r} rev={i === 1} lit />)}
        </div>
        <div className="ps-lens" aria-hidden="true"><span /></div>
      </div>
    </section>
  );
}
