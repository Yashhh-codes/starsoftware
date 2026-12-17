// Title, description and share image of every public page, in one place.
//
// - The build writes them into each page's HTML file (scripts/prerender.mjs),
//   so link previews and crawlers that don't run JavaScript get them.
// - In the browser, <RouteMeta> (src/utils/pageMeta.js) applies them as the
//   visitor moves between pages.
// A page in PUBLIC_PAGES (src/data/publicPages.js) without an entry here stops
// the build, so a new page can't go live without them.
//
// Pages that kept their starsoftware.co address keep every tag Yoast set on
// the old site, exactly (src/data/oldSiteSeo.js, applied at the end). New
// pages: descriptions come from each page's own intro text, kept to about
// 155 characters. ogTitle and ogDescription, where set, are the share
// versions; otherwise the title and description are shared as they are.
// Share images: 1200x630 screenshots of each page's opening section, in
// public/og/ (retake one when a page's opening section changes); customer
// stories use their own picture.

import { STORIES } from './customerStories.js';
import { storyPath } from './sitePaths.js';
import { OLD_SITE_SEO } from './oldSiteSeo.js';

export const SITE_URL = 'https://starsoftware.co';
export const DEFAULT_IMAGE = '/og/home.jpg';

// Who the company is, for search engines and AI tools (structured data on the
// homepage). Every detail is one the site itself shows: the homepage's
// description, the footer's phone, email and social profiles, the contact
// page's two offices.
export const ORGANIZATION = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Star Software',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  description:
    'Turn complex documents into trusted, ERP-ready data. AI agents verify documents, detect discrepancies and trigger the right action across your workflows and ERP.',
  email: 'info@starsoftware.co',
  telephone: '+1-254-326-1661',
  sameAs: ['https://www.linkedin.com/company/starsoftware-official/', 'https://www.youtube.com/@StarSoftware-AI'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: '+1-254-326-1661',
      email: 'info@starsoftware.co',
      url: `${SITE_URL}/contact/`,
    },
  ],
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: '35, Sector A, Govindpura Industrial Area',
      addressLocality: 'Bhopal',
      addressRegion: 'Madhya Pradesh',
      postalCode: '462023',
      addressCountry: 'IN',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: '4333 St. Catherine West, Suite 201',
      addressLocality: 'Montreal',
      addressRegion: 'Quebec',
      postalCode: 'H3Z 1P9',
      addressCountry: 'CA',
    },
  ],
};

const PAGES = {
  '/': {
    title: 'Automated Document Processing Solutions | Star Software',
    description:
      'Turn complex documents into trusted, ERP-ready data. AI agents verify documents, detect discrepancies and trigger the right action across your workflows and ERP.',
    image: '/og/home.jpg',
  },
  '/mtr-automation-material-test-certificate-automation/': {
    title: 'Material Test Certificate Automation | Mill Test Report Automation',
    description:
      'Extract, verify and manage mill test reports. Star checks chemistry, mechanical properties, heat numbers and grades against ASTM, ASME, API, EN and your specs.',
    image: '/og/mtr.jpg',
  },
  '/coa-automation/': {
    title: 'Automate Certificate of Analysis (COA) Processing | Star Software',
    description:
      'Star extracts test results, lot numbers and product data from certificates of analysis, checks them against your specs, flags exceptions and updates your ERP or QMS.',
    image: '/og/coa.jpg',
  },
  '/rfq-to-quote/': {
    title: 'RFQ to Quote Automation | Star Software',
    description:
      "Star's AI agents read the RFQ email, drawings, specs and BOMs together, find what's missing and what puts your margin at risk, then help your team build the quote.",
    image: '/og/rfq.jpg',
  },
  '/ap-automation/': {
    title: 'AP Automation & Auto Invoice Processing | Star Software',
    description:
      "Star's AP agent takes every supplier invoice from intake to a posted record, checking the vendor, PO, receipt, contract and your policy. Your team sees only exceptions.",
    image: '/og/ap.jpg',
  },
  '/procurement-automation/': {
    title: 'AI Procurement Automation Software | Supplier & PO Automation | Star Software',
    description:
      'Extract, verify, compare and process procurement documents with AI agents. Catch discrepancies before they reach the ERP and automate supplier communications.',
    image: '/og/procurement.jpg',
  },
  '/supplier-onboarding-automation/': {
    title: 'Supplier Onboarding Automation Software | AI Vendor Onboarding | Star Software',
    description:
      "Star's onboarding agent gathers the W-9, bank letter, insurance and quality certificates, checks them against each other and official sources, and flags exceptions.",
    image: '/og/onboarding.jpg',
  },
  '/ar-automation/': {
    title: 'Accounts Receivable (AR) Automation | Invoice Automation',
    description:
      "Star's AI accounts receivable agents send payment requests, read remittances, match cash to open invoices, code short pays and post receipts to your ERP the same day.",
    image: '/og/ar.jpg',
  },
  '/cash-application/': {
    title: 'AI Cash Application Software for Metals, Pharma & Distribution | Star Software',
    description:
      'AI cash application for steel service centers, metal manufacturers, pharma and distributors: read every remittance, match cash to open invoices and post it the same day.',
    image: '/og/cash-application.jpg',
  },
  '/industries/metal-fabrication/': {
    title: 'AI RFQ to Quote & MTR Automation for Fabricators | Star',
    description:
      'Star AI bots read the drawings, spec book, BOM and addenda, check every requirement against your rates and past jobs, and hand your estimator a draft quote.',
    image: '/og/metal-fabrication.jpg',
  },
  '/industries/metal-service-centers/': {
    title: 'AI Order, MTR & Invoice Checks for Service Centers | Star',
    description:
      'Star AI bots read every PO, RFQ, mill cert, invoice and remittance, verify it against your contracts and specs, then approve, route or hold it, and log why.',
    image: '/og/metal-service-centers.jpg',
  },
  '/industries/steel-metal-manufacturing/': {
    title: 'Mill Cert, Order & Scrap Invoice AI for Steel Makers | Star',
    description:
      'Star AI bots understand scrap grades, steel grades, heats, units and surcharges, check every document against your specs and contracts, then approve, route or hold it.',
    image: '/og/steel-metal-manufacturing.jpg',
  },
  '/industries/pharmaceutical-manufacturing/': {
    title: 'AI COA Verification for Pharma Manufacturers | Star Software',
    description:
      "Star AI bots check every supplier COA value against your spec and the monograph, compare it with the supplier's history, then release, route or quarantine it.",
    image: '/og/pharmaceutical-manufacturing.jpg',
  },
  '/industries/construction/': {
    title: 'AI Bid Package & Pay App Review for Contractors | Star',
    description:
      'Star AI bots read the plans, spec book, addenda and contract, check them against your scope, rates and risk policy, and give you a scope sheet, risk list and draft bid.',
    image: '/og/construction.jpg',
  },
  '/industries/wholesale-distribution/': {
    title: 'AI Order Entry & SPA Claims for Distributors | Star Software',
    description:
      'Star AI bots read every emailed PO, RFQ, supplier invoice and remittance, check it against your contracts, SPAs and price files, then approve, route or hold it.',
    image: '/og/wholesale-distribution.jpg',
  },
  '/sales-order-automation/': {
    title: 'Sales Order Automation for Manufacturers & Distributors | Star Software',
    description:
      'Star AI bots read customer POs from PDFs, spreadsheets, scans and emails, map them to your items, check price, stock and credit, and create the sales order in your ERP.',
    image: '/og/sales-order.jpg',
  },
  '/cfo-finance-automation/': {
    title: 'Finance Automation for CFOs: AP, Cash Application, Close & Controls | Star Software',
    description:
      'Lower cost per invoice, faster cash and a cleaner close: AI agents that post every vendor invoice, block duplicate payments and apply cash the day it lands.',
    image: '/og/cfo.jpg',
  },
  '/operations-manufacturing-automation/': {
    title: 'Operations & Manufacturing Automation: Receiving, Orders, Shipping & Shop-Floor Paperwork | Star Software',
    description:
      'AI agents that pre-receive every shipment, turn customer POs into orders, release loads to your carrier and build BOLs and packing lists, keeping material moving.',
    image: '/og/operations.jpg',
  },
  '/quality-compliance-automation/': {
    title: 'Quality & Compliance Automation: Certificates, NCR, SCAR, CAPA & Complaints | Star Software',
    description:
      'From supplier certificate to customer complaint: AI agents that verify every MTR and COA, raise NCRs, send SCARs, open and close CAPAs and send cert packs to customers.',
    image: '/og/quality.jpg',
  },
  '/sales-estimating-automation/': {
    title: 'Sales & Estimating Automation: RFQ to Quote, Takeoff & Order Entry | Star Software',
    description:
      'Star AI bots read your RFQs, drawings and purchase orders, match each line to your catalogue, apply your pricing and margin rules, and hand reps a ready-to-send quote.',
    image: '/og/estimating.jpg',
  },
  '/procurement-supplier-management/': {
    title: 'Procurement Automation & Supplier Management for Manufacturers | Star Software',
    description:
      'Turn supplier emails, PO acknowledgements, packing lists, MTRs and COAs into checked workflows. Flag price increases, short shipments and missing certificates early.',
    image: '/og/procurement-supplier.jpg',
  },
  '/about-us/': {
    title: 'Star Software: Leading AI Document Processing Revolution',
    description:
      'From document intelligence to intelligent workflow automation: Star Software turns fragmented information into connected workflows and meaningful business outcomes.',
    image: '/og/about.jpg',
  },
  '/career/': {
    title: 'Career at Star Software: Where Talent Meets Culture',
    description:
      'Our products and services are excellent, but it is our people who make Star Software the company it is. Build your career with a team that shares your values.',
    image: '/og/career.jpg',
  },
  '/contact/': {
    title: 'Contact Us | Star Software',
    description:
      'Questions about Star, pricing or a project? Send us a message and our team will get back to you.',
    image: '/og/contact.jpg',
  },
  '/privacy-policy/': {
    title: 'Privacy Policy | Star Software',
    description:
      'How Star Software collects, uses, shares and protects personal information across our websites, services and events, and the choices you have about it.',
    image: '/og/home.jpg',
  },
  '/book-a-demo/': {
    title: 'Book a Demo | Star Software',
    description:
      'See Star Software on your own documents: AI agents that verify documents, catch discrepancies and act across your workflows and ERP.',
    image: '/og/book-a-demo.jpg',
  },
  '/resources/': {
    title: 'Resources | Star Software — Insights for Smarter Document Automation',
    description:
      'Practical guides on MTR, COA, AP/AR, QA and RFQ automation from the Star Software team, for enterprises processing mission-critical documents at scale.',
    image: '/og/resources.jpg',
  },
};

const KIND = { 'case-study': 'Case study', 'success-story': 'Success story' };

// A summary cut to about 155 characters, at a word.
function shorten(text, max = 155) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, clean.lastIndexOf(' ', max - 1)).replace(/[,;:\s—-]+$/, '')}…`;
}

// Customer stories, from their own data.
for (const story of STORIES) {
  PAGES[storyPath(story.slug)] = {
    title: `${story.company}: ${KIND[story.kind] || 'Customer story'} | Star Software`,
    description: shorten(story.summary),
    image: story.image || DEFAULT_IMAGE,
  };
}

// Pages that keep their starsoftware.co address keep the old site's tags
// exactly (title, description, share title, description and image), field
// by field; a field the old site left empty keeps the text above.
for (const [path, old] of Object.entries(OLD_SITE_SEO)) {
  if (PAGES[path]) PAGES[path] = { ...PAGES[path], ...old };
}

// The entry for an address, with or without its trailing "/"; null when the
// page has none (blog posts, hidden and preview pages).
export function metaFor(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return PAGES[path] || null;
}
