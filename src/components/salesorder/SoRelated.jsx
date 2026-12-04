import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head } from './parts';

// Before and after the order: the Star team's four other bots, drawn as
// the order's path (quote, order, certificates, cash), each linking to its
// page on this site.
const ICONS = ['doc', 'shield', 'checkSquare', 'route'];

export default function SoRelated({ related }) {
  return (
    <section className="sec so-rel" id="related">
      <div className="wrap">
        <Head kicker={related.eyebrow} heading={related.heading} />
        <ol className="so-rel-list">
          {related.items.map((r, i) => (
            <li key={r.title}>
              <Link to={r.href}>
                <span className="so-rel-ic"><Icon name={ICONS[i]} /></span>
                <b>{r.title.replace(/\s*→$/, '')}<Icon name="arr" /></b>
                <span>{r.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
