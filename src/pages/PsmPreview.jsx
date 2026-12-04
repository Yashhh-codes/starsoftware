import React from 'react';
import CertPage from '../components/certs/CertPage';
import PsHero from '../components/psm/PsHero';
import PsDocs from '../components/psm/PsDocs';
import PsFlow from '../components/psm/PsFlow';
import PsHow from '../components/psm/PsHow';
import PsTasks from '../components/psm/PsTasks';
import PsRoi from '../components/psm/PsRoi';
import PsIndustries from '../components/psm/PsIndustries';
import PsCases from '../components/psm/PsCases';
import PsGovern from '../components/psm/PsGovern';
import { PageFaq, textFaqs } from '../components/faq/Faq';
import PsCta from '../components/psm/PsCta';
import P from '../data/psmPage.json';
import './PsmPreview.css';

// The rebuilt procurement & supplier management page (the Star team's
// revised draft, star-software-procurement-supplier-management-revised.html).
// Their words are extracted verbatim into psmPage.json; the design is ours:
// the site's one light hero (ProductHero), then one drawn
// visual per section, each revealing its content a piece at a time.
// Separate from /procurement-automation. Shown at its own address since Nov 18 (no earlier page).

// The FAQ's answers are plain text ([question, answer] pairs).
const FAQ = { ...P.faq, items: textFaqs(P.faq.items, 'ps-faq') };

// The governance section's drawn record reuses the PO 88213 exception from
// "How it works", so the two read as the same case.
const { compare, resolve } = P.how;
const RECORD = {
  doc: resolve.doc,
  rule: compare.rules[0].slice(0, 3),
  row: resolve.rows[0],
  reject: resolve.reject,
  accept: resolve.accept,
  assigned: resolve.assigned,
  stamp: resolve.stamp,
};

export default function PsmPreview() {
  return (
    <CertPage title={P.title} className="psm-x">
      <PsHero hero={P.hero} strip={P.strip} />
      <PsDocs documents={P.documents} />
      <PsFlow flow={P.flow} />
      <PsHow how={P.how} />
      <PsTasks tasks={P.tasks} />
      <PsRoi roi={P.roi} />
      <PsIndustries industries={P.industries} />
      <PsCases cases={P.cases} />
      <PsGovern governance={P.governance} record={RECORD} />
      <PageFaq faq={FAQ} label="procurement and supplier management automation" />
      <PsCta cta={P.cta} />
    </CertPage>
  );
}
