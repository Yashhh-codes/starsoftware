import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { DEMO_PATH } from '../../data/demo';

// The page's close: the related pages as a row of links, then the
// invitation on a light band: 50 invoices and one bank file go in, and the drawn
// business case they become (the four figures the Star team names) comes
// out, beside the demo button.

export function CfRelated({ related }) {
  return (
    <section className="cf-related" id="related">
      <div className="wrap">
        <p className="cf-kicker">{related.kicker}</p>
        <ul>
          {related.items.map(([label, href]) => (
            <li key={href}><Link to={href}>{label}<Icon name="arr" /></Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const CASE = ['cost per invoice', 'touchless rate', 'discount capture', 'cash-application rate'];

export function CfDemo({ demo }) {
  return (
    <section className="sec cf-demo" id="demo">
      <div className="wrap cf-demo-grid">
        <div>
          <h2>{demo.heading}</h2>
          <p>{demo.text}</p>
          <a className="btn btn-lg btn-primary" href={DEMO_PATH}>{demo.cta}</a>
        </div>
        <div className="cf-demo-art" aria-hidden="true">
          <div className="cf-demo-in">
            <div className="cf-demo-stack"><i /><i /><i /><i /><b>50</b></div>
            <div className="cf-demo-bank"><Icon name="layers" /><b>1</b></div>
          </div>
          <span className="cf-demo-arrow"><Icon name="right" /></span>
          <div className="cf-demo-case">
            {CASE.map((c, i) => <p key={c}><span>{c}</span><em style={{ '--w': `${[40, 82, 68, 90][i]}%` }} /></p>)}
          </div>
        </div>
      </div>
    </section>
  );
}
