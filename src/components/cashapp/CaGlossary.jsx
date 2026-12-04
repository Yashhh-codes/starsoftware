import React, { useEffect, useState } from 'react';
import { Head, MoreButton } from './parts';

// The glossary as a dictionary in two columns, with a filter to find a term
// quickly. The first terms show; the rest open on request (or as soon as
// the filter is used). Each term keeps the Star team's anchor (#term-…),
// and a link to a term that starts folded away opens the list first.
const FIRST = 8;

export default function CaGlossary({ glossary }) {
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const query = q.trim().toLowerCase();
  const match = ([, t, d]) => !query || t.toLowerCase().includes(query) || d.toLowerCase().includes(query);
  const shown = glossary.items.filter(match);
  const all = open || !!query;

  useEffect(() => {
    const reveal = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const at = glossary.items.findIndex(([x]) => x === id);
      if (at >= FIRST) {
        setOpen(true);
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      }
    };
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, [glossary.items]);

  return (
    <section className="sec ca-gloss" id="glossary">
      <div className="wrap">
        <div className="ca-gloss-top">
          <Head kicker={glossary.kicker} heading={glossary.heading} />
          <label className="ca-gloss-find">
            <span className="sr-only">Filter terms</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter terms" />
          </label>
        </div>
        <dl className="ca-dict" id="ca-dict">
          {glossary.items.map((item, i) => {
            const [id, t, d] = item;
            const hidden = !match(item) || (!all && i >= FIRST);
            return (
              <div key={id} hidden={hidden}>
                <dt id={id}>{t}</dt>
                <dd>{d}</dd>
              </div>
            );
          })}
        </dl>
        {!shown.length && <p className="ca-gloss-none" role="status">No terms match &ldquo;{q.trim()}&rdquo;.</p>}
        {!query && glossary.items.length > FIRST && (
          <MoreButton
            open={open}
            onToggle={() => setOpen((v) => !v)}
            controls="ca-dict"
            more={`Show all ${glossary.items.length} terms`}
            less="Show fewer terms"
            className="ca-gloss-more"
          />
        )}
      </div>
    </section>
  );
}
