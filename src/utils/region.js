// Where the visitor is, as far as cookies are concerned.
//
// Visitors in the countries whose rules require consent before optional
// cookies (the EU, the rest of the EEA, the UK and Switzerland) are asked
// first: they see the cookie banner and no optional tag runs until they
// choose. Everywhere else the site's tags run from the first page, as they
// did before the banner, and "Cookie settings" in the footer switches them
// off (opt-out). The same country list goes to Google's tag (consent mode
// "region"), which works out the visitor's country itself, so Google
// Analytics never waits on this check.
//
// The country comes from /api/geo/ (Vercel's own location header). If that
// can't be reached (local development, a network error), the browser's time
// zone decides: any Europe/... zone counts as "ask first".

export const OPT_IN_COUNTRIES = [
  // EU
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  // the rest of the EEA, the UK and Switzerland
  'IS', 'LI', 'NO', 'GB', 'CH',
];

const CACHE_KEY = 'star-geo';
const TIMEOUT = 1500;

// Time zones of European countries outside the Europe/ prefix.
const EUROPE_EXTRA_ZONES = ['Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Faroe', 'Arctic/Longyearbyen'];

function optInByTimeZone() {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return zone.startsWith('Europe/') || EUROPE_EXTRA_ZONES.includes(zone);
  } catch {
    return true; // when unsure, ask
  }
}

// For checking the banner from anywhere: ?cc_country=DE (or US) on any page
// sets the country for this browser tab.
function overrideCountry() {
  try {
    const param = new URLSearchParams(window.location.search).get('cc_country');
    if (param && /^[a-z]{2}$/i.test(param)) {
      window.sessionStorage.setItem(CACHE_KEY, param.toUpperCase());
      return param.toUpperCase();
    }
  } catch {
    // ignore
  }
  return null;
}

let pending = null;

// Resolves to { country, optIn }: optIn is true where the visitor must be
// asked before optional cookies. Asked once per browser tab.
export function getRegion() {
  if (pending) return pending;
  pending = (async () => {
    const forced = overrideCountry();
    let country = forced;
    if (!country) {
      try {
        country = window.sessionStorage.getItem(CACHE_KEY);
      } catch {
        country = null;
      }
    }
    if (!country) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), TIMEOUT);
        const res = await fetch('/api/geo/', { signal: controller.signal, headers: { Accept: 'application/json' } });
        clearTimeout(timer);
        const type = res.headers.get('content-type') || '';
        if (res.ok && type.includes('application/json')) {
          const data = await res.json();
          if (/^[A-Z]{2}$/.test(data?.country || '')) {
            country = data.country;
            try {
              window.sessionStorage.setItem(CACHE_KEY, country);
            } catch {
              // storage blocked: asked again next page
            }
          }
        }
      } catch {
        // no answer: the time zone decides below
      }
    }
    const optIn = country ? OPT_IN_COUNTRIES.includes(country) : optInByTimeZone();
    return { country: country || null, optIn };
  })();
  return pending;
}
