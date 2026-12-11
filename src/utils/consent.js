// The visitor's cookie choice: which optional tags may run. Kept in this
// browser for a year, then asked again. Necessary storage (the choice
// itself, the lead source kept for forms) needs no consent.
//
// - analytics: Google Analytics and Microsoft Clarity
// - marketing: Google Ads, Meta pixel, LinkedIn Insight, Factors.ai, RB2B
//
// src/utils/tracking.js starts the tags a choice allows;
// src/components/CookieConsent.jsx asks for it, in the countries that
// require consent first (src/utils/region.js). Elsewhere nothing is asked:
// the tags run by default and "Cookie settings" in the footer turns them off.

const KEY = 'star-cookie-consent';
const VERSION = 1;
const MAX_AGE = 365 * 24 * 60 * 60 * 1000;

export const CONSENT_EVENT = 'star:consent';
export const SETTINGS_EVENT = 'star:cookie-settings';

// The browser's Global Privacy Control signal: an opt-out of selling or
// sharing personal data (California), so marketing stays off by default.
export const gpcOn = () => typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true;

// Outside the countries that require consent first (src/utils/region.js),
// the site's tags run unless the visitor switches them off: analytics on,
// and marketing on unless the browser sends Global Privacy Control.
export const defaultConsent = () => ({ analytics: true, marketing: !gpcOn() });

// The saved choice, or null when the visitor hasn't chosen (or it expired).
export function readConsent() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) || 'null');
    if (!saved || saved.v !== VERSION || !(Date.now() - saved.at < MAX_AGE)) return null;
    return { analytics: saved.analytics === true, marketing: saved.marketing === true, at: saved.at };
  } catch {
    return null;
  }
}

export function saveConsent({ analytics, marketing }) {
  const consent = { analytics: Boolean(analytics), marketing: Boolean(marketing), at: Date.now() };
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ v: VERSION, ...consent }));
  } catch {
    // Storage blocked: the choice still applies to this visit.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  return consent;
}

// Opens the cookie preferences (the footer's "Cookie settings").
export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(SETTINGS_EVENT));
}
