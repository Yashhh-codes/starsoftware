import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { ctaHref } from './SoHero';

// The closing offer. On the left, the Star team's heading and offer, the
// three steps it describes and the two calls to action. On the right, the
// offer in two photos: a large one of a team going through the results, and
// overlapping its corner, a smaller one of the pile of POs they started from.

export default function SoDemo({ demo }) {
  const [primary, secondary] = demo.ctas;
  const { main, inset } = demo.photos;

  return (
    <section className="sec so-demo" id="demo">
      <div className="wrap so-cta">
        <div className="so-cta-copy">
          <h2>{demo.heading}</h2>
          <p>{demo.text}</p>
          <ol className="so-cta-steps">
            {demo.steps.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}
          </ol>
          <div className="so-cta-btns" id="sample">
            <Link className="is-primary" to={ctaHref(primary[1])}>{primary[0].replace(/\s*→$/, '')}<Icon name="arr" /></Link>
            <Link className="is-ghost" to={ctaHref(secondary[1])}>{secondary[0]}</Link>
          </div>
        </div>

        <figure className="so-offer">
          <div className="so-offer-main">
            <img src={main.src} alt={main.alt} width="1088" height="608" loading="lazy" />
            <span className="so-offer-tag is-main"><Icon name="check" />{main.tag}</span>
          </div>
          <div className="so-offer-inset">
            <img src={inset.src} alt={inset.alt} width="1600" height="1064" loading="lazy" />
            <span className="so-offer-tag"><Icon name="doc" />{inset.tag}</span>
          </div>
        </figure>
      </div>
    </section>
  );
}
