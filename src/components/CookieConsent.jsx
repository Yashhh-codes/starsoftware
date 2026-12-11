import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChartColumn, Cookie, Lock, Megaphone, ShieldCheck, X } from 'lucide-react';
import { SETTINGS_EVENT, defaultConsent, gpcOn, readConsent, saveConsent } from '../utils/consent';
import { getRegion } from '../utils/region';
import { onLiveSite } from '../utils/tracking';
import './CookieConsent.css';

// The cookie banner and its preferences. The banner asks on the first
// visit (and once a year), only in the countries that require consent
// before optional cookies (the EU, the rest of the EEA, the UK and
// Switzerland, src/utils/region.js); "Accept all" and "Reject all" are
// equally easy there. Elsewhere the tags run by default and nothing is
// asked. Everyone can open the preferences from "Cookie settings" in the
// footer. It renders only in the browser, so the prerendered pages carry no
// banner.

const GROUPS = [
  {
    key: 'necessary',
    icon: Lock,
    title: 'Necessary',
    text: 'Keep the site working: page loading, security, your cookie choice and the forms you send.',
  },
  {
    key: 'analytics',
    icon: ChartColumn,
    title: 'Analytics',
    text: 'Show us which pages are useful and where people get stuck, so we can improve the site.',
    tools: ['Google Analytics', 'Microsoft Clarity'],
  },
  {
    key: 'marketing',
    icon: Megaphone,
    title: 'Marketing',
    text: 'Measure our ads, show you relevant ones on other sites, and tell us which companies visit.',
    tools: ['Google Ads', 'Meta', 'LinkedIn', 'Factors.ai', 'RB2B'],
  },
];

export default function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [banner, setBanner] = useState(false);
  const [choice, setChoice] = useState({ analytics: false, marketing: false });
  // What applies before any choice: nothing optional where consent comes
  // first, the site's tags elsewhere.
  const [fallback, setFallback] = useState({ analytics: false, marketing: false });
  const dialog = useRef(null);
  const gpc = ready && gpcOn();

  useEffect(() => {
    let live = true;
    const saved = readConsent();
    setReady(true);
    if (saved) {
      setChoice(saved);
      return undefined;
    }
    getRegion().then(({ optIn }) => {
      if (!live) return;
      if (optIn) {
        setBanner(true);
      } else {
        const implied = defaultConsent();
        setFallback(implied);
        setChoice(implied);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  // While the banner shows, the floating "Talk to us" button (same corner)
  // steps aside (CookieConsent.css).
  useEffect(() => {
    document.body.classList.toggle('has-cookie-banner', banner);
    return () => document.body.classList.remove('has-cookie-banner');
  }, [banner]);

  const openSettings = useCallback(() => {
    setChoice(readConsent() || fallback);
    dialog.current?.showModal();
  }, [fallback]);

  useEffect(() => {
    window.addEventListener(SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(SETTINGS_EVENT, openSettings);
  }, [openSettings]);

  const closeSettings = () => dialog.current?.close();

  const decide = (next) => {
    const before = readConsent() || fallback;
    saveConsent(next);
    setChoice(next);
    setBanner(false);
    closeSettings();
    // Taking consent back: tags that already started only stop on a fresh page.
    const withdrawn = before && ((before.analytics && !next.analytics) || (before.marketing && !next.marketing));
    if (withdrawn && onLiveSite()) window.location.reload();
  };

  // "Accept all" honours a Global Privacy Control signal: marketing stays
  // off unless the visitor turns it on in the preferences themselves.
  const acceptAll = () => decide({ analytics: true, marketing: !gpc });
  const rejectAll = () => decide({ analytics: false, marketing: false });

  if (!ready) return null;

  return (
    <>
      {banner && (
        <section className="cc-banner" role="region" aria-labelledby="cc-title">
          <div className="cc-banner-head">
            <span className="cc-icon" aria-hidden="true">
              <Cookie size={20} strokeWidth={2} />
            </span>
            <div>
              <h2 id="cc-title">Help us make this site better</h2>
              <p>
                Cookies show us which pages are most useful and help us reach the right people. Optional cookies are
                only set if you accept. <Link to="/privacy-policy/">Privacy policy</Link>
              </p>
            </div>
          </div>
          {gpc && (
            <p className="cc-gpc">
              <ShieldCheck size={15} aria-hidden="true" />
              Global Privacy Control is on, so marketing cookies stay off.
            </p>
          )}
          <div className="cc-actions">
            <button type="button" className="cc-btn" onClick={rejectAll}>
              Reject all
            </button>
            <button type="button" className="cc-btn cc-btn--primary" onClick={acceptAll}>
              Accept all
            </button>
          </div>
        </section>
      )}

      <dialog ref={dialog} className="cc-dialog" aria-labelledby="cc-dialog-title" onCancel={() => setChoice(readConsent() || fallback)}>
        <form
          method="dialog"
          onSubmit={(event) => {
            event.preventDefault();
            decide(choice);
          }}
        >
          <header className="cc-dialog-head">
            <span className="cc-icon" aria-hidden="true">
              <Cookie size={20} strokeWidth={2} />
            </span>
            <div>
              <h2 id="cc-dialog-title">Cookie settings</h2>
              <p>
                Choose which optional cookies we may use. Your choice is saved in this browser for a year. Details are
                in our{' '}
                <Link to="/privacy-policy/" onClick={closeSettings}>
                  privacy policy
                </Link>
                .
              </p>
            </div>
            <button type="button" className="cc-close" aria-label="Close" onClick={closeSettings}>
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          {gpc && (
            <p className="cc-gpc cc-gpc--dialog">
              <ShieldCheck size={15} aria-hidden="true" />
              Global Privacy Control is on in your browser, so marketing starts off.
            </p>
          )}

          <ul className="cc-groups">
            {GROUPS.map(({ key, icon: Icon, title, text, tools }) => {
              const fixed = key === 'necessary';
              const on = fixed || choice[key];
              return (
                <li key={key} className={on ? 'is-on' : ''}>
                  <span className="cc-group-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <div className="cc-group-text">
                    <h3 id={`cc-${key}`}>{title}</h3>
                    <p>{text}</p>
                    {tools && (
                      <ul className="cc-tools" aria-label={`${title} tools`}>
                        {tools.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {fixed ? (
                    <span className="cc-always">Always on</span>
                  ) : (
                    <label className="cc-switch">
                      <input
                        type="checkbox"
                        role="switch"
                        aria-labelledby={`cc-${key}`}
                        checked={on}
                        onChange={(event) => setChoice((c) => ({ ...c, [key]: event.target.checked }))}
                      />
                      <span aria-hidden="true" />
                    </label>
                  )}
                </li>
              );
            })}
          </ul>

          <footer className="cc-dialog-foot">
            <button type="button" className="cc-btn" onClick={rejectAll}>
              Reject all
            </button>
            <button type="submit" className="cc-btn">
              Save choices
            </button>
            <button type="button" className="cc-btn cc-btn--primary" onClick={acceptAll}>
              Accept all
            </button>
          </footer>
        </form>
      </dialog>
    </>
  );
}
