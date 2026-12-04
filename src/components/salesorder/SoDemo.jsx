import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { ctaHref } from './SoHero';

// The closing, on a light band: ten customer POs on the left become ten sales
// orders on the right (drawn), around the Star team's offer.
const TEN = Array.from({ length: 10 }, (_, i) => i);

export default function SoDemo({ demo }) {
  return (
    <section className="sec so-demo" id="demo">
      <div className="so-demo-art" aria-hidden="true">
        <div className="so-demo-pos">{TEN.map((i) => <i key={i} style={{ '--k': i }} />)}</div>
        <div className="so-demo-sos">{TEN.map((i) => <i key={i} style={{ '--k': i }} className={i === 6 ? 'is-held' : undefined} />)}</div>
      </div>
      <div className="wrap so-demo-in">
        <h2>{demo.heading}</h2>
        <p>{demo.text}</p>
        <div className="so-demo-cta" id="sample">
          <Link className="btn btn-primary btn-lg" to={ctaHref(demo.ctas[0][1])}>{demo.ctas[0][0].replace(/\s*→$/, '')}<Icon name="arr" /></Link>
          <Link className="btn btn-outline btn-lg" to={ctaHref(demo.ctas[1][1])}>{demo.ctas[1][0]}</Link>
        </div>
      </div>
    </section>
  );
}
