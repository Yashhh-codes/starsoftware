import React, { useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { PageFaq, textFaqs } from '../components/faq/Faq';
import { usePrefersReducedMotion, useReveal } from '../hooks/useMotion';
import { BOOKING_URL, FAQS } from '../data/coaLanding';
import { C_RESOURCES } from '../data/coaX';
import * as C from '../data/coaPage';
import { regFaq } from '../data/coaRegulations';
import { COA_FAQS } from '../data/starFaqs';
import CxHero from '../components/coax/Hero';
import CxTry from '../components/coax/Try';
import CxPassFail from '../components/coax/PassFail';
import CxDecide from '../components/coax/Decide';
import CxRegs from '../components/coax/Regulations';
import CxControls from '../components/coax/Controls';
import CxAgents from '../components/coax/Agents';
import CxInteg from '../components/coax/Integrations';
import Resources from '../components/mtrx/Resources';
import CxContact from '../components/coax/Contact';
import SectionNav from '../components/mtrx/SectionNav';
import { HeadStyle } from '../components/mtrx/SecHead';
import './MtrLanding.css';
import './CoaLanding.css';
import './MtrX.css';
import './CoaX.css';

// The COA automation page (/coa-automation), as the Star team redesigned it
// and Robin approved (Yash, Nov 27-28; their repository, commit e892704),
// fitted into this site: the site's navbar, footer, breadcrumb, FAQ and
// page tags (src/data/pageMeta.js), and its forms send leads through
// src/utils/leads.js. Sections: the hero, the extraction demo to try, why
// "Pass" isn't release, how the AI decides, regulations by industry,
// compliance controls, the agents, integrations, resources, the FAQ and the
// closing invitation to send a sample. Their sections live in
// src/components/coax (styles: CoaX.css); the head style, resources and
// section nav are shared with their MTR page (src/components/mtrx).

const SECTIONS = [
  { id: 'try', label: 'Try it' },
  { id: 'pass-fail', label: 'Pass vs release' },
  { id: 'decide', label: 'How AI decides' },
  { id: 'regulations', label: 'Regulations' },
  { id: 'controls', label: 'Controls' },
  { id: 'agents', label: 'Agents' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'resources', label: 'Resources' },
  { id: 'faq', label: 'FAQ' },
];

// The Star team's questions for this page first, then the COA questions the
// site already answered (regulations, the page's own and their FAQ page's),
// without repeats.
const seen = new Set();
const faq = {
  heading: FAQS.title,
  links: [['All COA FAQs', '/resources/?faq=coa#faqs']],
  items: [...textFaqs(FAQS.items, 'coa-page', { q: 'q', a: 'a' }), ...regFaq, ...C.faq.items, ...COA_FAQS].filter((item) => {
    const key = item.question.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }),
};

export default function CoaLanding() {
  const pageRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  useReveal(pageRef);

  return (
    // mt-anim turns the reveals on; without it (reduced motion) everything
    // simply shows.
    <div ref={pageRef} className={`mtr-page coa-page${reduced ? '' : ' mt-anim'}`}>
      <Navbar variant="solid" />
      <HeadStyle.Provider value="statement">
        <main className="mtr-main">
          <CxHero />
          <SectionNav items={SECTIONS} cta={{ href: BOOKING_URL, label: 'Book a demo' }} />
          <CxTry />
          <CxPassFail />
          <CxDecide />
          <CxRegs />
          <CxControls />
          <CxAgents />
          <CxInteg />
          <Resources data={C_RESOURCES} covers={[0, 'paper', 'clock', 'flow']} />
          <PageFaq faq={faq} label="COA automation" lede={FAQS.lede} allInHtml schema />
          <CxContact />
        </main>
      </HeadStyle.Provider>
      <Footer />
    </div>
  );
}
