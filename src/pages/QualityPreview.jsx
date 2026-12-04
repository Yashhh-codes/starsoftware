import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq, textFaqs } from '../components/faq/Faq';
import QcHero from '../components/quality/QcHero';
import QcStats from '../components/quality/QcStats';
import QcWhat from '../components/quality/QcWhat';
import QcProblems from '../components/quality/QcProblems';
import QcBeforeAfter from '../components/quality/QcBeforeAfter';
import QcHow from '../components/quality/QcHow';
import QcUseCases from '../components/quality/QcUseCases';
import QcLoop from '../components/quality/QcLoop';
import QcTriggers from '../components/quality/QcTriggers';
import QcRecords from '../components/quality/QcRecords';
import QcNcrCases from '../components/quality/QcNcrCases';
import QcCustomer from '../components/quality/QcCustomer';
import QcIndustries from '../components/quality/QcIndustries';
import QcRoi from '../components/quality/QcRoi';
import QcCompliance from '../components/quality/QcCompliance';
import QcProof from '../components/quality/QcProof';
import QcSources from '../components/quality/QcSources';
import QcCompare from '../components/quality/QcCompare';
import QcGlossary from '../components/quality/QcGlossary';
import QcDemo from '../components/quality/QcDemo';
import P from '../data/qualityPage.json';
import './QualityPreview.css';

// The rebuilt quality and compliance automation page (for quality teams:
// MTR, COA, NCR, SCAR, CAPA and complaints). Its words are the Star team's,
// extracted from their page into qualityPage.json; it opens with the
// site's one light hero (the agents' activity for the day in a white
// window), and below it each section is drawn for its own idea, one block
// of text at a time. Shown at its own address since Nov 18 (no earlier page).

// The FAQ in the four groups set in the data file. Answers are plain text,
// made into HTML paragraphs for the FAQ section.
const faq = { ...P.faq, items: textFaqs(P.faq.items, 'qc-faq', { q: 'question', a: 'answer' }) };

export default function QualityPreview() {
  return (
    <CertPage title={P.title} className="qc-x">
      <QcHero hero={P.hero} figures={P.stats.items.slice(0, 3)} />
      <QcStats stats={{ ...P.stats, items: P.stats.items.slice(3) }} />
      <QcWhat what={P.what} />
      <QcProblems problems={P.problems} />
      <QcBeforeAfter ba={P.beforeAfter} />
      <QcHow how={P.how} />
      <QcUseCases uc={P.useCases} />
      <QcLoop loop={P.loop} />
      <QcTriggers triggers={P.triggers} />
      <QcRecords records={P.records} />
      <QcNcrCases cases={P.ncrCases} />
      <QcCustomer customer={P.customer} />
      <QcIndustries industries={P.industries} />
      <QcRoi roi={P.roi} />
      <QcCompliance compliance={P.compliance} />
      <QcProof proof={P.proof} />
      <QcSources sources={P.sources} />
      <QcCompare compare={P.compare} />
      <QcGlossary glossary={P.glossary} />
      <PageFaq faq={faq} topics={P.faq.topics} label="quality and compliance automation" />
      <QcDemo demo={P.demo} />
    </CertPage>
  );
}
