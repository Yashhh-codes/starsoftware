import React from 'react';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import IxHero from '../components/industry/IxHero';
import CxHook from '../components/construction/CxHook';
import CxLevels from '../components/construction/CxLevels';
import CxPackage from '../components/construction/CxPackage';
import CxLeaks from '../components/construction/CxLeaks';
import CxRelease from '../components/construction/CxRelease';
import IxFeatures from '../components/industry/IxFeatures';
import CxMath from '../components/construction/CxMath';
import CxDay from '../components/construction/CxDay';
import CxBots from '../components/construction/CxBots';
import CxFlow from '../components/construction/CxFlow';
import CxCost from '../components/construction/CxCost';
import CxProof from '../components/construction/CxProof';
import CxErp from '../components/construction/CxErp';
import CxTable from '../components/construction/CxTable';
import IxDemo from '../components/industry/IxDemo';
import { PageFaq } from '../components/faq/Faq';
import IxClosing from '../components/industry/IxClosing';
import PAGES from '../data/industryPages.json';
import { LP_PAGES } from '../data/lpPages';
import './IndustryPreview.css';
import './ConstructionPreview.css';

// The construction page, redesigned on its own (the other industry pages
// keep the shared template in IndustryPreview.jsx). Its words are the Star
// team's, read from the same industryPages.json entry and never changed
// here: only the design is new. The hero is the shared industry hero, as on
// the live page; sections not yet redesigned still render with the shared
// industry components.

const SLUG = 'construction';
const PAGE = PAGES[SLUG];

function IndustryFaq({ s }) {
  // allInHtml: the questions behind "Show all" are in the page's HTML too
  return <PageFaq faq={s} label="Construction" allInHtml />;
}

// the proof closes with the page's own G2 rating (the hero's)
function Proof(props) {
  return <CxProof {...props} g2={PAGE.hero?.trust?.g2} />;
}

// the ERP section lands the cert bot's own example record
function Erps(props) {
  const bots = PAGE.sections.find((x) => x.type === 'bots');
  const cert = bots?.tabs?.find((t) => /cert/i.test(t.label)) || bots?.tabs?.[0];
  return <CxErp {...props} sample={cert?.flow} />;
}

const SECTIONS = {
  ladder: CxLevels,
  stats: CxMath,
  pains: CxDay,
  bots: CxBots,
  steps: CxFlow,
  roi: CxCost,
  proof: Proof,
  erps: Erps,
  compare: CxTable,
  demo: IxDemo,
  faq: IndustryFaq,
  closing: IxClosing,
};
// The shared feature sections, drawn as on the shared template until each
// is redesigned.
const FEATURE_VARIANTS = ['binder', 'ledger', 'tiles'];

export default function ConstructionPreview() {
  const title = LP_PAGES.find((p) => p.slug === SLUG)?.title || 'Star Software';

  let features = 0;
  let band = false;
  const body = PAGE.sections.map((s, i) => {
    const key = `${s.type}-${i}`;
    if (s.type === 'demo') { band = false; return <IxDemo key={key} s={s} />; }
    band = !band;
    if (s.type === 'features') {
      // inside a bid package, the leaks the bots close, submittals to closeout
      const Own = [CxPackage, CxLeaks, CxRelease][features];
      if (Own) { features += 1; return <Own key={key} s={s} band={band} />; }
      const variant = FEATURE_VARIANTS[features % FEATURE_VARIANTS.length];
      features += 1;
      return <IxFeatures key={key} s={s} variant={variant} band={band} />;
    }
    const Section = SECTIONS[s.type];
    return Section ? <Section key={key} s={s} band={band} slug={SLUG} /> : null;
  });

  return (
    <CertPage title={title} className="ind-x cx-x">
      <div className="ix-page">
        <IxHero hero={PAGE.hero} theme={THEMES[SLUG]} crumb="Construction" />
        <CxHook hook={PAGE.hook} strip={PAGE.strip} />
        {body}
      </div>
    </CertPage>
  );
}
