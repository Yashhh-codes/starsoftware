import React from 'react';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import MfHero from '../components/metalfab/MfHero';
import IxHook from '../components/industry/IxHook';
import MfLadder from '../components/metalfab/MfLadder';
import MfBinder from '../components/metalfab/MfBinder';
import IxFeatures from '../components/industry/IxFeatures';
import IxStats from '../components/industry/IxStats';
import IxPains from '../components/industry/IxPains';
import IxBots from '../components/industry/IxBots';
import IxSteps from '../components/industry/IxSteps';
import IxRoi from '../components/industry/IxRoi';
import IxProof from '../components/industry/IxProof';
import IxErps from '../components/industry/IxErps';
import IxCompare from '../components/industry/IxCompare';
import IxDemo from '../components/industry/IxDemo';
import { PageFaq } from '../components/faq/Faq';
import IxClosing from '../components/industry/IxClosing';
import PAGES from '../data/industryPages.json';
import { LP_PAGES } from '../data/lpPages';
import './IndustryPreview.css';
import './MetalFabPreview.css';

// The metal fabrication page, redesigned on its own (the other five
// industry pages keep the shared template in IndustryPreview.jsx). Its words
// are the Star team's, read from the same industryPages.json entry and never
// changed here: only the design is new. Sections not yet redesigned still
// render with the shared industry components.

const SLUG = 'metal-fabrication';
const PAGE = PAGES[SLUG];

function IndustryFaq({ s }) {
  return <PageFaq faq={s} label="Metal fabrication" />;
}

const SECTIONS = {
  ladder: MfLadder,
  stats: IxStats,
  pains: IxPains,
  bots: IxBots,
  steps: IxSteps,
  roi: IxRoi,
  proof: IxProof,
  erps: IxErps,
  compare: IxCompare,
  demo: IxDemo,
  faq: IndustryFaq,
  closing: IxClosing,
};
const FEATURE_VARIANTS = ['binder', 'ledger', 'tiles'];

export default function MetalFabPreview() {
  const title = LP_PAGES.find((p) => p.slug === SLUG)?.title || 'Star Software';

  let features = 0;
  let band = false;
  const body = PAGE.sections.map((s, i) => {
    const key = `${s.type}-${i}`;
    if (s.type === 'demo') { band = false; return <IxDemo key={key} s={s} />; }
    band = !band;
    if (s.type === 'features') {
      const variant = FEATURE_VARIANTS[features % FEATURE_VARIANTS.length];
      features += 1;
      if (variant === 'binder') return <MfBinder key={key} s={s} band={band} />;
      return <IxFeatures key={key} s={s} variant={variant} band={band} />;
    }
    const Section = SECTIONS[s.type];
    return Section ? <Section key={key} s={s} band={band} slug={SLUG} /> : null;
  });

  return (
    <CertPage title={title} className="ind-x mf-x">
      <div className="ix-page">
        <MfHero hero={PAGE.hero} theme={THEMES[SLUG]} crumb="Metal Fabrication" />
        <IxHook hook={PAGE.hook} strip={PAGE.strip} />
        {body}
      </div>
    </CertPage>
  );
}
