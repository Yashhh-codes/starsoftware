import React, { Suspense, lazy } from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import RfqHero from '../components/rfq-page/RfqHero';
import RfqCta from '../components/rfq-page/RfqCta';
import RfqInvestigation from '../components/rfq-page/RfqInvestigation';
import RfqRadar from '../components/rfq-page/RfqRadar';
import RfqRoi from '../components/rfq-page/RfqRoi';
import { cta, hero, investigation, radar, roi } from '../data/rfqPage';
import { RFQ_FAQS } from '../data/starFaqs';
import './RfqPreview.css';

// The rebuilt RFQ to quote page: the same words as /rfq-to-quote, in
// the product pages' one light hero (components/product-hero/), with the
// RFQ package arriving. The investigation, risk radar and ROI are this page's own
// lighter versions (components/rfq-page/): one stage, one check or one
// panel on screen at a time, every word still there. The processes and
// industries section is the Star team's, unchanged. Shown at the page's main address (Nov 18); the page it replaced is under /old/.
const RfqCoverage = lazy(() => import('../components/certs/RfqCoverage'));

const faq = {
  heading: 'Questions about RFQ to quote automation',
  links: [['All RFQ FAQs', '/resources/?faq=rfq#faqs']],
  items: RFQ_FAQS,
};

// The FAQ's topics: [name, which questions belong]; the last takes the rest.
const FAQ_TOPICS = [
  ['Getting started', /What is RFQ-to-quote|How does AI automate|Which industries/i],
  ['Drawings & documents', /BOMs|multiple drawings|revision conflicts|incomplete or ambiguous/i],
  ['Costs & margins', /missing costs|historical quotes|calculate manufacturing|profit margins/i],
  ['People & control', /./],
];

export default function RfqPreview() {
  return (
    <CertPage title="RFQ to quote automation | Star Software" className="rfq-x">
      <RfqHero hero={hero} investigation={investigation} figures={roi.stats.slice(0, 3).map(([v, l]) => [v, l])} />
      <RfqInvestigation investigation={investigation} />
      <RfqRadar radar={radar} />
      <RfqRoi roi={roi} />
      <Suspense fallback={null}><RfqCoverage /></Suspense>
      <PageFaq faq={faq} topics={FAQ_TOPICS} label="RFQ to quote automation" />
      <RfqCta {...cta} />
    </CertPage>
  );
}
