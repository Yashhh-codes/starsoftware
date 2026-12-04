import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import OpHero from '../components/ops/OpHero';
import OpWhat from '../components/ops/OpWhat';
import OpRoles from '../components/ops/OpRoles';
import OpProblems from '../components/ops/OpProblems';
import OpBeforeAfter from '../components/ops/OpBeforeAfter';
import OpHow from '../components/ops/OpHow';
import OpUseCases from '../components/ops/OpUseCases';
import OpThread from '../components/ops/OpThread';
import OpIndustries from '../components/ops/OpIndustries';
import OpRoi from '../components/ops/OpRoi';
import OpProof from '../components/ops/OpProof';
import OpCompare from '../components/ops/OpCompare';
import OpSystems from '../components/ops/OpSystems';
import OpSources from '../components/ops/OpSources';
import OpGlossary from '../components/ops/OpGlossary';
import OpDemo from '../components/ops/OpDemo';
import P from '../data/opsPage.json';
import './OpsPreview.css';

// The rebuilt operations and manufacturing automation page. Its words are
// the Star team's, extracted from their page
// (operations-manufacturing-automation.html) into opsPage.json; the design
// is ours: the site's one light hero with the agents' activity feed, and
// each section below drawn as the work it describes (a floor plan, support
// tickets, the bots' logs, a heat number's thread through the plant). Shown at its own address since Nov 18 (no earlier page).

export default function OpsPreview() {
  return (
    <CertPage title={P.title} className="ops-x">
      <OpHero hero={P.hero} stats={P.stats} />
      <OpWhat what={P.what} />
      <OpRoles roles={P.roles} />
      <OpProblems problems={P.problems} />
      <OpBeforeAfter data={P.beforeAfter} />
      <OpHow how={P.how} />
      <OpUseCases data={P.useCases} />
      <OpThread thread={P.thread} />
      <OpIndustries industries={P.industries} />
      <OpRoi roi={P.roi} />
      <OpProof proof={P.proof} />
      <OpCompare compare={P.compare} />
      <OpSystems heading={P.compare.systemsHeading} systems={P.compare.systems} />
      <OpSources sources={P.sources} />
      <OpGlossary glossary={P.glossary} />
      <PageFaq faq={P.faq} topics={P.faq.topics} label="operations and manufacturing automation" />
      <OpDemo demo={P.demo} />
    </CertPage>
  );
}
