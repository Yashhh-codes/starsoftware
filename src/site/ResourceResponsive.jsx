// Ported from the live site (starsoftware.co), chunk ResourceResponsive-DXNUWTtu.js.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, Receipt, ShieldCheck, FlaskConical, TrendingUp, Layers, ChevronDown, BookOpen, GitCompareArrows, ArrowLeft, Columns3, Factory, Newspaper } from 'lucide-react';
import { articlePath } from './core';

/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/ /**
   * @license lucide-react v1.40.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ /**
      * @license lucide-react v1.40.0 - ISC
      *
      * This source code is licensed under the ISC license.
      * See the LICENSE file in the root directory of this source tree.
      */ /**
         * @license lucide-react v1.40.0 - ISC
         *
         * This source code is licensed under the ISC license.
         * See the LICENSE file in the root directory of this source tree.
         */const RESOURCE_TYPES = [{
    id: "all",
    label: "All Resources"
  }, {
    id: "guide",
    label: "Articles & Guides"
  }, {
    id: "case-study",
    label: "Industry Case Studies"
  }, {
    id: "whitepaper",
    label: "Technical Whitepapers"
  }, {
    id: "video",
    label: "Video Walkthroughs"
  }],
  CATEGORIES = [{
    id: "all",
    label: "All Categories"
  }, {
    id: "ap",
    label: "AP Automation"
  }, {
    id: "ar",
    label: "AR Automation"
  }, {
    id: "coa",
    label: "CoA Automation"
  }, {
    id: "mtr",
    label: "MTR Automation"
  }, {
    id: "qa",
    label: "QA Automation"
  }, {
    id: "transcript",
    label: "Transcript Automation"
  }, {
    id: "others",
    label: "Industry & Trends"
  }],
  PINNED_ARTICLES = [{
    slug: "certificate-of-conformance-coc-vs-certificate-of-analysis-coa-vs-material-test-report-mtr-understanding-the-differences-and-why-automation-matters",
    featured: true,
    type: "guide",
    category: "coa",
    categoryLabel: "CoA & MTR Automation",
    tag: "Certificate of Analysis",
    title: "Certificate of Conformance (CoC) vs. Certificate of Analysis (CoA) vs. Material Test Report (MTR): Understanding the Differences and Why Automation Matters",
    description: "A CoC confirms compliance, a CoA validates product quality, and an MTR provides complete material traceability and engineering verification.",
    author: "Steve John",
    date: "2026-08-05",
    readMinutes: 7,
    image: "https://starsoftware.co/wp-content/uploads/2026/08/ChatGPT-Image-Aug-5-2026-12_28_00-PM.png"
  }, {
    slug: "test-certificate-automation-for-steel-service-centers-a-complete-guide",
    type: "guide",
    category: "mtr",
    categoryLabel: "MTR Automation",
    tag: "",
    title: "Test Certificate Automation for Steel Service Centers – A Complete Guide",
    description: "How AI-powered test certificate automation helps steel service centers automate MTRs, improve traceability, and reduce manual data entry.",
    author: "Abizar Hassan",
    date: "2026-08-04",
    readMinutes: 7,
    image: "https://starsoftware.co/wp-content/uploads/2026/08/ChatGPT-Image-Aug-4-2026-01_10_22-PM.png"
  }, {
    slug: "why-po-invoice-and-grn-processing-demands-different-financial-controls",
    type: "guide",
    category: "ap",
    categoryLabel: "AP & AR Automation",
    tag: "",
    title: "Why PO, Invoice, and GRN Processing Demands Different Financial Controls",
    description: "PO, Invoice, and GRN processing carry different financial risks. Learn what finance teams must scrutinize to avoid leakage, errors, and compliance issues.",
    author: "Abizar Hassan",
    date: "2026-02-03",
    readMinutes: 4,
    image: "https://starsoftware.co/wp-content/uploads/2026/02/ChatGPT-Image-Feb-3-2026-11_56_19-AM.png"
  }, {
    slug: "how-ar-automation-protects-cash-flow-during-demand-slowdowns-in-the-u-s-metals-market",
    type: "guide",
    category: "ar",
    categoryLabel: "AR Automation",
    tag: "US Metal Industry",
    title: "How AR Automation Protects Cash Flow During Demand Slowdowns in the U.S. Metals Market",
    description: "AR automation helps U.S. metal companies protect cash flow during demand slowdowns by reducing disputes, lowering DSO, and accelerating collections.",
    author: "Star Software",
    date: "2025-12-23",
    readMinutes: 3,
    image: "https://starsoftware.co/wp-content/uploads/2025/12/Ar-automation.jpeg"
  }, {
    slug: "why-automating-customer-credit-checks-is-key-to-risk-free-growth",
    type: "guide",
    category: "ar",
    categoryLabel: "AR Automation",
    tag: "",
    title: "Why Automating Customer Credit Checks is Key to Risk-Free Growth",
    description: "Automating customer credit checks is emerging as a powerful strategy to accelerate revenue without exposing your business to unnecessary risk.",
    author: "Star Software",
    date: "2025-04-10",
    readMinutes: 3,
    image: "https://starsoftware.co/wp-content/uploads/2025/04/credit-check.webp"
  }, {
    slug: "why-faster-coa-turnaround-improves-customer-onboarding-and-retention",
    type: "guide",
    category: "coa",
    categoryLabel: "CoA Automation",
    tag: "",
    title: "Why Faster COA Turnaround Improves Customer Onboarding and Retention",
    description: "Faster COA turnaround speeds customer onboarding, reduces compliance friction, and improves retention by building trust, audit readiness, and operational reliability.",
    author: "Star Software",
    date: "2026-01-05",
    readMinutes: 3,
    image: "https://starsoftware.co/wp-content/uploads/2026/01/Faster-COA.png"
  }, {
    slug: "how-automated-qa-workflows-are-redefining-modern-manufacturing-and-compliance",
    type: "guide",
    category: "qa",
    categoryLabel: "QA Automation",
    tag: "COA",
    title: "How Automated QA Workflows Are Redefining Modern Manufacturing and Compliance",
    description: "Explore how automated QA workflows transform manufacturing and regulated industries improving accuracy, and strengthening compliance.",
    author: "Steve John",
    date: "2025-12-02",
    readMinutes: 4,
    image: "https://starsoftware.co/wp-content/uploads/2025/12/qa.jpeg"
  }, {
    slug: "why-manual-transcript-evaluation-is-a-silent-hurdle-in-u-s-higher-ed-admissions",
    type: "guide",
    category: "transcript",
    categoryLabel: "Transcript Automation",
    tag: "EdTech",
    title: "Why Manual Transcript Evaluation is a Silent Hurdle in U.S. Higher Ed Admissions",
    description: "Explore how transcript automation can streamline the transfer student process and alleviate administrative bottlenecks in higher education.",
    author: "Abizar Hassan",
    date: "2026-07-16",
    readMinutes: 4,
    image: "https://starsoftware.co/wp-content/uploads/2026/07/transcript1.png"
  }, {
    slug: "use-case-seamless-erp-integration-with-stars-automation-software",
    featured: true,
    type: "case-study",
    category: "others",
    categoryLabel: "Others",
    tag: "automation",
    title: "Use Case Spotlight: Real-world Implementation of Star’s Automation Software",
    description: "Discover the power of Star's Automation Software in revolutionizing document processing workflows. Seamless integration with ERPs.",
    author: "Star Software",
    date: "2023-12-12",
    readMinutes: 2,
    image: "https://starsoftware.co/wp-content/uploads/2024/12/d2071ecb-d809-4fde-b423-e9ac7fb42488_27_11zon.webp"
  }];
function formatDate(t) {
  return new Date(t).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}
const CATEGORY_ICONS = {
  ap: Receipt,
  ar: TrendingUp,
  coa: FlaskConical,
  mtr: Factory,
  qa: ShieldCheck,
  transcript: GraduationCap,
  others: Newspaper
};
function I({
  article: t
}) {
  return <span className="rs-meta">{formatDate(t.date)} · {t.readMinutes} min read</span>;
}
function CC({
  article: t,
  className: e
}) {
  const CN = CATEGORY_ICONS[t.category] || Layers;
  return <div className={`rs-thumb ${e || ""}`}>{t.image ? <img src={t.image} alt="" loading="lazy" /> : <CN size={40} strokeWidth={1.5} aria-hidden="true" />}</div>;
}
function SectionHead({
  id: t,
  eyebrow: e,
  title: n,
  action: a
}) {
  return <div className="rs-head"><div><span className="rh-section-eyebrow">{e}</span><h2 id={t} className="rh-h2">{n}</h2></div>{a}</div>;
}
function G({
  children: t,
  onClick: e
}) {
  return <button type="button" className="rs-see-all" onClick={e}>{t}<ArrowRight size={16} aria-hidden="true" /></button>;
}
function LatestSection({
  articles: t
}) {
  const [e, ...n] = t;
  return e ? <section id="latest" className="rs-section" aria-labelledby="rs-latest-heading"><SectionHead id="rs-latest-heading" eyebrow="Just published" title="Latest from Star Software" /><div className="rs-latest"><article className="rs-lead"><CC article={e} className="rs-thumb--lead" /><div className="rs-lead-body"><span className="rs-kicker">{e.categoryLabel}</span><Link to={articlePath(e.slug)} className="rs-title-link"><h3 className="rs-lead-title">{e.title}</h3></Link><p className="rs-desc">{e.description}</p><div className="rs-lead-foot"><I article={e} /><Link to={articlePath(e.slug)} className="rs-read">Read article <ArrowRight size={16} aria-hidden="true" /></Link></div></div></article><div className="rs-side">{n.map(a => <article key={a.slug} className="rs-compact"><CC article={a} className="rs-thumb--compact" /><div className="rs-compact-body"><span className="rs-kicker">{a.categoryLabel}</span><Link to={articlePath(a.slug)} className="rs-title-link"><h3 className="rs-compact-title">{a.title}</h3></Link><I article={a} /></div></article>)}</div></div></section> : null;
}
function TopicsSection({
  topics: t,
  onPick: e
}) {
  const n = t.slice(0, 3),
    a = t.slice(3);
  return <section className="rs-section" aria-labelledby="rs-topics-heading"><SectionHead id="rs-topics-heading" eyebrow="Browse by topic" title="Find guides for your documents" /><div className="rs-topic-tiles">{n.map(r => {
        const CC2 = CATEGORY_ICONS[r.id] || Layers;
        return <button key={r.id} type="button" className="rs-topic-tile" onClick={() => e(r.id)}><span className="rs-topic-icon" aria-hidden="true"><CC2 size={22} /></span><span className="rs-topic-name">{r.label}</span><span className="rs-topic-count">{r.count} article{r.count === 1 ? "" : "s"}</span>{r.latest && <span className="rs-topic-latest"><span className="rs-topic-latest-label">Latest</span>{r.latest.title}</span>}<span className="rs-topic-go">Browse {r.label}{" "}<ArrowRight size={16} aria-hidden="true" /></span></button>;
      })}</div>{a.length > 0 && <div className="rs-topic-chips"><span className="rs-topic-chips-label">More topics</span><div className="rs-topic-chips-list">{a.map(r => {
          const CC3 = CATEGORY_ICONS[r.id] || Layers;
          return <button key={r.id} type="button" className="rs-topic-chip" onClick={() => e(r.id)}><CC3 size={16} aria-hidden="true" />{r.label}<span className="rs-topic-chip-count">{r.count}</span></button>;
        })}</div></div>}</section>;
}
function MoreSection({
  articles: t,
  onSeeAll: e
}) {
  return t.length ? <section className="rs-section" aria-labelledby="rs-guides-heading"><SectionHead id="rs-guides-heading" eyebrow="In-depth guides" title="Long reads worth the time" action={<G onClick={e}>All long reads</G>} /><div className="rs-guides">{t.map(n => <article key={n.slug} className="rs-guide"><div className="rs-guide-time"><BookOpen size={18} aria-hidden="true" /><span><strong>{n.readMinutes}</strong> min read</span></div><span className="rs-kicker">{n.categoryLabel}</span><Link to={articlePath(n.slug)} className="rs-title-link"><h3 className="rs-guide-title">{n.title}</h3></Link><p className="rs-desc">{n.description}</p><Link to={articlePath(n.slug)} className="rs-read">Read the guide <ArrowRight size={16} aria-hidden="true" /></Link></article>)}</div></section> : null;
}
function NewsSection({
  articles: t,
  onSeeAll: e
}) {
  return t.length ? <section className="rs-section" aria-labelledby="rs-news-heading"><SectionHead id="rs-news-heading" eyebrow="Industry news and trends" title="What's moving in manufacturing and finance" action={<G onClick={e}>All industry articles</G>} /><ul className="rs-news">{t.map(n => <li key={n.slug}><Link to={articlePath(n.slug)} className="rs-news-row"><time className="rs-news-date" dateTime={n.date}>{formatDate(n.date)}</time><span className="rs-news-main"><span className="rs-news-title">{n.title}</span><span className="rs-news-sub">{n.categoryLabel} · {n.readMinutes} min read</span></span><ArrowRight size={18} className="rs-news-arrow" aria-hidden="true" /></Link></li>)}</ul></section> : null;
}
const oe = /\bvs\.?(?=\s)|\bversus\b|\bcompar(?:ison|ed|ing)\b|\bdifferences?\s+between\b|\bunderstanding the differences\b|\bwhat sets (?:them|it) apart\b/i;
function isComparisonTitle(t) {
  return oe.test(t.title);
}
function H(t) {
  const e = t.match(/\(([A-Za-z]{2,6})\)/);
  return (e ? e[1] : t).replace(/[.?!]+$/, "").trim();
}
function le(t) {
  const e = t.match(/differences?\s+between\s+(.+?)\s+and\s+(.+?)(?=\s+(?:in|for|technolog\w*|solutions?|systems?)\b|[:?.–—]|$)/i);
  if (e) return [e[1], e[2]].map(H);
  const n = t.split(/\s+(?:vs\.?|versus)\s+/i);
  if (n.length < 2) return [];
  const a = n[0].split(/:\s*|\s+[–—]\s+/).pop(),
    r = n[n.length - 1].split(/\s*[:?–—]\s*|\s+-\s+|-(?=[A-Z])/)[0];
  return [a, ...n.slice(1, -1), r].map(H).filter(Boolean);
}
const $ = 6;
function Ce2({
  article: t
}) {
  const e = le(t.title),
    n = e.some(a => a.length > 10);
  return <article className="rs-sheet"><Link to={articlePath(t.slug)} className="rs-sheet-board" tabIndex={-1} aria-hidden="true"><span className="rs-sheet-tag"><Columns3 size={14} />{e.length ? `${e.length} compared` : "Side by side"}</span>{e.length ? <span className={`rs-sheet-vs${n ? " rs-sheet-vs--long" : ""}`}>{e.map((a, r) => <React.Fragment key={a + r}>{r > 0 && <span className="rs-sheet-vs-badge">vs</span>}<span className="rs-sheet-side">{a}</span></React.Fragment>)}</span> : <span className="rs-sheet-generic"><GitCompareArrows size={30} /><span>Tools compared</span></span>}</Link><div className="rs-sheet-body"><span className="rs-kicker">{t.categoryLabel}</span><Link to={articlePath(t.slug)} className="rs-title-link"><h3 className="rs-sheet-title">{t.title}</h3></Link><p className="rs-desc rs-sheet-desc">{t.description}</p><div className="rs-sheet-foot"><span className="rs-meta">{t.readMinutes} min read</span><Link to={articlePath(t.slug)} className="rs-read">Open comparison <ArrowRight size={16} aria-hidden="true" /></Link></div></div></article>;
}
function ArticleList({
  articles: t
}) {
  const [e, n] = useState(false);
  if (!t.length) return null;
  const a = e ? t : t.slice(0, $);
  return <section id="comparisons" className="rs-section rs-comparisons" aria-labelledby="rs-comparisons-heading"><SectionHead id="rs-comparisons-heading" eyebrow="Comparison sheets" title="Side-by-side breakdowns, before you decide" action={<span className="rs-count-note">{t.length} comparison{t.length === 1 ? "" : "s"}</span>} /><div className="rs-sheets">{a.map(r => <Ce2 key={r.slug} article={r} />)}</div>{t.length > $ && <button type="button" className="rs-see-all rs-sheets-more" aria-expanded={e} onClick={() => n(r => !r)}>{e ? "Show fewer" : `Show all ${t.length} comparisons`}<ChevronDown size={16} aria-hidden="true" className={e ? "rs-chevron--up" : void 0} /></button>}</section>;
}
function ResourcesLoading() {
  return <div className="rs-loading" aria-busy="true" aria-label="Loading resources"><div className="rs-latest" aria-hidden="true"><div className="rh-skeleton rs-skel-lead" /><div className="rs-side"><div className="rh-skeleton rs-skel-compact" /><div className="rh-skeleton rs-skel-compact" /></div></div></div>;
}
const de = new Set(["p", "h2", "h3", "h4", "h5", "ul", "ol", "li", "strong", "em", "a", "img", "table", "thead", "tbody", "tr", "th", "td", "br", "blockquote", "figure", "figcaption", "code", "pre", "sup", "sub"]),
  ue = {
    b: "strong",
    i: "em",
    h1: "h2",
    h6: "h5"
  },
  he = new Set(["script", "style", "noscript", "iframe", "svg", "form", "object", "embed", "link", "meta", "template", "button", "input", "select", "textarea"]),
  me = {
    a: ["href"],
    img: ["src", "srcset", "sizes", "alt", "width", "height"],
    td: ["colspan", "rowspan"],
    th: ["colspan", "rowspan"]
  },
  pe = /^(?:https?:|mailto:|tel:|\/(?!\/)|#)/i,
  fe = /(^|\.)starsoftware\.co$/i;
function ge(t) {
  const e = t.trim();
  return pe.test(e) ? e : null;
}
function be(t) {
  const e = t.split(",").map(n => n.trim()).filter(Boolean);
  return e.every(n => /^https?:\/\//i.test(n)) ? e.join(", ") : null;
}
function q(t, e) {
  if (t.nodeType === Node.TEXT_NODE) return [e.createTextNode(t.textContent.replace(/ /g, " "))];
  if (t.nodeType !== Node.ELEMENT_NODE) return [];
  const n = t.tagName.toLowerCase();
  if (he.has(n)) return [];
  const a = [...t.childNodes].flatMap(i => q(i, e)),
    r = ue[n] || n;
  if (!de.has(r)) return a;
  const c = e.createElement(r);
  for (const i of me[r] || []) {
    const l = t.getAttribute(i);
    if (l == null) continue;
    let h = l;
    (i === "href" || i === "src") && (h = ge(l)), i === "srcset" && (h = be(l)), (i === "width" || i === "height") && (h = /^\d+$/.test(l) ? l : null), h != null && c.setAttribute(i, h);
  }
  if (r === "img") {
    if (!c.getAttribute("src")) return [];
    c.setAttribute("loading", "lazy");
  }
  if (r === "a" && /^https?:/i.test(c.getAttribute("href") || "")) try {
    fe.test(new URL(c.getAttribute("href")).hostname) || (c.setAttribute("target", "_blank"), c.setAttribute("rel", "noopener noreferrer"));
  } catch {
    c.removeAttribute("href");
  }
  return r === "a" && !c.getAttribute("href") ? a : (c.append(...a), [c]);
}
const ye = new Set(["STRONG", "EM", "A", "SUP", "SUB", "CODE", "BR", "IMG"]);
function xe(t) {
  let e = null;
  for (const a of [...t.body.childNodes]) {
    if (!(a.nodeType === Node.TEXT_NODE ? !!a.textContent.trim() || !!e : ye.has(a.nodeName))) {
      e = null;
      continue;
    }
    e || (e = t.createElement("p"), a.before(e)), e.append(a);
  }
  const n = a => a && (a.nodeName === "BR" || a.nodeType === Node.TEXT_NODE && !a.textContent.trim());
  for (const a of t.body.querySelectorAll("p, li")) {
    for (; n(a.lastChild);) a.lastChild.remove();
    for (; n(a.firstChild);) a.firstChild.remove();
  }
}
function Ne(t) {
  for (const e of [...t.querySelectorAll("p, li, strong, em")].reverse()) !e.textContent.trim() && !e.querySelector("img, br") && e.remove();
  for (const e of t.querySelectorAll("p")) !e.textContent.trim() && !e.querySelector("img") && e.remove();
}
const we = /^(?:<\/>\s*[\w+#.-]*|copy code)$/i;
function je(t) {
  for (const e of [...t.querySelectorAll("p, li, h2, h3, h4, h5")]) we.test(y(e)) && !e.querySelector("img") && e.remove();
}
function cleanHtml(t) {
  const e = new DOMParser().parseFromString(`<body>${t}</body>`, "text/html"),
    n = document.implementation.createHTMLDocument(""),
    a = [...e.body.childNodes].flatMap(r => q(r, n));
  return n.body.append(...a), xe(n), Ne(n.body), je(n.body), n.body.innerHTML.replace(/\n\s*\n+/g, `
`).trim();
}
function htmlToText(t) {
  return new DOMParser().parseFromString(`<body>${t}</body>`, "text/html").body.textContent.replace(/\s+/g, " ").trim();
}
const Ae = /^\s*\d+[.)]\s/,
  L = ["H2", "H3", "H4", "H5"],
  R = (t, e) => t.querySelectorAll(`:scope > ${e}`).length;
function Se(t) {
  return L.find(e => R(t, e) >= 2) || L.find(e => R(t, e) > 0) || null;
}
const B = /^(example|note|tip|pro tip|impact|outcome|results?|solution|challenge|problem|fact|why it matters|key takeaways?|takeaway|real[- ]world example|in practice|bottom line|important|warning)$/i,
  ve = 16,
  y = t => (t.textContent || "").replace(/\s+/g, " ").trim();
function P(t) {
  return !t || t.split(" ").length > ve || /[:：.,;]$/.test(t) || B.test(t) ? false : /[a-z]/i.test(t);
}
const C = t => [...t.childNodes].find(e => e.nodeType === 1 || (e.textContent || "").trim());
function Ce(t, e) {
  const n = [],
    a = [];
  for (const l of [...e.children]) {
    if (l.tagName === "OL" && l.children.length === 1) {
      const d = l.firstElementChild,
        u = C(d);
      u && u.nodeType === 1 && /^(STRONG|B)$/.test(u.tagName) && y(u) === y(d) && P(y(d)) && n.push({
        el: l,
        text: y(d)
      });
      continue;
    }
    if (l.tagName !== "P") continue;
    const h = C(l);
    if (!h || h.nodeType !== 1 || !/^(STRONG|B)$/.test(h.tagName)) continue;
    const f = y(h);
    if (!P(f)) continue;
    if (f === y(l)) {
      a.push({
        el: l,
        text: f
      });
      continue;
    }
    let m = h.nextSibling;
    for (; m && m.nodeType === 3 && !m.textContent.trim();) m = m.nextSibling;
    m && m.nodeName === "BR" && a.push({
      el: l,
      text: f,
      bold: h,
      br: m
    });
  }
  const r = n.length >= 2 ? n : a.length >= 2 ? a : null;
  if (!r) return false;
  const c = r === n ? a : [],
    i = ({
      el: l,
      text: h,
      bold: f,
      br: m
    }, d) => {
      const u = t.createElement(d);
      u.textContent = h.replace(/^[“"]|[”"]$/g, ""), f ? (f.remove(), m.remove(), l.before(u), !y(l) && !l.querySelector("img") && l.remove()) : l.replaceWith(u);
    };
  return r.forEach(l => i(l, "h2")), c.forEach(l => i(l, "h3")), true;
}
function Ee(t, e) {
  const n = d => {
      const u = C(d),
        b = u && u.nodeType === 1 && u.tagName === "P" ? u : d,
        x = C(b);
      if (!x) return null;
      let g, o;
      if (x.nodeType === 1 && /^(STRONG|B)$/.test(x.tagName)) g = y(x).replace(/\s*[:：–—-]\s*$/, ""), o = y(b).slice(y(x).length).replace(/^\s*[:：–—-]\s*/, "");else if (x.nodeType === 3) {
        const p = x.textContent.match(/^\s*([A-Z][^:.!?]{2,60}):\s+/);
        if (!p || !Te(p[1])) return null;
        g = p[1].trim(), o = y(b).slice(p[0].trim().length);
      } else return null;
      return !g || g.split(" ").length > 10 || B.test(g) || /[.?!]$/.test(g) || o.split(" ").filter(Boolean).length < 8 ? null : {
        holder: b,
        lead: x,
        title: g
      };
    },
    a = ({
      holder: d,
      lead: u,
      title: b
    }) => {
      u.nodeType === 1 ? u.remove() : u.textContent = u.textContent.replace(/^\s*/, "").slice(b.length).replace(/^\s*:/, ""), ke(d);
    },
    r = [...e.children].filter(d => d.tagName === "P").map(d => ({
      p: d,
      lead: n(d)
    })).filter(d => d.lead);
  if (r.length >= 3) {
    for (const {
      p: d,
      lead: u
    } of r) {
      const b = t.createElement("h2");
      b.textContent = u.title, a(u), d.before(b);
    }
    return true;
  }
  const c = [...e.children].filter(d => /^(UL|OL)$/.test(d.tagName)).map(d => ({
    list: d,
    items: [...d.children].filter(u => u.tagName === "LI")
  })).filter(({
    items: d
  }) => d.length >= 3 && d.every(u => n(u))).sort((d, u) => u.items.length - d.items.length);
  if (!c.length) return false;
  const {
      list: i,
      items: l
    } = c[0],
    h = i.tagName === "OL",
    f = Number(i.getAttribute("start")) || 1,
    m = [];
  return l.forEach((d, u) => {
    const b = n(d),
      {
        holder: x,
        title: g
      } = b,
      o = t.createElement("h2");
    if (o.textContent = h ? `${f + u}. ${g}` : g, a(b), m.push(o), x === d) {
      const p = t.createElement("p");
      p.append(...d.childNodes), m.push(p);
    } else m.push(...d.childNodes);
  }), i.replaceWith(...m), true;
}
function Te(t) {
  const e = t.trim().split(/\s+/);
  if (e.length < 2 || e.length > 6) return false;
  const n = /^(a|an|and|as|at|by|for|in|of|on|or|the|to|with|vs\.?)$/i,
    a = e.filter(r => !n.test(r));
  return a.length > 0 && a.every(r => /^[A-Z0-9(“"]/.test(r));
}
function ke(t) {
  for (;;) {
    const e = t.firstChild;
    if (!e) return;
    if (e.nodeName === "BR" || e.nodeType === 3 && !e.textContent.trim()) {
      e.remove();
      continue;
    }
    e.nodeType === 3 && (e.textContent = e.textContent.replace(/^\s*[:：–—-]?\s*/, ""));
    return;
  }
}
function T(t, e) {
  let n = 0;
  for (let a = t.nextSibling; a && a.nodeName !== e; a = a.nextSibling) n += (a.textContent || "").split(/\s+/).filter(Boolean).length;
  return n;
}
const Me = 12,
  Le = 16;
function Re(t, e) {
  for (const n of [...e.querySelectorAll(":scope > h2, :scope > h3, :scope > h4, :scope > h5")]) {
    const a = [...n.childNodes].reverse().find(h => (h.textContent || "").trim()),
      r = a && (a.nodeType === 3 ? a : [...a.childNodes].reverse().find(h => h.nodeType === 3 && h.textContent.trim()));
    r && (r.textContent = r.textContent.replace(/\s*[:：]\s*$/, ""));
    const c = y(n);
    if (c.split(" ").length <= Le) continue;
    const i = c.match(/^(.{8,120}?)\s+[–—-]\s+(.+)$/) || c.match(/^(.{8,120}?):\s+(.+)$/),
      l = i ? i[1].split(" ").length : 0;
    if (i && l >= 3 && l <= 14) {
      const h = t.createElement("p");
      h.textContent = i[2], n.textContent = i[1], n.after(h);
    } else {
      const h = t.createElement("p");
      h.append(...n.childNodes), n.replaceWith(h);
    }
  }
}
const Oe = /^\s*(\d{1,2})[.)]\s+\S/,
  A = t => {
    const e = y(t).match(Oe);
    return e ? Number(e[1]) : null;
  };
function Ie(t, e, n) {
  const a = n.filter(m => A(m) !== null);
  if (a.length < 4 || A(a[0]) !== 1 || n[0] !== a[0] || a.filter(m => A(m) === 1).length > 1) return null;
  const r = new Set(a.map(A)),
    c = Number(e[1]),
    i = [...t.children].filter(m => /^H[2-5]$/.test(m.tagName)),
    l = new Set();
  let h = 1;
  for (const m of i) {
    const d = A(m);
    if (d !== h) continue;
    (Number(m.tagName[1]) <= c || l.size && !r.has(d)) && (l.add(m), h += 1);
  }
  if (l.size < 4) return null;
  const f = [...l].map(m => i.indexOf(m));
  return {
    picked: l,
    order: i,
    first: Math.min(...f),
    last: Math.max(...f)
  };
}
const D = /^\s*(?:step\s*\d+\b|\d{1,2}\s*[.):])/i;
function _e(t, e) {
  const n = r => r.nodes.some(c => {
      var i;
      return (c.textContent || "").trim() || c.nodeType === 1 && ((i = c.querySelector) == null ? void 0 : i.call(c, "img")) || c.nodeName === "IMG";
    }),
    a = [];
  for (let r = 0; r < e.length; r += 1) {
    const c = e[r];
    if (a.push(c), c.title === null || n(c) || r === e.length - 1) continue;
    let i = r + 1;
    const l = h => {
      const f = t.createElement("h3");
      f.textContent = h.title, c.nodes.push(f, ...h.nodes);
    };
    if (e[i].title && D.test(e[i].title)) for (; i < e.length && e[i].title && D.test(e[i].title);) l(e[i]), i += 1;else l(e[i]), i += 1;
    r = i - 1;
  }
  return a;
}
function excerptHtml(t) {
  const e = new DOMParser().parseFromString(`<body>${t}</body>`, "text/html"),
    n = e.body;
  n.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach(o => {
    !y(o) && !o.querySelector("img") && o.remove();
  }), Re(e, n), !L.some(o => R(n, o) >= 2) && !Ce(e, n) && Ee(e, n);
  const a = Se(n);
  if (!a) return [{
    id: 1,
    title: null,
    html: n.innerHTML
  }];
  const r = Number(a[1]),
    c = o => o.nodeType === Node.ELEMENT_NODE && /^H[2-5]$/.test(o.tagName) && Number(o.tagName[1]) <= r,
    i = [...n.querySelectorAll(`:scope > ${a}`)],
    l = o => Ae.test(o.textContent),
    h = o => o.textContent.trim().split(/\s+/).length <= 3 && T(o, a) < 70,
    f = i.filter(o => !l(o)).length >= Me,
    m = new Set();
  if (a !== "H2") {
    let o = null;
    i.forEach((p, v) => {
      const O = i[v + 1];
      l(p) ? o && m.add(p) : O && l(O) && T(p, a) < 80 ? o = p : f && h(p) ? m.add(p) : o = T(p, a) < 80 ? p : null;
    });
  }
  [...n.children].filter(o => c(o) && !m.has(o)).length < 2 && m.clear();
  const u = Ie(n, a, i),
    b = u ? o => {
      if (o.nodeType !== Node.ELEMENT_NODE) return false;
      if (u.picked.has(o)) return true;
      if (!c(o)) return false;
      const p = u.order.indexOf(o);
      return p < u.first || p > u.last;
    } : o => c(o) && !m.has(o),
    x = [];
  let g = {
    title: null,
    nodes: []
  };
  for (const o of [...n.childNodes]) b(o) ? ((g.title !== null || g.nodes.some(p => p.textContent.trim())) && x.push(g), g = {
    title: o.textContent.replace(/\s+/g, " ").trim(),
    nodes: []
  }) : g.nodes.push(o);
  return x.push(g), _e(e, x).map((o, p) => {
    const v = e.createElement("div");
    return v.append(...o.nodes), {
      id: p + 1,
      title: o.title,
      html: v.innerHTML.trim()
    };
  });
}
export { ArrowLeft, CATEGORIES, MoreSection, LatestSection, NewsSection, RESOURCE_TYPES, SectionHead, TopicsSection, ResourcesLoading, ArticleList, CATEGORY_ICONS, cleanHtml, PINNED_ARTICLES, formatDate, isComparisonTitle, excerptHtml, htmlToText };
