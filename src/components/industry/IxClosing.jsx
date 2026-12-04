import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { ctaHref } from './parts';

// The close: the Star team's last line and button on a light band, their
// three other industries as links, and the sources behind the numbers
// (each with the id the figures above link to).
export default function IxClosing({ s, band = false }) {
  return (
    <section className={`sec ix-close${band ? " is-band" : ""}`}>
      <div className="wrap">
        <div className="ix-band">
          <h2>{s.heading}</h2>
          <a className="btn btn-primary btn-lg" href={ctaHref(s.cta)}>{s.cta}<Icon name="arr" /></a>
        </div>

        <div className="ix-rel">
          <h3>{s.relTitle}</h3>
          <ul>
            {s.rel.map((r) => (
              <li key={r.href}>
                <Link to={r.href}>
                  <b>{r.title}</b>
                  <span>{r.text}</span>
                  <Icon name="right" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="ix-src">
          <p className="ix-src-h">{s.sources.label}</p>
          <ol>
            {s.sources.items.map((x) => (
              <li key={x.id} id={x.id}>
                <a href={x.href} rel="nofollow noopener noreferrer" target="_blank">{x.text}</a>
              </li>
            ))}
          </ol>
          <p>{s.sources.note}</p>
        </div>
      </div>
    </section>
  );
}
