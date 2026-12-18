import {
  CLARITY_IDS,
  FACTORS_TOKEN,
  GA4_ID,
  GOOGLE_ADS_ID,
  GOOGLE_ADS_LEAD_CONVERSION,
  LINKEDIN_PARTNER_ID,
  FORM_HOSTS,
  LIVE_HOSTS,
  META_PIXEL_ID,
  RB2B_KEY,
} from '../data/tracking';
import { CONSENT_EVENT, defaultConsent, gpcOn, readConsent } from './consent';
import { OPT_IN_COUNTRIES, getRegion } from './region';

// Loads the Star team's tracking tags (src/data/tracking.js), only on the
// live domain, and only as far as the visitor's cookie choice allows
// (src/utils/consent.js).
//
// Where the visitor is decides the starting point (src/utils/region.js):
// - In the EU, the rest of the EEA, the UK and Switzerland, nothing optional
//   runs until the visitor accepts: Google's tag loads in consent mode (no
//   cookies, only cookieless pings) and every other tag waits.
// - Everywhere else the tags run from the first page, as on the old site,
//   unless the visitor has switched them off in "Cookie settings" (or the
//   browser sends Global Privacy Control, which keeps marketing off).
// Google's tag gets both rules as consent-mode defaults by region and works
// out the visitor's country itself, so Analytics never waits. The tags follow page changes inside the app themselves: GA4
// through its "page changes based on browser history" setting, Clarity and
// the Meta pixel by watching the address.

// True on the live domain only (src/data/tracking.js LIVE_HOSTS); the
// forms use the same check (src/utils/leads.js).
export const onLiveSite = () => typeof window !== 'undefined' && LIVE_HOSTS.includes(window.location.hostname);

// True where the forms really send (src/data/tracking.js FORM_HOSTS).
export const formsLive = () => typeof window !== 'undefined' && FORM_HOSTS.includes(window.location.hostname);

function addScript(src) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function startGoogle() {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js reads the arguments object itself, as in Google's snippet.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  // Google Consent Mode v2 defaults by region: everything denied in the
  // countries that require consent first, until the visitor chooses...
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    region: OPT_IN_COUNTRIES,
    wait_for_update: 500,
  });
  // ...and granted everywhere else (marketing off when the browser sends
  // Global Privacy Control). A saved choice overrides both (applyConsent).
  const ads = gpcOn() ? 'denied' : 'granted';
  window.gtag('consent', 'default', {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: 'granted',
  });
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID);
  window.gtag('config', GOOGLE_ADS_ID);
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
}

function startClarity(id) {
  window.clarity =
    window.clarity ||
    function clarity(...args) {
      (window.clarity.q = window.clarity.q || []).push(args);
    };
  addScript(`https://www.clarity.ms/tag/${id}`);
}

function startMetaPixel() {
  if (window.fbq) return;
  const fbq = function fbq(...args) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
  addScript('https://connect.facebook.net/en_US/fbevents.js');
}

function startLinkedIn() {
  window._linkedin_partner_id = LINKEDIN_PARTNER_ID;
  window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
  window._linkedin_data_partner_ids.push(LINKEDIN_PARTNER_ID);
  if (!window.lintrk) {
    window.lintrk = (a, b) => window.lintrk.q.push([a, b]);
    window.lintrk.q = [];
  }
  addScript('https://snap.licdn.com/li.lms-analytics/insight.min.js');
}

// Factors.ai's own loader: a queue the script picks up once it loads.
function startFactors() {
  if (window.faitracker) return;
  const queued = new CustomEvent('FAITRACKER_QUEUED_EVENT');
  const tracker = {
    q: [],
    init(token, params, callback) {
      this.TOKEN = token;
      this.INIT_PARAMS = params;
      this.INIT_CALLBACK = callback;
      window.dispatchEvent(new CustomEvent('FAITRACKER_INIT_EVENT'));
    },
    call(...args) {
      const [k = '', ...a] = args;
      this.q.push({ k, a });
      window.dispatchEvent(queued);
    },
  };
  window.addEventListener('message', (event) => {
    if (event.data?.origin === 'faitracker') tracker.call('message', event.data.type, event.data.message);
  });
  window.faitracker = tracker;
  tracker.init(FACTORS_TOKEN, { host: 'https://api.factors.ai' });
  addScript('https://app.factors.ai/assets/factors.js');
}

function startRb2b() {
  if (window.reb2b) return;
  window.reb2b = { loaded: true };
  addScript(`https://ddwl4m2hdecbv.cloudfront.net/b/${RB2B_KEY}/${RB2B_KEY}.js.gz`);
}

let started = false;
const running = new Set();

function run(name, step) {
  if (running.has(name)) return;
  running.add(name);
  try {
    step();
  } catch (error) {
    // One tag failing must not stop the others or the page.
    console.warn(`The ${name} tag could not start.`, error);
  }
}

// Applies a cookie choice: updates Google's consent and starts the tags it
// allows. Tags already running stay until the page reloads (the cookie
// banner reloads the page when consent is taken back).
// A region's default (no saved choice) leaves Google to its own region
// defaults and only starts the other tags.
function applyConsent(consent, { google = true } = {}) {
  if (!consent) return;
  const grant = (on) => (on ? 'granted' : 'denied');
  if (google) {
    window.gtag?.('consent', 'update', {
      analytics_storage: grant(consent.analytics),
      ad_storage: grant(consent.marketing),
      ad_user_data: grant(consent.marketing),
      ad_personalization: grant(consent.marketing),
    });
  }
  if (consent.analytics) {
    CLARITY_IDS.forEach((id) => run(`Clarity ${id}`, () => startClarity(id)));
  }
  if (consent.marketing) {
    run('Meta pixel', startMetaPixel);
    run('LinkedIn', startLinkedIn);
    run('Factors', startFactors);
    run('RB2B', startRb2b);
  }
}

// Called once, when the app starts (src/main.jsx).
export function startTracking() {
  if (started || !onLiveSite()) return;
  started = true;
  run('Google', startGoogle);
  const saved = readConsent();
  if (saved) {
    applyConsent(saved);
  } else {
    // No choice yet: outside the consent-first countries the tags start
    // straight away; inside them they wait for the banner.
    getRegion().then(({ optIn }) => {
      if (!optIn && !readConsent()) applyConsent(defaultConsent(), { google: false });
    });
  }
  window.addEventListener(CONSENT_EVENT, (event) => applyConsent(event.detail));
}

// A demo request or contact message that reached HubSpot: the Google Ads
// lead conversion, and GA4's standard "generate_lead" event.
export function trackLead(form) {
  if (!started || typeof window.gtag !== 'function') return;
  window.gtag('event', 'conversion', { send_to: GOOGLE_ADS_LEAD_CONVERSION });
  window.gtag('event', 'generate_lead', { form });
}
