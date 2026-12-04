import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import ObHero from '../components/onboarding/ObHero';
import ObGlance from '../components/onboarding/ObGlance';
import ObDocuments from '../components/onboarding/ObDocuments';
import ObPolicy from '../components/onboarding/ObPolicy';
import ObWorkflows from '../components/onboarding/ObWorkflows';
import ObCapabilities from '../components/onboarding/ObCapabilities';
import ObCompare from '../components/onboarding/ObCompare';
import ObIntegrations from '../components/onboarding/ObIntegrations';
import ObRelated from '../components/onboarding/ObRelated';
import ObDemo from '../components/onboarding/ObDemo';
import P from '../data/onboardingPage.json';
import './OnboardingPreview.css';

// The rebuilt supplier onboarding automation page. Its words are the Star
// team's, extracted from their page (src/data/lp/supplier-onboarding-automation.html)
// into onboardingPage.json; the design is ours: the product pages' one
// light hero, and each section led by a photo or the agent
// at work. Shown at the page's main address (Nov 18); the page it replaced is under /old/.

export default function OnboardingPreview() {
  return (
    <CertPage title="Supplier Onboarding Automation Software | AI Vendor Onboarding | Star Software" className="onb-x">
      <ObHero hero={P.hero} trust={P.trust} />
      <ObGlance glance={P.glance} />
      <ObDocuments documents={P.documents} />
      <ObPolicy policy={P.policy} />
      <ObWorkflows workflows={P.workflows} />
      <ObCapabilities capabilities={P.capabilities} />
      <ObCompare compare={P.compare} />
      <ObIntegrations integrations={P.integrations} />
      <ObRelated related={P.related} />
      <PageFaq faq={P.faq} topics={P.faq.topics} label="supplier onboarding automation" />
      <ObDemo demo={P.demo} />
    </CertPage>
  );
}
