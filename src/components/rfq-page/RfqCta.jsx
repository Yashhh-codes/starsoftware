import React from 'react';
import { SampleForm } from '../home/SampleSection';
import { DEMO_PATH } from '../../data/demo';

// The rebuilt RFQ page's closing: the site's sample form over a quiet
// fabrication shop in the evening. Same words and form as the shared
// closing (SampleSection); the form is front end only for now.
export default function RfqCta({ heading, text, doctype }) {
  return (
    <section className="sec cta rp-cta" id="contact">
      <span id="demo" className="anchor" aria-hidden="true" />
      <img className="rp-cta-bg" src="/rfq/img/rfq-cta.webp" alt="" loading="lazy" width="1088" height="608" />
      <div className="wrap cta-grid">
        <div className="cta-copy">
          <h2>{heading}</h2>
          <p>{text}</p>
          <p className="cta-alt">
            Prefer a live walkthrough? <a href={DEMO_PATH}>Request a demo</a>
          </p>
        </div>
        <SampleForm doctype={doctype} />
      </div>
    </section>
  );
}
