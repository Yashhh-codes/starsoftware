// The tracking tags the Star team runs on starsoftware.co, copied from the
// live WordPress theme (header.php and functions.php, Nov 24 2026). They load
// only on the live domain (see src/utils/tracking.js), so visits to the demo
// address, local builds and previews never reach the team's reports.
//
// All of these IDs are public: anyone can read them in the live site's HTML.

// The addresses the site is live on. Anything else (the Vercel demo,
// localhost, preview deployments) runs with no tracking at all.
export const LIVE_HOSTS = ['starsoftware.co', 'www.starsoftware.co'];

// Where the forms really send (to WordPress and HubSpot): the live site and
// the Vercel preview, so submissions can be checked there before a release
// (user, Dec 18). Tracking stays live-only (LIVE_HOSTS); localhost and
// other preview addresses stay in test mode.
export const FORM_HOSTS = [...LIVE_HOSTS, 'starsoftware.vercel.app'];

// Google Analytics 4.
export const GA4_ID = 'G-E64MTQX7FF';

// Google Ads, and the "Submit lead form" conversion. The old site sent this
// conversion each time someone opened the homepage, MTR, AP or COA page; here
// it is sent once a demo request has reached HubSpot (trackLead in
// src/utils/tracking.js).
export const GOOGLE_ADS_ID = 'AW-16532884840';
export const GOOGLE_ADS_LEAD_CONVERSION = 'AW-16532884840/SMQXCIbRoKcZEOiav8s9';

// Microsoft Clarity: the old site loaded two projects; the team keeps only
// this one, "starsoftware.co" (Aurindam, Dec 3 2026).
export const CLARITY_IDS = ['vulu6mxphp'];

// Meta (Facebook) pixel.
export const META_PIXEL_ID = '1721324298724583';

// LinkedIn Insight tag.
export const LINKEDIN_PARTNER_ID = '6937444';

// Factors.ai (account-based analytics).
export const FACTORS_TOKEN = 'l063zujdtsuopilfain1wghkqwzk3bmp';

// RB2B (identifies the companies that visit).
export const RB2B_KEY = 'E63P0HYYQLOW';
