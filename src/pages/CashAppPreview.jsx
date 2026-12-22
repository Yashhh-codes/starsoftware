import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import CaHero from '../components/cashapp/CaHero';
import CaDefine from '../components/cashapp/CaDefine';
import CaFacts from '../components/cashapp/CaFacts';
import CaSteps from '../components/cashapp/CaSteps';
import CaFormats from '../components/cashapp/CaFormats';
import CaMatching from '../components/cashapp/CaMatching';
import CaDeductions from '../components/cashapp/CaDeductions';
import CaLearning from '../components/cashapp/CaLearning';
import CaAgents from '../components/cashapp/CaAgents';
import CaCompare from '../components/cashapp/CaCompare';
import CaIndustries from '../components/cashapp/CaIndustries';
import CaIntegrations from '../components/cashapp/CaIntegrations';
import CaGlossary from '../components/cashapp/CaGlossary';
import CaDemo from '../components/cashapp/CaDemo';
import P from '../data/cashAppPage.json';
import './CashAppPreview.css';

// The rebuilt cash application page. Its words are the Star team's,
// extracted from their page (src/data/lp/cash-application.html, including
// the live panels in its script) into cashAppPage.json; the design is ours:
// the product pages' one light hero, and each section led by a photo or the
// product at work. Shown at the page's main address (Nov 18); the page it replaced is under /old/.

export default function CashAppPreview() {
  return (
    <CertPage title="AI Cash Application Software for Metals, Pharma & Distribution | Star Software" className="ca-x">
      <CaHero hero={P.hero} trust={P.trust} anim={P.anims['ca-hero']} figures={P.integrations.stats} />
      <CaDefine define={P.define} />
      <CaFacts facts={P.facts} />
      <CaSteps how={P.how} anims={P.anims} />
      <CaFormats formats={P.formats} />
      <CaMatching matching={P.matching} anims={P.anims} />
      <CaDeductions deductions={P.deductions} anim={P.anims[P.deductions.anim]} />
      <CaLearning learning={P.learning} anim={P.anims[P.learning.anim]} />
      <CaAgents agents={P.agents} anim={P.anims[P.agents.anim]} />
      <CaCompare compare={P.compare} />
      <CaIndustries industries={P.industries} />
      <CaIntegrations integrations={P.integrations} />
      <CaGlossary glossary={P.glossary} />
      {/* allInHtml: the questions behind "Show all" are in the page's HTML too */}
      <PageFaq faq={P.faq} topics={P.faq.topics} label="cash application" allInHtml schema />
      <CaDemo demo={P.demo} />
    </CertPage>
  );
}
