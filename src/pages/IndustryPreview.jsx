import React from 'react';
import { Link, useParams } from 'react-router-dom';
import CertPage from '../components/certs/CertPage';
import { THEMES } from '../components/industry/themes';
import IxHero from '../components/industry/IxHero';
import IxHook from '../components/industry/IxHook';
import IxLadder from '../components/industry/IxLadder';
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

// The six industry pages, rebuilt (/industries/:slug). The Star
// team's pages (src/data/lp/<slug>.html, still live at /industries/<slug>)
// share one structure with each industry's own words, so one page renders
// any of them from industryPages.json (extracted from their pages, words
// unchanged). Each industry keeps its own character: its hero canvas motif
// (components/industry/themes.js, in the one site palette on the light hero)
// and its own paperwork drawn in the document visuals. Shown at the page's main address (Nov 18); the page it replaced is under /old/.

// The FAQ, in the site's FAQ section under the industry's name.
const INDUSTRY = {
  'metal-fabrication': 'Metal fabrication',
  'metal-service-centers': 'Metal service centers',
  'steel-metal-manufacturing': 'Steel and metal manufacturing',
  'pharmaceutical-manufacturing': 'Pharmaceutical manufacturing',
  construction: 'Construction',
  'wholesale-distribution': 'Wholesale distribution',
};
// The breadcrumb's last step, by the navbar's Solutions menu labels.
const CRUMB = {
  'metal-fabrication': 'Metal Fabrication',
  'metal-service-centers': 'Metal Service Centers',
  'steel-metal-manufacturing': 'Steel & Metal Manufacturing',
  'pharmaceutical-manufacturing': 'Pharmaceutical Manufacturing',
  construction: 'Construction',
  'wholesale-distribution': 'Wholesale Distribution',
};
function IndustryFaq({ s, slug }) {
  return <PageFaq faq={s} label={INDUSTRY[slug] || 'Star Software'} />;
}

const SECTIONS = {
  ladder: IxLadder,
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
// A page's feature sections are each drawn differently, in this order.
const FEATURE_VARIANTS = ['binder', 'ledger', 'tiles'];

function NotFound() {
  return (
    <CertPage title="Page not found | Star Software" className="ind-x">
      <section className="ix-missing">
        <div className="wrap">
          <h1>Page not found</h1>
          <p>There&rsquo;s no industry page at this address.</p>
          <Link className="btn btn-primary" to="/">Go to the homepage</Link>
        </div>
      </section>
    </CertPage>
  );
}

export default function IndustryPreview() {
  const { slug } = useParams();
  const page = Object.prototype.hasOwnProperty.call(PAGES, slug) ? PAGES[slug] : null;
  if (!page) return <NotFound />;
  const theme = THEMES[slug];
  const title = LP_PAGES.find((p) => p.slug === slug)?.title || 'Star Software';

  let features = 0;
  let band = false;
  const body = page.sections.map((s, i) => {
    const key = `${s.type}-${i}`;
    if (s.type === 'demo') { band = false; return <IxDemo key={key} s={s} />; }
    band = !band;
    if (s.type === 'features') {
      const variant = FEATURE_VARIANTS[features % FEATURE_VARIANTS.length];
      features += 1;
      return <IxFeatures key={key} s={s} variant={variant} band={band} />;
    }
    const Section = SECTIONS[s.type];
    return Section ? <Section key={key} s={s} band={band} slug={slug} /> : null;
  });

  return (
    <CertPage title={title} className="ind-x">
      <div className="ix-page" key={slug}>
        <IxHero hero={page.hero} theme={theme} crumb={CRUMB[slug]} />
        <IxHook hook={page.hook} strip={page.strip} />
        {body}
      </div>
    </CertPage>
  );
}
