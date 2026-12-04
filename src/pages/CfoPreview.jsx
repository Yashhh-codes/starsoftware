import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import CfHero from '../components/cfo/CfHero';
import CfStats from '../components/cfo/CfStats';
import CfAnswer from '../components/cfo/CfAnswer';
import CfPains from '../components/cfo/CfPains';
import CfScorecard from '../components/cfo/CfScorecard';
import CfHow from '../components/cfo/CfHow';
import CfUseCases from '../components/cfo/CfUseCases';
import CfDashboard from '../components/cfo/CfDashboard';
import CfRoi from '../components/cfo/CfRoi';
import CfControls from '../components/cfo/CfControls';
import CfCompare from '../components/cfo/CfCompare';
import CfReach from '../components/cfo/CfReach';
import CfProof from '../components/cfo/CfProof';
import CfDocs from '../components/cfo/CfDocs';
import CfGlossary from '../components/cfo/CfGlossary';
import { CfRelated, CfDemo } from '../components/cfo/CfClose';
import P from '../data/cfoPage.json';
import './CfoPreview.css';

// The rebuilt "Finance automation for CFOs" page. Its words are the Star
// team's, extracted from their page (cfo-finance-automation.html, including
// the word wheel and savings formula in its script) into cfoPage.json; the
// design is ours: the site's one light hero with the finance agents' feed,
// and each section below showing one thing at a time. Shown at its own address since Nov 18 (no earlier page).

export default function CfoPreview() {
  return (
    <CertPage title={P.title} className="cfo-x">
      <CfHero hero={P.hero} figures={P.stats.items.slice(0, 3)} />
      <CfStats stats={{ ...P.stats, items: P.stats.items.slice(3) }} />
      <CfAnswer what={P.what} />
      <CfPains problems={P.problems} />
      <CfScorecard scorecard={P.scorecard} />
      <CfHow how={P.how} />
      <CfUseCases useCases={P.useCases} />
      <CfDashboard dashboard={P.dashboard} />
      <CfRoi roi={P.roi} />
      <CfControls controls={P.controls} />
      <CfCompare compare={P.compare} />
      <CfReach reach={P.reach} />
      <CfProof proof={P.proof} />
      <CfDocs documents={P.documents} />
      <CfGlossary glossary={P.glossary} />
      <PageFaq faq={P.faq} topics={P.faq.topics} label="CFO finance automation" />
      <CfRelated related={P.related} />
      <CfDemo demo={P.demo} />
    </CertPage>
  );
}
