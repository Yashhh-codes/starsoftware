import React, { Suspense, lazy } from 'react';
import Icon from '../components/home/Icon';
import RfqWin from '../components/home/RfqWin';
import SampleSection from '../components/home/SampleSection';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import { FlowSteps, Investigation, Radar, Roi } from '../components/certs/RfqSections';
import { ChapterNav } from '../components/certs/PageExtras';
import { cta, hero } from '../data/rfqPage';
import { RFQ_FAQS } from '../data/starFaqs';

// RFQ to quote page, from the Website 2026 deck (Oct 30), slides 38 to 41.
// The processes and industries section is the Star team's (RfqCoverage).
const RfqCoverage = lazy(() => import('../components/certs/RfqCoverage'));

function Hero() {
  return (
    <section className="mh rq-hero">
      <div className="wrap mh-grid">
        <div className="mh-copy">
          <p className="oa-k"><i aria-hidden="true" />{hero.kicker}</p>
          <h1 className="mh-h">{hero.title[0]} <em>{hero.title[1]}</em></h1>
          <p className="mh-p">{hero.text}</p>
          <div className="mh-cta">
            <a className="btn btn-primary btn-lg" href="#contact">Book a demo<Icon name="arr" /></a>
            <a className="btn btn-outline btn-lg" href="#investigation">See how it works</a>
          </div>
          <FlowSteps />
        </div>
        <div className="rq-hero-art"><RfqWin /></div>
      </div>
    </section>
  );
}

// The Star team's RFQ FAQs (starFaqs.js).
const faq = {
  heading: 'Questions about RFQ to quote automation',
  links: [['All RFQ FAQs', '/resources/?faq=rfq#faqs']],
  items: RFQ_FAQS,
};

const CHAPTERS = [
  ['investigation', 'How Star investigates'],
  ['radar', 'Quote risk radar'],
  ['roi', 'ROI'],
  ['coverage', 'Processes & industries'],
  ['faq', 'FAQ'],
  ['contact', 'Try it on your RFQ'],
];

export default function RfqAutomation() {
  return (
    <CertPage title="RFQ to quote automation | Star Software">
      <Hero />
      <ChapterNav chapters={CHAPTERS} />
      <Investigation />
      <Radar />
      <Roi />
      <Suspense fallback={null}><RfqCoverage /></Suspense>
      <PageFaq faq={faq} label="RFQ to quote automation" />
      <SampleSection {...cta} />
    </CertPage>
  );
}
