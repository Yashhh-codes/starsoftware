import React from 'react';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import IxHero from '../components/industry/IxHero';
import IxHook from '../components/industry/IxHook';
import MfLadder from '../components/metalfab/MfLadder';
import MfBinder from '../components/metalfab/MfBinder';
import MfStats from '../components/metalfab/MfStats';
import MfPains from '../components/metalfab/MfPains';
import MfLeaks from '../components/metalfab/MfLeaks';
import MfFloor from '../components/metalfab/MfFloor';
import MfBots from '../components/metalfab/MfBots';
import MfSteps from '../components/metalfab/MfSteps';
import MfRoi from '../components/metalfab/MfRoi';
import MfProof from '../components/metalfab/MfProof';
import MfErps from '../components/metalfab/MfErps';
import MfCompare from '../components/metalfab/MfCompare';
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
// changed here: only the design is new. The hero is the shared industry
// hero, as on the live page; sections not yet redesigned also still render
// with the shared industry components.

const SLUG = 'metal-fabrication';
const PAGE = PAGES[SLUG];

function IndustryFaq({ s }) {
  // allInHtml: the questions behind "Show all" are in the page's HTML too
  return <PageFaq faq={s} label="Metal fabrication" allInHtml />;
}

const SECTIONS = {
  ladder: MfLadder,
  stats: MfStats,
  pains: MfPains,
  bots: MfBots,
  steps: MfSteps,
  roi: MfRoi,
  proof: MfProof,
  erps: MfErps,
  compare: MfCompare,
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
      if (variant === 'ledger') return <MfLeaks key={key} s={s} band={band} />;
      return <MfFloor key={key} s={s} band={band} />;
    }
    const Section = SECTIONS[s.type];
    return Section ? <Section key={key} s={s} band={band} slug={SLUG} /> : null;
  });

  return (
    <CertPage title={title} className="ind-x mf-x">
      <div className="ix-page">
        <IxHero hero={PAGE.hero} theme={THEMES[SLUG]} crumb="Metal Fabrication" />
        <IxHook hook={PAGE.hook} strip={PAGE.strip} />
        {body}
      </div>
    </CertPage>
  );
}
