import React from 'react';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import IxHero from '../components/industry/IxHero';
import PxHook from '../components/pharma/PxHook';
import PxReview from '../components/pharma/PxReview';
import PxRack from '../components/pharma/PxRack';
import PxCycle from '../components/pharma/PxCycle';
import PxEvidence from '../components/pharma/PxEvidence';
import PxTray from '../components/pharma/PxTray';
import PxStack from '../components/pharma/PxStack';
import PxDeck from '../components/pharma/PxDeck';
import PxBridge from '../components/pharma/PxBridge';
import PxCost from '../components/pharma/PxCost';
import PxProof from '../components/pharma/PxProof';
import PxLand from '../components/pharma/PxLand';
import PxTable from '../components/pharma/PxTable';
import IxDemo from '../components/industry/IxDemo';
import { PageFaq } from '../components/faq/Faq';
import IxClosing from '../components/industry/IxClosing';
import PAGES from '../data/industryPages.json';
import { LP_PAGES } from '../data/lpPages';
import './IndustryPreview.css';
import './PharmaPreview.css';

// The pharmaceutical manufacturing page, redesigned on its own (the other
// industry pages keep the shared template in IndustryPreview.jsx). Its words
// are the Star team's, read from the same industryPages.json entry and never
// changed here: only the design is new. The hero is the shared industry
// hero, as on the live page; sections not yet redesigned still render with
// the shared industry components.

const SLUG = 'pharmaceutical-manufacturing';
const PAGE = PAGES[SLUG];

function IndustryFaq({ s }) {
  // allInHtml: the questions behind "Show all" are in the page's HTML too
  return <PageFaq faq={s} label="Pharmaceutical manufacturing" allInHtml />;
}

const SECTIONS = {
  ladder: PxReview,
  stats: PxEvidence,
  pains: PxTray,
  bots: PxDeck,
  steps: PxBridge,
  roi: PxCost,
  proof: PxProof,
  erps: PxLand,
  compare: PxTable,
  demo: IxDemo,
  faq: IndustryFaq,
  closing: IxClosing,
};
// The three feature sections, in page order: the checks before QC signs
// (the test-tube rack), supplier packets (the requalification ring), and
// answers for QA, IT and the auditor (how Star is set up, working).

export default function PharmaPreview() {
  const title = LP_PAGES.find((p) => p.slug === SLUG)?.title || 'Star Software';

  let features = 0;
  let band = false;
  const body = PAGE.sections.map((s, i) => {
    const key = `${s.type}-${i}`;
    if (s.type === 'demo') { band = false; return <IxDemo key={key} s={s} />; }
    band = !band;
    if (s.type === 'features') {
      const Section = [PxRack, PxCycle, PxStack][features];
      features += 1;
      return <Section key={key} s={s} band={band} />;
    }
    const Section = SECTIONS[s.type];
    return Section ? <Section key={key} s={s} band={band} slug={SLUG} /> : null;
  });

  return (
    <CertPage title={title} className="ind-x px-x">
      <div className="ix-page">
        <IxHero hero={PAGE.hero} theme={THEMES[SLUG]} crumb="Pharmaceutical Manufacturing" />
        <PxHook hook={PAGE.hook} strip={PAGE.strip} />
        {body}
      </div>
    </CertPage>
  );
}
