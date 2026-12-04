import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { DEMO_PATH } from '../../data/demo';

// The close, on a light card in the site's purple: send 20 of your hardest
// certificates, a stack of them drawn beside the offer, and the related
// pages.
export default function QcDemo({ demo }) {
  return (
    <section className="sec qc-demo" id="demo">
      <div className="wrap">
        <div className="qc-demo-card">
          <div className="qc-demo-copy">
            <h2>{demo.heading}</h2>
            <p>{demo.text}</p>
            <Link className="btn btn-primary btn-lg" to={DEMO_PATH}>{demo.cta}<Icon name="arr" /></Link>
            <p className="qc-demo-rel">
              {demo.relatedLabel}{' '}
              {demo.related.map(([label, href], i) => (
                <React.Fragment key={label}>
                  {i > 0 && ' · '}
                  {href.startsWith('/') ? <Link to={href}>{label}</Link> : <a href={href}>{label}</a>}
                </React.Fragment>
              ))}
            </p>
          </div>
          <div className="qc-demo-stack" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} style={{ '--i': i }}>
                <b>{['MTR', 'COA', 'CoC', 'MTR', 'COA'][i]}</b><i /><i /><i />
                <em className={i === 4 ? 'is-hold' : undefined}>{i === 4 ? 'HOLD' : '✓'}</em>
              </span>
            ))}
            <p><b>20</b></p>
          </div>
        </div>
      </div>
    </section>
  );
}
