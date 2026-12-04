import React from 'react';
import CertPage from '../components/certs/CertPage';
import EsHero from '../components/estimating/EsHero';
import EsAnswer from '../components/estimating/EsAnswer';
import EsRoles from '../components/estimating/EsRoles';
import EsPains from '../components/estimating/EsPains';
import EsCompare from '../components/estimating/EsCompare';
import EsHow from '../components/estimating/EsHow';
import EsUseCases from '../components/estimating/EsUseCases';
import EsIndustries from '../components/estimating/EsIndustries';
import EsRoi from '../components/estimating/EsRoi';
import EsProof from '../components/estimating/EsProof';
import EsDocs from '../components/estimating/EsDocs';
import EsIntegrations from '../components/estimating/EsIntegrations';
import { PageFaq } from '../components/faq/Faq';
import EsPilot from '../components/estimating/EsPilot';
import P from '../data/estimatingPage.json';
import './EstimatingPreview.css';

// The rebuilt sales & estimating automation page. Its words are the Star
// team's, extracted from their page (sales-estimating-automation.html)
// into estimatingPage.json; the design is ours: the shared light hero with
// the RFQ console at work, one photo (the estimator), and every other
// section drawn. Each section shows one block of text at a time and
// reveals the rest through tabs, pickers and "show all". Shown at its own address since Nov 18 (no earlier page).
export default function EstimatingPreview() {
  return (
    <CertPage title={P.title} className="est-x">
      <EsHero hero={P.hero} stats={P.stats} />
      <EsAnswer answer={P.answer} />
      <EsRoles roles={P.roles} />
      <EsPains pains={P.pains} />
      <EsCompare compare={P.compare} />
      <EsHow how={P.how} />
      <EsUseCases useCases={P.useCases} />
      <EsIndustries industries={P.industries} />
      <EsRoi roi={P.roi} />
      <EsProof proof={P.proof} />
      <EsDocs docs={P.docs} />
      <EsIntegrations integrations={P.integrations} />
      <PageFaq faq={P.faq} label="sales and estimating automation" />
      <EsPilot pilot={P.pilot} />
    </CertPage>
  );
}
