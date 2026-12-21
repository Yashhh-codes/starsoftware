// The product and industry pages from the redesigned site, shown by
// src/pages/LandingPage.jsx from src/pages/lp/<slug>.*. The navbar's
// Solutions and Industries menus list them from here. faqMore is where
// each page's FAQ links for the full set (Resources; the invoice topic
// for the AP and AR pages).
export const PRODUCT_PAGES = [
  { slug: 'ap-automation', faqMore: '/resources/?faq=invoice#faqs', path: '/ap-automation', label: 'AP Automation', text: 'Invoices matched, checked and posted', title: 'AP Automation Software with an AI AP Agent | Star Software', rootClass: 'ap-page ap-ours ap-x' },
  { slug: 'procurement-automation', path: '/procurement-automation', label: 'Procurement Automation', text: 'Supplier quotes and POs checked', title: 'AI Procurement Automation Software | Supplier & PO Automation | Star Software' },
  { slug: 'supplier-onboarding-automation', path: '/supplier-onboarding-automation', label: 'Supplier Onboarding', text: 'Supplier documents verified', title: 'Supplier Onboarding Automation Software | AI Vendor Onboarding | Star Software' },
  { slug: 'ar-automation', faqMore: '/resources/?faq=invoice#faqs', path: '/ar-automation', label: 'AR Automation', text: 'Collections, deductions and disputes', title: 'Accounts Receivable Automation for Metals, Pharma & Distribution | Star Software', rootClass: 'ap-page ap-ours ap-x ar-x' },
  { slug: 'cash-application', faqMore: '/resources/?faq=invoice#faqs', path: '/cash-application', label: 'Cash Application', text: 'Payments matched to open invoices', title: 'AI Cash Application Software for Metals, Pharma & Distribution | Star Software' },
];

export const INDUSTRY_PAGES = [
  { slug: 'metal-fabrication', path: '/industries/metal-fabrication', label: 'Metal Fabrication', title: 'AI RFQ to Quote & MTR Automation for Fabricators | Star' },
  { slug: 'metal-service-centers', path: '/industries/metal-service-centers', label: 'Metal Service Centers', title: 'AI Order, MTR & Invoice Checks for Service Centers | Star' },
  { slug: 'steel-metal-manufacturing', path: '/industries/steel-metal-manufacturing', label: 'Steel & Metal Manufacturing', title: 'Mill Cert, Order & Scrap Invoice AI for Steel Makers | Star' },
  { slug: 'pharmaceutical-manufacturing', path: '/industries/pharmaceutical-manufacturing', label: 'Pharmaceutical Manufacturing', title: 'AI COA Verification for Pharma Manufacturers | Star Software' },
  { slug: 'construction', path: '/industries/construction', label: 'Construction', title: 'AI Bid Package & Pay App Review for Contractors | Star' },
  { slug: 'wholesale-distribution', path: '/industries/wholesale-distribution', label: 'Wholesale Distribution', title: 'AI Order Entry & SPA Claims for Distributors | Star Software' },
];
