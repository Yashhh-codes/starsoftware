import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { IconSprite } from '../components/mtr-campaign/icons';
import { usePrefersReducedMotion, useReveal } from '../hooks/useMotion';
import { DEMO_PATH } from '../data/demo';
import RfqHero from './components/RfqHero';
import Coverage from './components/Coverage';
import RfqFaq from './components/RfqFaq';
import SectionNav from './components/SectionNav';
import Investigate from './components/Investigate';
import DrawingCost from './components/DrawingCost';
import Radar from './components/Radar';
import Roi from './components/Roi';
import Contact from './components/Contact';
import { COVERAGE, FAQ, HERO, WIN } from './data/rfqLanding';
import './css/RfqLanding.css';
import './css/MtrLanding.css';
import './css/MtrX.css';
import './css/RfqX.css';
import './css/RfqStarPage.css';
import { usePageMeta } from '../utils/pageMeta';

const SECTIONS = [
  { id: 'investigation', label: 'How Star investigates' },
  { id: 'drawing', label: 'Drawing to cost' },
  { id: 'radar', label: 'Quote risk radar' },
  { id: 'roi', label: 'ROI' },
  { id: 'coverage', label: 'Processes & industries' },
  { id: 'faq', label: 'FAQ', selector: '.page-faq-wrap' },
  { id: 'contact', label: 'Try it on your RFQ' },
];

// The RFQ to quote page as the Star team redesigned it (their
// src/pages/RfqLanding.jsx, Nov 25), ported in isolation: everything of
// theirs lives in src/star-rfq/, and all of its CSS is scoped under
// .rfq26 (keyframes prefixed rfq26-), so none of it can reach another page.
// The site shell is ours: our navbar (solid, white), footer, breadcrumb,
// demo path and font tokens.
export default function RfqStarPage() {
  const { hash } = useLocation();
  const pageRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  useReveal(pageRef);

  usePageMeta('RFQ to quote automation | Star Software');

  // A #section in the address scrolls to it once the page has drawn.
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <Navbar variant="solid" />
      <div className="rfq26">
        <div ref={pageRef} className={`rqx-page${reduced ? '' : ' mt-anim'}`}>
          <div className="rq-page rq-cert">
            <IconSprite />
          </div>
          <main>
            <div className="rq-page rq-cert">
              <RfqHero hero={HERO} win={WIN} />
            </div>
            <SectionNav items={SECTIONS} cta={{ href: DEMO_PATH, label: 'Book a demo' }} />
            <Investigate />
            <DrawingCost />
            <Radar />
            <Roi />
            <div className="rq-page rq-cert">
              <Coverage coverage={COVERAGE} />
            </div>
            <RfqFaq faq={FAQ} />
            <Contact />
          </main>
        </div>
      </div>
      <Footer />
    </>
  );
}
