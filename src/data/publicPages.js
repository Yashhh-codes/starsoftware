// The site's public pages (not blog posts, which come from WordPress), each
// with its trailing "/". Used by the sitemap (scripts/sitemap.mjs) and by the
// blog page function (api/page.js), which needs to tell an app page from a
// post address. No /preview, /old, -old or -v2 pages, campaign or thank-you
// pages: those stay out of search.
import { LP_PAGES } from './lpPages.js';
import { STORIES } from './customerStories.js';
import { storyPath } from './sitePaths.js';

export const PUBLIC_PAGES = [
  '/',
  '/mtr-automation-material-test-certificate-automation/',
  '/coa-automation/',
  '/rfq-to-quote/',
  '/ap-automation/',
  ...LP_PAGES.map((p) => `${p.path}/`),
  '/sales-order-automation/',
  '/cfo-finance-automation/',
  '/operations-manufacturing-automation/',
  '/quality-compliance-automation/',
  '/sales-estimating-automation/',
  '/procurement-supplier-management/',
  '/about-us/',
  '/career/',
  '/contact/',
  '/privacy-policy/',
  '/book-a-demo/',
  '/resources/',
  ...STORIES.map((s) => storyPath(s.slug)),
].filter((path, i, all) => all.indexOf(path) === i);

// First path segments the app itself uses, for pages that aren't in the
// sitemap too (hidden, preview and redesign pages).
export const APP_SEGMENTS = new Set([
  ...PUBLIC_PAGES.map((p) => p.split('/')[1]).filter(Boolean),
  'mtr-campaign',
  'mtr-automation-old',
  'coa-automation-old',
  'mtr-automation-v2',
  'coa-automation-v2',
  'rfq-to-quote-v2',
  'old',
  'preview',
  'industries',
]);
