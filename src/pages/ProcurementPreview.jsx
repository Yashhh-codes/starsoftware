import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import PrHero from '../components/procurement/PrHero';
import PrAgents from '../components/procurement/PrAgents';
import PrGlance from '../components/procurement/PrGlance';
import PrWorkflows from '../components/procurement/PrWorkflows';
import PrHow from '../components/procurement/PrHow';
import PrIndustries from '../components/procurement/PrIndustries';
import PrIntegrations from '../components/procurement/PrIntegrations';
import PrExamples from '../components/procurement/PrExamples';
import PrRoi from '../components/procurement/PrRoi';
import PrGlossary from '../components/procurement/PrGlossary';
import PrDemo from '../components/procurement/PrDemo';
import P from '../data/procurementPage.json';
import './ProcurementPreview.css';

// The rebuilt procurement automation page. Its words are the Star team's,
// extracted from their page (src/data/lp/procurement-automation.html) into
// procurementPage.json; the design is ours: a violet supplier network in
// the hero, and each section led by a photo or the product at work.
// Shown at the page's main address (Nov 18); the page it replaced is under /old/.

// The FAQ's topics are the Star team's own three groups.
const FAQ_TOPICS = ['The basics', 'Workflows', 'Choosing and rolling out'];

export default function ProcurementPreview() {
  return (
    <CertPage title="AI Procurement Automation Software | Supplier & PO Automation | Star Software" className="pro-x">
      <PrHero hero={P.hero} trust={P.trust} />
      <PrAgents agents={P.agents} />
      <PrGlance glance={P.glance} />
      <PrWorkflows workflows={P.workflows} />
      <PrHow how={P.how} />
      <PrIndustries industries={P.industries} />
      <PrIntegrations integrations={P.integrations} />
      <PrExamples examples={P.examples} />
      <PrRoi roi={P.roi} />
      <PrGlossary glossary={P.glossary} />
      <PageFaq faq={P.faq} topics={FAQ_TOPICS} label="procurement automation" />
      <PrDemo demo={P.demo} />
    </CertPage>
  );
}
