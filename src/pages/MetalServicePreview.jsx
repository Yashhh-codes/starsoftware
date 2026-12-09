import React from 'react';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import IxHero from '../components/industry/IxHero';
import MsHook from '../components/metalservice/MsHook';
import MsDepth from '../components/metalservice/MsDepth';
import MsBoard from '../components/metalservice/MsBoard';
import MsTickets from '../components/metalservice/MsTickets';
import MsBots from '../components/metalservice/MsBots';
import MsRoute from '../components/metalservice/MsRoute';
import MsTape from '../components/metalservice/MsTape';
import MsCert from '../components/metalservice/MsCert';
import MsArrivals from '../components/metalservice/MsArrivals';
import MsVersus from '../components/metalservice/MsVersus';
import IxDemo from '../components/industry/IxDemo';
import { PageFaq } from '../components/faq/Faq';
import IxClosing from '../components/industry/IxClosing';
import PAGES from '../data/industryPages.json';
import { LP_PAGES } from '../data/lpPages';
import './IndustryPreview.css';
import './MetalServicePreview.css';

// The metal service centers page, redesigned on its own (the other industry
// pages keep the shared template in IndustryPreview.jsx). Its words are the
// Star team's, read from the same industryPages.json entry and never changed
// here: only the design is new. The hero is the shared industry hero, as on
// the live page; sections not yet redesigned also still render with the
// shared industry components.

const SLUG = 'metal-service-centers';
const PAGE = PAGES[SLUG];

function IndustryFaq({ s }) {
  // allInHtml: the questions behind "Show all" are in the page's HTML too
  return <PageFaq faq={s} label="Metal service centers" allInHtml />;
}

const SECTIONS = {
  ladder: MsDepth,
  stats: MsBoard,
  pains: MsTickets,
  bots: MsBots,
  steps: MsRoute,
  roi: MsTape,
  proof: MsCert,
  erps: MsArrivals,
  compare: MsVersus,
  demo: IxDemo,
  faq: IndustryFaq,
  closing: IxClosing,
};

export default function MetalServicePreview() {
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
    <CertPage title={title} className="ind-x ms-x">
      <div className="ix-page">
        <IxHero hero={PAGE.hero} theme={THEMES[SLUG]} crumb="Metal Service Centers" />
        <MsHook hook={PAGE.hook} strip={PAGE.strip} />
        {body}
      </div>
    </CertPage>
  );
}
