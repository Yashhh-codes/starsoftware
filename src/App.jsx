import React, { Suspense, lazy, useLayoutEffect } from 'react';
import { Navigate, Routes, Route, useLocation, useNavigate, useNavigationType, useParams } from 'react-router-dom';
import { PRODUCT_PAGES } from './data/landingPages';
import { DemoDialog, RouteMeta, TalkToUs, TestModeNote, articlePath, storyPath } from './site/core';

// Every page except the product pages is ported from the live site
// (src/site). The product pages are our own (src/pages) and are mounted at the
// live site's addresses.
const Home = lazy(() => import('./site/pages/Home'));
const ResourceHub = lazy(() => import('./site/pages/ResourceHub'));
const ArticleDetail = lazy(() => import('./site/pages/ArticleDetail'));
const StoryDetail = lazy(() => import('./site/pages/StoryDetail'));
const IndustryPage = lazy(() => import('./site/pages/IndustryPage'));
const CfoPage = lazy(() => import('./site/pages/CfoPage'));
const OpsPage = lazy(() => import('./site/pages/OpsPage'));
const QualityPage = lazy(() => import('./site/pages/QualityPage'));
const EstimatingPage = lazy(() => import('./site/pages/EstimatingPage'));
const PsmPage = lazy(() => import('./site/pages/PsmPage'));
const About = lazy(() => import('./site/pages/About'));
const BookDemo = lazy(() => import('./site/pages/BookDemo'));
const DemoThankYou = lazy(() => import('./site/pages/DemoThankYou'));
const Career = lazy(() => import('./site/pages/Career'));
const Contact = lazy(() => import('./site/pages/Contact'));
const PrivacyPolicy = lazy(() => import('./site/pages/PrivacyPolicy'));

// Product pages (ours).
const MtrLanding = lazy(() => import('./pages/MtrLanding'));
const CoaLanding = lazy(() => import('./pages/CoaLanding'));
const RfqLanding = lazy(() => import('./pages/RfqLanding'));
const MtrCampaign = lazy(() => import('./pages/MtrCampaign'));
const LandingPage = lazy(() => import('./pages/LandingPage'));

const MTR_PATH = '/mtr-automation-material-test-certificate-automation';
const page = (el) => <Suspense fallback={null}>{el}</Suspense>;
const to = (path) => <Navigate to={path} replace />;

// The live site's addresses all end in a slash.
function TrailingSlash() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  useLayoutEffect(() => {
    if (!pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) navigate(`${pathname}/${search}${hash}`, { replace: true });
  }, [pathname, search, hash, navigate]);
  return null;
}

// New pages start at the top; back/forward (POP) is left to the browser, and
// a #fragment link is left for the page to scroll to its target.
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  useLayoutEffect(() => {
    if (navigationType === 'POP' || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, navigationType]);
  return null;
}

// Old resource addresses moved to the live site's article and story addresses.
function ArticleRedirect() {
  const { slug } = useParams();
  const { hash } = useLocation();
  return <Navigate to={articlePath(slug) + hash} replace />;
}
function StoryRedirect() {
  const { slug } = useParams();
  const { hash } = useLocation();
  return <Navigate to={storyPath(slug) + hash} replace />;
}
function IndustryRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/industries/${slug}`} replace />;
}

export default function App() {
  return (
    <div className="app-shell">
      <TrailingSlash />
      <RouteMeta />
      <ScrollToTop />
      {/* The demo form, opened over any page by its "Book a demo" links. */}
      <DemoDialog />
      <TestModeNote />
      <Routes>
        <Route path="/" element={page(<Home />)} />

        {/* Product pages (ours) at the live addresses. */}
        <Route path={MTR_PATH} element={page(<MtrLanding />)} />
        <Route path="/mtr-automation" element={to(MTR_PATH)} />
        <Route path={`/old${MTR_PATH}`} element={to(MTR_PATH)} />
        <Route path="/preview/mtr-automation" element={to(MTR_PATH)} />
        <Route path="/coa-automation" element={page(<CoaLanding />)} />
        <Route path="/old/coa-automation" element={to('/coa-automation')} />
        <Route path="/coa-automation-v2" element={to('/coa-automation')} />
        <Route path="/preview/coa-automation" element={to('/coa-automation')} />
        <Route path="/rfq-to-quote" element={page(<RfqLanding />)} />
        <Route path="/mtr-campaign" element={page(<MtrCampaign />)} />
        {PRODUCT_PAGES.map((p) => (
          <Route
            key={p.slug}
            path={p.path}
            element={page(<LandingPage slug={p.slug} title={p.title} rootClass={p.rootClass} faqTopic={p.label} faqMore={p.faqMore} />)}
          />
        ))}
        <Route path="/preview/cash-application" element={to('/cash-application')} />
        <Route path="/ap-automation2" element={to('/ap-automation')} />
        <Route path="/supplier-onboarding" element={to('/supplier-onboarding-automation')} />

        {/* Solutions by team. */}
        <Route path="/cfo-finance-automation" element={page(<CfoPage />)} />
        <Route path="/operations-manufacturing-automation" element={page(<OpsPage />)} />
        <Route path="/quality-compliance-automation" element={page(<QualityPage />)} />
        <Route path="/sales-estimating-automation" element={page(<EstimatingPage />)} />
        <Route path="/procurement-supplier-management" element={page(<PsmPage />)} />
        <Route path="/preview/cfo-finance-automation" element={to('/cfo-finance-automation')} />
        <Route path="/preview/operations-manufacturing-automation" element={to('/operations-manufacturing-automation')} />
        <Route path="/preview/quality-compliance-automation" element={to('/quality-compliance-automation')} />
        <Route path="/preview/sales-estimating-automation" element={to('/sales-estimating-automation')} />
        <Route path="/preview/procurement-supplier-management" element={to('/procurement-supplier-management')} />

        {/* Solutions by industry. */}
        <Route path="/industries/:slug" element={page(<IndustryPage />)} />
        <Route path="/preview/industries/:slug" element={<IndustryRedirect />} />

        {/* Resources: the hub, articles at the old blog addresses, stories. */}
        <Route path="/resources" element={page(<ResourceHub />)} />
        <Route path="/resources/stories/:slug" element={<StoryRedirect />} />
        <Route path="/resources/:slug" element={<ArticleRedirect />} />
        <Route path="/our-story/:slug" element={page(<StoryDetail />)} />
        <Route path="/our-casestudies/:slug" element={page(<StoryDetail />)} />
        <Route path="/:slug" element={page(<ArticleDetail />)} />

        {/* Company. */}
        <Route path="/about-us" element={page(<About />)} />
        <Route path="/career" element={page(<Career />)} />
        <Route path="/contact" element={page(<Contact />)} />
        <Route path="/privacy-policy" element={page(<PrivacyPolicy />)} />
        <Route path="/book-a-demo" element={page(<BookDemo />)} />
        <Route path="/book-a-demo/thank-you" element={page(<DemoThankYou />)} />
        <Route path="/careers" element={to('/career')} />
        <Route path="/about" element={to('/about-us')} />
        <Route path="/kyc-verification-automation" element={to('/')} />
        <Route path="/transcript-processing" element={to('/')} />
      </Routes>
      <TalkToUs />
    </div>
  );
}
