import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import ArHero from '../components/ar/ArHero';
import ArDefinition from '../components/ar/ArDefinition';
import ArFacts from '../components/ar/ArFacts';
import ArFeatures from '../components/ar/ArFeatures';
import ArIndustries from '../components/ar/ArIndustries';
import ArAgents from '../components/ar/ArAgents';
import ArCycle from '../components/ar/ArCycle';
import ArIntegrations from '../components/ar/ArIntegrations';
import ArResults from '../components/ar/ArResults';
import ArGovernance from '../components/ar/ArGovernance';
import ArGlossary from '../components/ar/ArGlossary';
import ArDemo from '../components/ar/ArDemo';
import A from '../data/arPage.json';
import './ArPreview.css';

// The rebuilt AR automation page. Its words are the Star team's, extracted
// from their page (src/data/lp/ar-automation.html) into arPage.json, with
// the live examples their page animates; the design is ours: the product
// pages' one light hero, and each section led by a photo or the
// product at work. Shown at the page's main address (Nov 18); the page it replaced is under /old/.

export default function ArPreview() {
  return (
    <CertPage title="Accounts Receivable Automation for Metals, Pharma & Distribution | Star Software" className="ar-x">
      <ArHero hero={A.hero} trust={A.trust} anim={A.anims.hero} figures={A.features.items[1].stats} />
      <ArDefinition definition={A.definition} />
      <ArFacts facts={A.facts} />
      <ArFeatures features={A.features} anims={A.anims} />
      <ArIndustries industries={A.industries} anims={A.anims} />
      <ArAgents agents={A.agents} anim={A.anims['bot-levels']} />
      <ArCycle how={A.how} />
      <ArIntegrations integrations={A.integrations} />
      <ArResults results={A.results} />
      <ArGovernance governance={A.governance} />
      <ArGlossary glossary={A.glossary} />
      <PageFaq faq={A.faq} topics={A.faq.groups} label="AR automation" />
      <ArDemo demo={A.demo} />
    </CertPage>
  );
}
