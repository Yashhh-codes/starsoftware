import React from 'react';
import Icon from '../home/Icon';

// The COA page's guides as a shelf of covers.
export default function GuideShelf({ resources }) {
  return (
    <section className="sec cz-shelf-sec" id="resources">
      <div className="wrap">
        <h2 className="statement">{resources.heading[0]} <span>{resources.heading[1]}</span></h2>
        <div className="cz-shelf">
          {resources.items.map((r) => (
            <a key={r.title} className="cz-book" href={r.href} style={{ '--c': r.c }}>
              <span className={`cz-cover${r.cover ? ' is-doc' : ''}`}><img src={r.cover || r.photo} alt="" loading="lazy" /></span>
              <em>{r.kind}</em>
              <b>{r.title}</b>
              <p>{r.text}</p>
              <span className="cz-book-cta">{r.cta}<Icon name="arr" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
