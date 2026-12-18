import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Breadcrumb, { PageKicker, TRAILS } from '../components/Breadcrumb';
import { PageFaq } from '../components/faq/Faq';
import { LEAD_STORAGE_KEY, THANK_YOU_PATH } from '../data/demo';
import { CF7_TALK_TO_US } from '../data/leadForms';
import { sendLead } from '../utils/leads';
import { sendSample } from '../utils/sampleUpload';
import { SampleReceived } from '../components/forms/FormEnd';
import { trackLead } from '../utils/tracking';
import { idleFade } from '../utils/idleFade';
import './LegacyPage.css';
import { usePageMeta } from '../utils/pageMeta';

// One of the Star team's ready-made pages (the Oct 31 set, built into
// src/data/lp/ and src/pages/lp/ by css-src/build_lp_pages.py; and the AP
// page from their own copy of the site, src/pages/lp/ap-automation.* there,
// copied as it is apart from its links), shown with the site's navbar and
// footer. Each page's markup, scripts and styles load
// only when it's visited.

const MARKUP = import.meta.glob('../data/lp/*.html', { query: '?raw', import: 'default' });
const SCRIPTS = import.meta.glob('../data/lp/*.json', { import: 'default' });
const STYLES = import.meta.glob('./lp/*.css');
// At build time (the server render that gives each page's file its text,
// scripts/prerender.mjs) the markup is read straight away; the browser build
// leaves this out and loads it as above.
const SERVER_MARKUP = import.meta.env.SSR
  ? import.meta.glob('../data/lp/*.html', { query: '?raw', import: 'default', eager: true })
  : null;

// Runs a page's scripts with their timers, observers and window/document
// listeners recorded, and their element lookups kept to the page's own
// markup (so they can't reach the navbar or footer). The returned function
// undoes all of it when the page unmounts.
function runScripts(codes, root) {
  const timeouts = new Set();
  const intervals = new Set();
  const frames = new Set();
  const observers = [];
  const listeners = [];
  const globalsSet = new Set();

  const listen = (target) => (type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    listeners.push([target, type, fn, opts]);
  };
  const tracked = (Base) => (Base ? class extends Base {
    constructor(...args) { super(...args); observers.push(this); }
  } : undefined);
  const scope = {
    setTimeout: (fn, ms, ...a) => { const id = window.setTimeout(fn, ms, ...a); timeouts.add(id); return id; },
    clearTimeout: (id) => { timeouts.delete(id); window.clearTimeout(id); },
    setInterval: (fn, ms, ...a) => { const id = window.setInterval(fn, ms, ...a); intervals.add(id); return id; },
    clearInterval: (id) => { intervals.delete(id); window.clearInterval(id); },
    requestAnimationFrame: (fn) => { const id = window.requestAnimationFrame(fn); frames.add(id); return id; },
    cancelAnimationFrame: (id) => { frames.delete(id); window.cancelAnimationFrame(id); },
    IntersectionObserver: tracked(window.IntersectionObserver),
    ResizeObserver: tracked(window.ResizeObserver),
    MutationObserver: tracked(window.MutationObserver),
    // Their colour variables live on the page's wrapper now, not the root.
    getComputedStyle: (el, pseudo) => window.getComputedStyle(el === document.documentElement ? root : el, pseudo),
  };
  const proxy = (target, extra, onSet) => new Proxy(target, {
    get(t, key) {
      if (key in extra) return extra[key];
      const value = Reflect.get(t, key, t);
      return typeof value === 'function' && !/^[A-Z]/.test(String(key)) ? value.bind(t) : value;
    },
    set(t, key, value) { if (onSet && !(key in t)) onSet(key); t[key] = value; return true; },
  });
  const doc = proxy(document, {
    addEventListener: listen(document),
    querySelector: (s) => root.querySelector(s),
    querySelectorAll: (s) => root.querySelectorAll(s),
    getElementById: (id) => root.querySelector(`#${CSS.escape(id)}`),
    getElementsByClassName: (c) => root.getElementsByClassName(c),
    getElementsByTagName: (t) => root.getElementsByTagName(t),
  });
  const win = proxy(window, { ...scope, document: doc, addEventListener: listen(window) }, (key) => globalsSet.add(key));

  const names = ['window', 'self', 'document', ...Object.keys(scope)];
  const values = [win, win, doc, ...Object.values(scope)];
  codes.forEach((code) => {
    try {
      // eslint-disable-next-line no-new-func
      new Function(...names, code)(...values);
    } catch (error) {
      console.error('Page script failed:', error);
    }
  });

  return () => {
    timeouts.forEach((id) => window.clearTimeout(id));
    intervals.forEach((id) => window.clearInterval(id));
    frames.forEach((id) => window.cancelAnimationFrame(id));
    observers.forEach((o) => o.disconnect());
    listeners.forEach(([t, type, fn, opts]) => t.removeEventListener(type, fn, opts));
    globalsSet.forEach((key) => { delete window[key]; });
  };
}

// The page's FAQ section, taken out of its markup so the site's FAQ design
// (PageFaq) sits in its place: its heading, the line under it and its
// questions. A page without one is left as it is.
const FAQ_HEADING = /question|faq|answer/i;
function takeFaq(markup) {
  const doc = new DOMParser().parseFromString(`<body>${markup}</body>`, 'text/html');
  const section = [...doc.body.querySelectorAll('section')].find(
    (s) => s.querySelectorAll('details').length >= 4 && FAQ_HEADING.test(s.querySelector('h2')?.textContent || '')
  );
  if (!section) return { markup, faq: null };
  const items = [...section.querySelectorAll('details')].map((d, i) => {
    const summary = d.querySelector('summary');
    const question = summary.textContent.trim();
    summary.remove();
    return { id: `q${i}`, question, html: d.innerHTML.trim() };
  });
  const heading = section.querySelector('h2').textContent.trim();
  const lede = section.querySelector('.lede, h2 + p, .head p')?.textContent.trim();
  const slot = doc.createElement('div');
  slot.setAttribute('data-page-faq', '');
  // The section's id stays on the slot, for the page's links to it.
  slot.id = section.id || 'faq';
  section.replaceWith(slot);
  return { markup: doc.body.innerHTML, faq: { items, heading, lede } };
}

// The answers in a page's demo form, whichever ids it uses: name, email and
// company, and the rest (ERP, workflow, the sample file's name) by label.
function readLead(form) {
  const value = (selector) => form.querySelector(selector)?.value.trim() || '';
  const labelOf = (el) =>
    (el.id && form.querySelector(`label[for="${el.id}"]`)?.textContent.replace(/[\s*]+$/, '').trim()) || el.name || el.id;
  // A file field's label holds its drop-zone text, so it gets a plain name.
  const details = [...form.querySelectorAll('select, textarea, input[type="file"]')].map((el) => [
    el.type === 'file' ? 'Sample file' : labelOf(el),
    el.type === 'file' ? [...el.files].map((file) => `${file.name} (not attached: ask the visitor for it)`).join(', ') : el.value.trim(),
  ]);
  return {
    name: value('#fn, #f-name, #s-name, [autocomplete="name"]'),
    email: value('#em, #f-email, #s-email, input[type="email"]'),
    company: value('[autocomplete="organization"]'),
    details,
  };
}

// The site's breadcrumb, and the product pages' label under it, for a page
// that has a slot for them in its markup (data-page-crumbs, where its own
// breadcrumb was). The archived /old/ pages have none. center: the hero is
// set in the middle of the page.
// The automation type each page's sample form sends to HubSpot.
const SAMPLE_TYPE = { 'ap-automation': 'Invoice' };

const TRAIL = {
  'ap-automation': TRAILS.products('AP Automation'),
  'procurement-automation-2026': TRAILS.products('Procurement Automation'),
  'ar-automation-2026': TRAILS.products('AR Automation'),
  'supplier-onboarding-automation-2026': TRAILS.products('Supplier Onboarding'),
};
const KICKER = {
  'ap-automation': { name: 'AP Automation' },
  'procurement-automation-2026': { name: 'Procurement Automation' },
  'ar-automation-2026': { name: 'AR Automation', center: true },
  'supplier-onboarding-automation-2026': { name: 'Supplier Onboarding Automation', center: true },
};

// slug and title as in lpPages.js. The rest is for pages the Star team built
// for their own copy of the site (the AP page): rootClass is the wrapper's
// classes their styles are scoped to; faq ({ label, lede, links }) swaps the
// page's FAQ section for the site's (PageFaq, LegacyPage.css); leadForm
// sends the page's form through the site's demo flow (HubSpot, then the
// thank-you page), as their site does.
export default function LegacyPage({ slug, title, rootClass = `lp-page lp-${slug}`, faq, leadForm = false }) {
  const ref = useRef(null);
  const navigate = useNavigate();
  const [page, setPage] = useState(null);
  const [faqSlot, setFaqSlot] = useState(null);
  const [crumbSlot, setCrumbSlot] = useState(null);
  const withFaq = Boolean(faq);

  useEffect(() => {
    let live = true;
    setPage(null);
    Promise.all([
      MARKUP[`../data/lp/${slug}.html`](),
      SCRIPTS[`../data/lp/${slug}.json`](),
      STYLES[`./lp/${slug}.css`](),
    ]).then(([markup, scripts]) => {
      if (live) setPage({ slug, scripts, ...(withFaq ? takeFaq(markup) : { markup, faq: null }) });
    });
    return () => { live = false; };
  }, [slug, withFaq]);

  usePageMeta(title);

  // The markup goes in once per page, by hand: React never re-renders it,
  // so the FAQ slot inside it stays put.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || !page || page.slug !== slug) return;
    root.innerHTML = page.markup;
    setFaqSlot(page.faq ? root.querySelector('[data-page-faq]') : null);
    setCrumbSlot(TRAIL[slug] ? root.querySelector('[data-page-crumbs]') : null);
  }, [page, slug]);

  // Once the markup is in, run its scripts, then jump to a #section.
  useEffect(() => {
    if (!page || page.slug !== slug) return undefined;
    const root = ref.current;
    const undoScripts = runScripts(page.scripts, root);
    // Their sections nav fades while the reader rests, as on every page.
    const undoFade = idleFade(root.querySelector('nav[aria-label="On this page"]'));
    const undo = () => { undoFade(); undoScripts(); };
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    if (!leadForm) return undo;

    // A "Send sample" form (one with a file field, as on the AP and AR
    // pages): the files go to HubSpot as on every sample form, and the form
    // turns into the "sample received" screen where it was.
    const ends = [];
    const sendSampleForm = async (form, lead) => {
      const picked = [...(form.querySelector('input[type="file"]')?.files || [])];
      const { uploaded, done } = await sendSample({
        file: picked[0],
        moreFiles: picked.slice(1),
        notSaved: 'not attached: ask the visitor for it',
        name: lead.name,
        email: lead.email,
        company: lead.company,
        label: `Send a sample (${window.location.pathname})`,
        doctype: SAMPLE_TYPE[slug] || 'Other',
        details: lead.details.filter(([label]) => label !== 'Sample file'),
      });
      const { sent } = await done;
      if (!sent) {
        const toast = form.querySelector('[aria-live]');
        if (toast) toast.textContent = 'Your request couldn’t be sent. Please email info@starsoftware.co instead.';
        form.querySelector('[type="submit"]')?.removeAttribute('disabled');
        return;
      }
      const slot = document.createElement('div');
      slot.className = 'lp-sample-end';
      form.replaceWith(slot);
      const end = createRoot(slot);
      end.render(<SampleReceived file={picked[0]} files={picked} email={lead.email} type={SAMPLE_TYPE[slug]} saved={uploaded} />);
      ends.push(end);
    };

    // The page's form: checked as the page would, then the site's demo flow
    // (or the sample flow above, for a sample form). Caught before the
    // page's own script, which only showed a message.
    const onSubmit = async (event) => {
      const form = event.target.closest('form');
      if (!form) return;
      event.preventDefault();
      event.stopPropagation();
      const lead = readLead(form);
      if (!form.checkValidity() || !lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(lead.email)) {
        form.reportValidity();
        return;
      }
      const button = form.querySelector('[type="submit"]');
      if (button) button.disabled = true;
      if (form.querySelector('input[type="file"]')) {
        await sendSampleForm(form, lead);
        return;
      }
      const { sent } = await sendLead(CF7_TALK_TO_US, { ...lead, label: `Book a demo (${window.location.pathname})`, hubspot: 'demo' });
      if (sent) trackLead('book_a_demo');
      const record = { name: lead.name, email: lead.email, sent };
      try {
        sessionStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(record));
      } catch {
        // Storage blocked: the thank-you page still has it from the state.
      }
      navigate(THANK_YOU_PATH, { state: { lead: record } });
    };
    root.addEventListener('submit', onSubmit, true);
    return () => {
      undo();
      root.removeEventListener('submit', onSubmit, true);
      ends.forEach((end) => setTimeout(() => end.unmount()));
    };
  }, [page, slug, leadForm, navigate]);

  // Their links to this site's pages go through the router, unless a click
  // was already taken (DemoDialog opens "Book a demo" links over the page).
  const onClick = (event) => {
    if (event.defaultPrevented) return;
    const a = event.target.closest('a[href^="/"]');
    if (!a || a.target || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    const href = a.getAttribute('href');
    if (href.startsWith('//')) return;
    event.preventDefault();
    navigate(href);
  };

  // Build-time render: the page's text as it is in its markup (with its own
  // FAQ section); the browser swaps in the live page when it loads.
  if (import.meta.env.SSR) {
    return (
      <>
        <Navbar variant="solid" />
        <div className={rootClass} dangerouslySetInnerHTML={{ __html: SERVER_MARKUP[`../data/lp/${slug}.html`] }} />
        <Footer />
      </>
    );
  }

  return (
    <>
      {/* White, as on their own site (their LandingPage uses the solid navbar). */}
      <Navbar variant="solid" />
      {page && page.slug === slug && (
        // The markup goes in by hand (above), not through React.
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <div className={rootClass} ref={ref} onClick={onClick} />
      )}
      {crumbSlot && page?.slug === slug && TRAIL[slug] && createPortal(
        <div className={`page-crumbs${KICKER[slug]?.center ? ' page-crumbs--center' : ''}`}>
          <Breadcrumb trail={TRAIL[slug]} />
          {KICKER[slug] && <PageKicker center={KICKER[slug].center}>{KICKER[slug].name}</PageKicker>}
        </div>,
        crumbSlot
      )}
      {page?.faq && faqSlot && page.slug === slug && createPortal(
        <PageFaq
          faq={{ ...page.faq, links: faq.links }}
          label={faq.label}
          lede={faq.lede}
          sectionId={`${faqSlot.id}-list`}
        />,
        faqSlot
      )}
      <Footer />
    </>
  );
}
