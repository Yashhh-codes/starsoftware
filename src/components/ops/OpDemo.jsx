import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { DEMO_PATH } from '../../data/demo';

// The closing, on the light page: the Star team's offer beside a drawing
// of it: a week of packing lists and POs going in, sorted by the bots into
// pre-received, entered and shipped, with the few exceptions set aside for
// the team.

function Sort() {
  return (
    <div className="op-sort" aria-hidden="true">
      <div className="op-sort-in">
        {Array.from({ length: 5 }, (_, i) => <span key={i} style={{ '--i': i }}><Icon name="doc" /></span>)}
      </div>
      <div className="op-sort-bot">
        <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2.5l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.1-4.4 6.7-.6z" fill="currentColor" /></svg>
      </div>
      <ul className="op-sort-out">
        <li><Icon name="check" />pre-received</li>
        <li><Icon name="check" />entered</li>
        <li><Icon name="check" />shipped</li>
        <li className="is-ex"><Icon name="alert" />exception</li>
      </ul>
    </div>
  );
}

export default function OpDemo({ demo }) {
  return (
    <section className="sec op-demo" id="demo">
      <div className="wrap op-demo-grid">
        <div>
          <h2>{demo.heading}</h2>
          <p className="op-demo-p">{demo.text}</p>
          <Link className="btn btn-primary btn-lg" to={DEMO_PATH}>{demo.cta}<Icon name="arr" /></Link>
          <p className="op-demo-rel">
            <span>{demo.relatedLabel}</span>
            {demo.related.map(([label, href], i) => (
              <React.Fragment key={href}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                {href.startsWith('/') ? <Link to={href}>{label}</Link> : <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>}
              </React.Fragment>
            ))}
          </p>
        </div>
        <Sort />
      </div>
    </section>
  );
}
