import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { Navigate, Routes, Route, useLocation, useNavigate, useNavigationType, useParams } from 'react-router-dom';
import { LP_PAGES } from './data/lpPages';
import { articlePath, storyPath } from './data/sitePaths';
import { RouteMeta } from './utils/pageMeta';
import DemoDialog from './components/demo/DemoDialog';
import TestModeNote from './components/TestModeNote';
import FloatingTalk from './components/FloatingTalk';
import CookieConsent from './components/CookieConsent';

// Every page is loaded when visited, so each one brings only its own code and
// styles. The prerender (scripts/prerender.mjs) links the page's own files in
// its HTML, so the browser fetches them alongside the main script instead of
// after it: page() records which page file each address rendered.
const PAGE_FILES = import.meta.glob(['./pages/*.jsx', './star-rfq/RfqStarPage.jsx']);
export const renderedPages = new Set();
function page(file) {
  if (!PAGE_FILES[file]) throw new Error(`App: no page file ${file}`);
  const Lazy = lazy(PAGE_FILES[file]);
  function Page(props) {
    if (import.meta.env.SSR) renderedPages.add(file);
    return <Lazy {...props} />;
  }
  return Page;
}

const Home = page('./pages/Home.jsx');
const ResourceHub = page('./pages/ResourceHub.jsx');
const ArticleDetail = page('./pages/ArticleDetail.jsx');
const StoryDetail = page('./pages/StoryDetail.jsx');
const MtrAutomation = page('./pages/MtrAutomation.jsx');
const RfqAutomation = page('./pages/RfqAutomation.jsx');
// The -old pages are the first MTR and COA pages; the -v2 pages are the Star
// team's own versions (their RFQ page too).
const MtrAutomationOld = page('./pages/MtrAutomationOld.jsx');
const CoaAutomationOld = page('./pages/CoaAutomationOld.jsx');
const MtrLanding = page('./pages/MtrLanding.jsx');
const CoaLanding = page('./pages/CoaLanding.jsx');
const About = page('./pages/About.jsx');
const MtrCampaign = page('./pages/MtrCampaign.jsx');
const RfqLanding = page('./pages/RfqLanding.jsx');
const LegacyPage = page('./pages/LegacyPage.jsx');
// Our redesigned pages.
const ApPreview = page('./pages/ApPreview.jsx');
const RfqPreview = page('./pages/RfqPreview.jsx');
const ProcurementPreview = page('./pages/ProcurementPreview.jsx');
const OnboardingPreview = page('./pages/OnboardingPreview.jsx');
const ArPreview = page('./pages/ArPreview.jsx');
const CashAppPreview = page('./pages/CashAppPreview.jsx');
// The By-Team pages (Robin, Nov 12) and the industry pages, rebuilt.
const CfoPreview = page('./pages/CfoPreview.jsx');
const OpsPreview = page('./pages/OpsPreview.jsx');
const QualityPreview = page('./pages/QualityPreview.jsx');
const EstimatingPreview = page('./pages/EstimatingPreview.jsx');
const SalesOrderPreview = page('./pages/SalesOrderPreview.jsx');
const PsmPreview = page('./pages/PsmPreview.jsx');
const IndustryPreview = page('./pages/IndustryPreview.jsx');
// The metal fabrication page, redesigned on its own (Dec 2026); the other
// industry pages keep IndustryPreview.
const MetalFabPreview = page('./pages/MetalFabPreview.jsx');
// The metal service centers page, redesigned on its own (Dec 2026).
const MetalServicePreview = page('./pages/MetalServicePreview.jsx');
// The steel and metal manufacturing page, redesigned on its own (Dec 2026).
const SteelMfgPreview = page('./pages/SteelMfgPreview.jsx');
const PharmaPreview = page('./pages/PharmaPreview.jsx');
const ConstructionPreview = page('./pages/ConstructionPreview.jsx');
// The Star team's book-a-demo flow and career page (Nov 2026).
const BookDemo = page('./pages/BookDemo.jsx');
const DemoThankYou = page('./pages/DemoThankYou.jsx');
const Career = page('./pages/Career.jsx');
const Contact = page('./pages/Contact.jsx');
const PrivacyPolicy = page('./pages/PrivacyPolicy.jsx');
const RfqStarPage = page('./star-rfq/RfqStarPage.jsx');

const later = (element) => <Suspense fallback={null}>{element}</Suspense>;

// Earlier addresses of articles and stories (/resources/<slug>,
// /resources/stories/<slug>) now point to their old-site addresses.
function ArticleMoved() {
  const { slug } = useParams();
  const { hash } = useLocation();
  return <Navigate to={articlePath(slug) + hash} replace />;
}
function StoryMoved() {
  const { slug } = useParams();
  const { hash } = useLocation();
  return <Navigate to={storyPath(slug) + hash} replace />;
}

// Every page address ends in "/", as on the old WordPress site, so the address
// bar and shared links match the ones Google has indexed. In-app links may
// leave the slash off; this adds it without a reload. (The server does the
// same for direct visits; see trailingSlash in vercel.json.)
function TrailingSlash() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  useLayoutEffect(() => {
    if (pathname.endsWith('/') || /\.[a-z0-9]+$/i.test(pathname)) return;
    navigate(`${pathname}/${search}${hash}`, { replace: true });
  }, [pathname, search, hash, navigate]);
  return null;
}

// /preview/industries/<slug>, the review address, now points to /industries/<slug>.
function PreviewIndustry() {
  const { slug } = useParams();
  return <Navigate to={`/industries/${slug}`} replace />;
}

// React Router keeps the scroll position when the page changes, so a link
// clicked halfway down one page opened the next one halfway down too. New
// pages start at the top; back/forward (POP) is left to the browser, and a
// #fragment link is left for the page to scroll to its target.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType === 'POP' || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, navigationType]);

  return null;
}

export default function App() {
  return (
    <div className="app-shell">
      <TrailingSlash />
      <RouteMeta />
      <ScrollToTop />
      {/* The demo form, opened over any page by its "Book a demo" buttons. */}
      <DemoDialog />
      {/* Says forms send nothing, on the demo address and local builds. */}
      <TestModeNote />
      <Routes>
        <Route path="/" element={later(<Home />)} />
        {/* The MTR page keeps its old-site address (client, Nov 16); the short one redirects. */}
        {/* The MTR and COA pages the client approved (their redesigns were withdrawn, Nov 20). */}
        <Route path="/mtr-automation-material-test-certificate-automation" element={later(<MtrAutomation />)} />
        <Route path="/old/mtr-automation-material-test-certificate-automation" element={<Navigate to="/mtr-automation-material-test-certificate-automation" replace />} />
        <Route path="/mtr-automation" element={<Navigate to="/mtr-automation-material-test-certificate-automation" replace />} />
        {/* Discontinued products (client, Nov 16): their old addresses go to the homepage. */}
        <Route path="/kyc-verification-automation" element={<Navigate to="/" replace />} />
        <Route path="/transcript-processing" element={<Navigate to="/" replace />} />
        {/* COA: the Star team's redesign, approved by Robin (Yash, Nov 28). */}
        <Route path="/coa-automation" element={later(<CoaLanding />)} />
        <Route path="/old/coa-automation" element={<Navigate to="/coa-automation" replace />} />
        {/* RFQ to quote: the Star team's redesigned page is live (Yash, Nov 25); ours moves to /redesign. */}
        <Route path="/rfq-to-quote" element={later(<RfqStarPage />)} />
        <Route path="/rfq-to-quote/redesign" element={later(<RfqPreview />)} />
        <Route path="/old/rfq-to-quote" element={later(<RfqAutomation />)} />
        <Route path="/mtr-automation-old" element={later(<MtrAutomationOld />)} />
        <Route path="/coa-automation-old" element={later(<CoaAutomationOld />)} />
        <Route path="/mtr-automation-v2" element={later(<MtrLanding />)} />
        <Route path="/coa-automation-v2" element={<Navigate to="/coa-automation" replace />} />
        {/* Redesigned pages (Vishal, Nov 18): the /preview addresses used for review now point to them. */}
        <Route path="/preview/mtr-automation" element={<Navigate to="/mtr-automation-material-test-certificate-automation" replace />} />
        <Route path="/preview/coa-automation" element={<Navigate to="/coa-automation" replace />} />
        <Route path="/preview/ap-automation" element={<Navigate to="/ap-automation/redesign" replace />} />
        <Route path="/ap-automation/redesign" element={later(<ApPreview />)} />
        <Route path="/preview/rfq-to-quote" element={<Navigate to="/rfq-to-quote/redesign" replace />} />
        {/* Procurement: the Star team's redesigned page is live (client, Nov 20); ours moves to /redesign. */}
        <Route path="/preview/procurement-automation" element={<Navigate to="/procurement-automation/redesign" replace />} />
        <Route path="/procurement-automation/redesign" element={later(<ProcurementPreview />)} />
        <Route
          path="/procurement-automation"
          element={later(
            <LegacyPage
              slug="procurement-automation-2026"
              title="AI Procurement Automation Software | Supplier & PO Automation | Star Software"
              faq={{
                label: 'Procurement Automation',
                lede: 'The questions procurement, quality and finance teams ask most often, including the ones they ask AI assistants.',
                links: [['Browse all FAQs in Resources', '/resources/#faqs']],
              }}
              leadForm
            />
          )}
        />
        {/* Supplier onboarding: the Star team's redesigned page is live (Yash, Nov 25); ours moves to /redesign. */}
        <Route path="/preview/supplier-onboarding-automation" element={<Navigate to="/supplier-onboarding-automation/redesign" replace />} />
        <Route path="/supplier-onboarding-automation/redesign" element={later(<OnboardingPreview />)} />
        <Route
          path="/supplier-onboarding-automation"
          element={later(
            <LegacyPage
              slug="supplier-onboarding-automation-2026"
              title="Supplier Onboarding Automation Software | AI Vendor Onboarding | Star Software"
              faq={{
                label: 'Supplier onboarding',
                lede: 'Answers to the questions procurement and finance teams ask most, including the ones they ask AI assistants.',
                links: [['Browse all FAQs in Resources', '/resources/#faqs']],
              }}
              leadForm
            />
          )}
        />
        {/* AR: the Star team's redesigned page is live (Yash, Nov 24); ours moves to /redesign. */}
        <Route path="/preview/ar-automation" element={<Navigate to="/ar-automation/redesign" replace />} />
        <Route path="/ar-automation/redesign" element={later(<ArPreview />)} />
        <Route
          path="/ar-automation"
          element={later(
            <LegacyPage
              slug="ar-automation-2026"
              title="Accounts Receivable Automation for Metals, Pharma & Distribution | Star Software"
              rootClass="lp-ar-automation-2026 ap-ours ap-x ar-x"
              faq={{
                label: 'AR automation',
                lede: 'Answers to the questions finance and operations teams ask search engines and AI assistants such as ChatGPT, Claude, Grok and Perplexity.',
                links: [['Browse all FAQs in Resources', '/resources/?faq=invoice#faqs']],
              }}
              leadForm
            />
          )}
        />
        <Route path="/preview/cash-application" element={<Navigate to="/cash-application" replace />} />
        <Route path="/cash-application" element={later(<CashAppPreview />)} />
        <Route path="/preview/cfo-finance-automation" element={<Navigate to="/cfo-finance-automation" replace />} />
        <Route path="/cfo-finance-automation" element={later(<CfoPreview />)} />
        <Route path="/preview/operations-manufacturing-automation" element={<Navigate to="/operations-manufacturing-automation" replace />} />
        <Route path="/operations-manufacturing-automation" element={later(<OpsPreview />)} />
        <Route path="/preview/quality-compliance-automation" element={<Navigate to="/quality-compliance-automation" replace />} />
        <Route path="/quality-compliance-automation" element={later(<QualityPreview />)} />
        <Route path="/preview/sales-estimating-automation" element={<Navigate to="/sales-estimating-automation" replace />} />
        <Route path="/sales-estimating-automation" element={later(<EstimatingPreview />)} />
        <Route path="/preview/sales-order-automation" element={<Navigate to="/sales-order-automation" replace />} />
        <Route path="/sales-order-automation" element={later(<SalesOrderPreview />)} />
        <Route path="/preview/procurement-supplier-management" element={<Navigate to="/procurement-supplier-management" replace />} />
        <Route path="/procurement-supplier-management" element={later(<PsmPreview />)} />
        <Route path="/resources" element={later(<ResourceHub />)} />
        <Route path="/resources/stories/:slug" element={<StoryMoved />} />
        <Route path="/resources/:slug" element={<ArticleMoved />} />
        {/* Customer stories and blog posts at their old-site addresses. */}
        <Route path="/our-story/:slug" element={later(<StoryDetail />)} />
        <Route path="/our-casestudies/:slug" element={later(<StoryDetail />)} />
        <Route path="/:slug" element={later(<ArticleDetail />)} />
        {/* The Star team's redesigned AP page (Nov 18), from their copy of the site. */}
        <Route
          path="/ap-automation"
          element={later(
            <LegacyPage
              slug="ap-automation"
              title="AP Automation Software with an AI AP Agent | Star Software"
              rootClass="ap-page ap-ours ap-x"
              faq={{
                label: 'AP automation',
                lede: 'Common questions about AP automation, answered by the Star Software team.',
                links: [['Browse all FAQs in Resources', '/resources/?faq=invoice#faqs']],
              }}
              leadForm
            />
          )}
        />
        <Route path="/ap-automation2" element={<Navigate to="/ap-automation" replace />} />
        {/* The Star team's ready-made pages (Oct 31), with the site's navbar and footer. */}
        {/* The Star team's ready-made pages (Oct 31). Where we redesigned a page,
            the redesign has its address and theirs is kept under /old/. */}
        {LP_PAGES.map((p) => (
          <Route key={p.slug} path={`/old${p.path}`} element={later(<LegacyPage slug={p.slug} title={p.title} />)} />
        ))}
        <Route path="/industries/metal-fabrication" element={later(<MetalFabPreview />)} />
        <Route path="/industries/metal-service-centers" element={later(<MetalServicePreview />)} />
        <Route path="/industries/steel-metal-manufacturing" element={later(<SteelMfgPreview />)} />
        <Route path="/industries/pharmaceutical-manufacturing" element={later(<PharmaPreview />)} />
        <Route path="/industries/construction" element={later(<ConstructionPreview />)} />
        <Route path="/industries/:slug" element={later(<IndustryPreview />)} />
        <Route path="/preview/industries/:slug" element={<PreviewIndustry />} />
        <Route path="/supplier-onboarding" element={<Navigate to="/supplier-onboarding-automation" replace />} />
        <Route path="/about-us" element={later(<About />)} />
        <Route path="/book-a-demo" element={later(<BookDemo />)} />
        <Route path="/book-a-demo/thank-you" element={later(<DemoThankYou />)} />
        {/* The career page keeps the old site's address. */}
        <Route path="/career" element={later(<Career />)} />
        {/* The Star team's privacy policy page (Nov 25), linked from the footer. */}
        <Route path="/privacy-policy" element={later(<PrivacyPolicy />)} />
        <Route path="/careers" element={<Navigate to="/career" replace />} />
        {/* "Talk to us" (client, Nov 17), at the old site's contact address. */}
        <Route path="/contact" element={later(<Contact />)} />
        <Route path="/rfq-to-quote-v2" element={later(<RfqLanding />)} />
        <Route path="/mtr-campaign" element={later(<MtrCampaign />)} />
        {/* The About page's first address, kept for links already shared. */}
        <Route path="/about" element={<Navigate to="/about-us" replace />} />
      </Routes>
      {/* "Talk to us", floating on every page but /contact (client, Nov 20). */}
      <FloatingTalk />
      <CookieConsent />
    </div>
  );
}
