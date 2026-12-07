import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head } from './parts';

// Before and after the order: the order's path as a line of stops, each
// with a photo. The Star team's four other bots sit where they meet the
// order (the quote before it, the certificates when it ships, the cash
// when it's paid), with this page marked "You are here" in the middle.
// Each stop links to its page and says how it connects to the order.

export default function SoRelated({ related }) {
  const { items, here, stages, links, photos } = related;
  const stop = (r, i) => (
    <li key={r.title} className="so-stop">
      <Link to={r.href}>
        <span className="so-stop-photo">
          <img src={photos[i][0]} alt={photos[i][1]} loading="lazy" />
          <em>{stages[i]}</em>
        </span>
        <span className="so-stop-body">
          <b>{r.title.replace(/\s*→$/, '')}<Icon name="arr" /></b>
          <span className="so-stop-text">{r.text}</span>
          <small>{links[i]}</small>
        </span>
      </Link>
    </li>
  );

  return (
    <section className="sec so-rel" id="related">
      <div className="wrap">
        <Head kicker={related.eyebrow} heading={related.heading} lede={related.lede} />
        <ol className="so-path">
          {stop(items[0], 0)}
          <li className="so-stop is-here" aria-current="page">
            <div>
              <span className="so-stop-photo">
                <img src={here.photo} alt={here.alt} loading="lazy" />
                <em>{here.stage}</em>
              </span>
              <span className="so-stop-body">
                <b>{here.title}</b>
                <span className="so-stop-text">{here.text}</span>
                <small>{here.note}</small>
              </span>
            </div>
          </li>
          {items.slice(1).map((r, k) => stop(r, k + 1))}
        </ol>
      </div>
    </section>
  );
}
