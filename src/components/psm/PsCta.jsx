import React from 'react';
import Icon from '../home/Icon';
import { DEMO_PATH } from '../../data/demo';
import { Ico, Label } from './parts';

// The closing invitation: the Star team's words on a light card, and beside them
// the papers they ask you to bring (a purchase order and a supplier
// document) as a stack, each one's name showing, with one flag on them: the exception the review
// would walk through.

export default function PsCta({ cta }) {
  const href = (h) => (h === 'DEMO' ? DEMO_PATH : h);
  return (
    <section className="sec ps-cta" id="demo">
      <div className="wrap">
        <div className="ps-cta-card">
          <div className="ps-cta-copy">
            <h2>{cta.heading}</h2>
            <p>{cta.lede}</p>
            <div className="ps-cta-btns">
              <a className="btn btn-primary btn-lg" href={href(cta.ctas[0][1])}><Label text={cta.ctas[0][0]} /></a>
              <a className="btn btn-outline btn-lg" href={href(cta.ctas[1][1])}><Icon name="upload" />{cta.ctas[1][0]}</a>
            </div>
          </div>
          <ul className="ps-fan" aria-hidden="true">
            {cta.docs.map((d, i) => (
              <li key={d} style={{ '--i': i }}>
                <span className="ps-fan-h"><Ico name="doc" /><b>{d}</b></span>
                <span className="ps-fan-lines"><i /><i /><i /></span>
                {i === 1 && <em className="ps-fan-flag"><Icon name="alert" /></em>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
