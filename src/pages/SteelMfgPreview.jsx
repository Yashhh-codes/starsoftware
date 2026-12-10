import React from 'react';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import IxHero from '../components/industry/IxHero';
import SxHook from '../components/steelmfg/SxHook';
import SxGauge from '../components/steelmfg/SxGauge';
import SxProof from '../components/steelmfg/SxProof';
import SxFolders from '../components/steelmfg/SxFolders';
import SxBots from '../components/steelmfg/SxBots';
import SxFlow from '../components/steelmfg/SxFlow';
import SxCalc from '../components/steelmfg/SxCalc';
import SxRated from '../components/steelmfg/SxRated';
import SxErps from '../components/steelmfg/SxErps';
import IxCompare from '../components/industry/IxCompare';
import IxDemo from '../components/industry/IxDemo';
import { PageFaq } from '../components/faq/Faq';
import IxClosing from '../components/industry/IxClosing';
import PAGES from '../data/industryPages.json';
import { LP_PAGES } from '../data/lpPages';
import './IndustryPreview.css';
import './SteelMfgPreview.css';

// The steel and metal manufacturing page, redesigned on its own (the other
// industry pages keep the shared template in IndustryPreview.jsx). Its words
// are the Star team's, read from the same industryPages.json entry and never
// changed here: only the design is new, and none of it is shared with the
// two other metals pages. The hero is the shared industry hero, as on the
// live page; sections not yet redesigned still render with the shared
// industry components.

const SLUG = 'steel-metal-manufacturing';
const PAGE = PAGES[SLUG];

function IndustryFaq({ s }) {
  // allInHtml: the questions behind "Show all" are in the page's HTML too
  return <PageFaq faq={s} label="Steel and metal manufacturing" allInHtml />;
}

const SECTIONS = {
  ladder: SxGauge,
  stats: SxProof,
  pains: SxFolders,
  bots: SxBots,
  steps: SxFlow,
  roi: SxCalc,
  proof: SxRated,
  erps: SxErps,
  compare: IxCompare,
  demo: IxDemo,
  faq: IndustryFaq,
  closing: IxClosing,
};

export default function SteelMfgPreview() {
  const title = LP_PAGES.find((p) => p.slug === SLUG)?.title || 'Star Software';

  let band = false;
  const body = PAGE.sections.map((s, i) => {
    const key = `${s.type}-${i}`;
    if (s.type === 'demo') { band = false; return <IxDemo key={key} s={s} />; }
    band = !band;
    const Section = SECTIONS[s.type];
    return Section ? <Section key={key} s={s} band={band} slug={SLUG} /> : null;
  });

  return (
    <CertPage title={title} className="ind-x sx-x">
      <div className="ix-page">
        <IxHero hero={PAGE.hero} theme={THEMES[SLUG]} crumb="Steel & Metal Manufacturing" />
        <SxHook hook={PAGE.hook} strip={PAGE.strip} />
        {body}
      </div>
    </CertPage>
  );
}
