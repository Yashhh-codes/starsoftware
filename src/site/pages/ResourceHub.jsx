// Ported from the live site (starsoftware.co), chunk ResourceHub-C8Jalhts.js.
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useLocation, useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, X as X2, Check, Download, ClipboardCheck, ArrowLeft, ShieldCheck, FlaskConical, FileText, Zap, Calendar, Search } from 'lucide-react';
import { Breadcrumb } from '../Breadcrumb';
import { sendForm, QA_FORM, trackLead, usePageMeta, DEMO_PATH } from '../core';
import '../Faq';
import '../faqData';
import { FaqSection } from '../FaqSection';
import { Navbar, Footer } from '../Footer';
import { SectionHead, RESOURCE_TYPES, CATEGORIES, isComparisonTitle, formatDate, ResourcesLoading, LatestSection, TopicsSection, ArticleList, MoreSection, NewsSection } from '../ResourceResponsive';
import { RollingNumber } from '../RollingNumber';
import '../starFaqs';
import { StoriesSection } from '../StoriesSection';
import { useArticles, ArticleCard } from '../useResources';
import './ResourceHub.page.css';

/* empty css                      */ /**
                                     * @license lucide-react v1.40.0 - ISC
                                     *
                                     * This source code is licensed under the ISC license.
                                     * See the LICENSE file in the root directory of this source tree.
                                     */ /**
                                        * @license lucide-react v1.40.0 - ISC
                                        *
                                        * This source code is licensed under the ISC license.
                                        * See the LICENSE file in the root directory of this source tree.
                                        */const Ze = [{
    id: "enterprise-guide-idp",
    category: "Document Automation",
    title: "The Enterprise Guide to Intelligent Document Processing",
    summary: "From documents to trusted, validated, decision-ready data: why getting validated data into the system where decisions happen matters more than extraction alone.",
    highlights: ["Why document automation projects stall", "The IDP pipeline, from ingestion and OCR to ERP, QMS and LIMS integration", "Build vs. buy, an implementation roadmap and a buyer’s checklist"],
    tone: "indigo",
    file: "/home/downloads/star-enterprise-guide-idp.pdf"
  }, {
    id: "mtr-coa-buyers-guide",
    category: "MTR & COA Automation",
    title: "MTR & COA Automation: A Buyer’s Guide for Steel & Metals Companies",
    summary: "How to automate certificate extraction, validation, traceability and ERP workflows without compromising quality.",
    highlights: ["Standards complexity: ASTM, ASME, EN and customer rules", "Certificate validation, traceability and exception management", "A 20-point vendor evaluation checklist and a pilot checklist"],
    tone: "teal",
    file: "/home/downloads/star-mtr-coa-buyers-guide.pdf"
  }, {
    id: "mtr-coa-readiness-assessment",
    category: "MTR & COA Automation",
    title: "MTR/COA Automation Readiness Assessment",
    summary: "A 5-minute diagnostic for steel and metals quality, operations and digital transformation teams.",
    highlights: ["Twelve questions, from document volume to audit readiness", "See where your process sits between manual handling and a connected workflow", "A simple score from Early to Ready"],
    tone: "amber",
    file: "/home/downloads/star-mtr-coa-readiness-assessment.pdf"
  }],
  Xe = {
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    jobTitle: "",
    updates: false
  },
  es = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  ss = /@[^@]*(gmail|hotmail|rediff|yahoo)/i;
function oe(a) {
  const t = {};
  return a.firstName.trim() || (t.firstName = "Enter your first name."), a.lastName.trim() || (t.lastName = "Enter your last name."), a.email.trim() ? es.test(a.email.trim()) ? ss.test(a.email.trim()) && (t.email = "Please use your work email. Gmail, Hotmail, Rediff and Yahoo addresses aren’t accepted.") : t.email = "Enter a valid email address, like name@company.com." : t.email = "Enter your work email.", a.company.trim() || (t.company = "Enter your company name."), t;
}
function De({
  whitepaper: a,
  compact: t = false
}) {
  return <div className={`rh-wp-cover rh-wp-cover--${a.tone}${t ? " rh-wp-cover--compact" : ""}`} aria-hidden="true"><div className="rh-wp-cover-sheet"><span className="rh-wp-cover-kicker">Whitepaper</span><span className="rh-wp-cover-category">{a.category}</span><span className="rh-wp-cover-lines"><i /><i /><i /></span></div></div>;
}
function G({
  name: a,
  label: t,
  type: n = "text",
  autoComplete: o,
  optional: d = false,
  value: l,
  error: v,
  onChange: b
}) {
  const g = `wp-field-${a}`,
    N = `${g}-error`;
  return <div className="rh-wp-field"><label htmlFor={g} className="rh-wp-label">{t}{d && <span className="rh-wp-optional"> (optional)</span>}</label><input id={g} name={a} type={n} autoComplete={o} className="rh-wp-input" value={l} onChange={b} required={!d} aria-invalid={v ? "true" : void 0} aria-describedby={v ? N : void 0} />{v && <p id={N} className="rh-wp-error">{v}</p>}</div>;
}
function As() {
  const a = useRef(null),
    t = useRef(null),
    n = useRef(null),
    [o, d] = useState(null),
    [l, v] = useState(Xe),
    [b, g] = useState({}),
    [N, I] = useState(false),
    [x, _] = useState(null);
  useEffect(() => {
    const r = a.current;
    o && r && !r.open && r.showModal();
  }, [o]), useEffect(() => {
    var r;
    o && x && ((r = n.current) == null || r.focus());
  }, [o, x]);
  const y = (r, f) => {
      t.current = f.currentTarget, d(r);
    },
    C = () => {
      var r;
      d(null), g({}), I(false), (r = t.current) == null || r.focus();
    },
    q = () => {
      var r;
      (r = a.current) == null || r.close(), C();
    },
    A = r => {
      r.target === r.currentTarget && q();
    },
    k = r => {
      const {
          name: f,
          type: E,
          value: P,
          checked: M
        } = r.target,
        h = {
          ...l,
          [f]: E === "checkbox" ? M : P
        };
      v(h), N && g(oe(h));
    },
    U = r => {
      var P;
      r.preventDefault();
      const f = oe(l);
      g(f), I(true);
      const E = Object.keys(f)[0];
      if (E) {
        (P = r.currentTarget.elements.namedItem(E)) == null || P.focus();
        return;
      }
      sendForm(QA_FORM, {
        name: `${l.firstName.trim()} ${l.lastName.trim()}`,
        email: l.email.trim(),
        company: l.company.trim(),
        label: "Whitepaper download",
        details: [["Whitepaper", o == null ? void 0 : o.title], ["Job title", l.jobTitle.trim()], ["Product updates by email", l.updates ? "Yes" : "No"]]
      }).then(({
        sent: M,
        test: h
      }) => {
        M && !h && trackLead("whitepaper");
      }), _({
        firstName: l.firstName.trim()
      });
    };
  return <section id="whitepapers" className="rh-wp-section" aria-labelledby="whitepapers-heading"><div className="rh-wp-head"><span className="rh-section-eyebrow rh-wp-eyebrow">Whitepapers</span><h2 id="whitepapers-heading" className="rh-h2">In-depth guides for document automation teams</h2><p className="rh-wp-copy">{"Practical frameworks on intelligent document processing and MTR & COA automation. Free to download after a short form."}</p></div><ul className="rh-wp-grid">{Ze.map(r => <li key={r.id} className="rh-wp-card"><De whitepaper={r} /><div className="rh-wp-card-body"><p className="rh-wp-meta">{r.category}<span aria-hidden="true"> · </span>PDF</p><h3 id={`wp-title-${r.id}`} className="rh-wp-title">{r.title}</h3><p className="rh-wp-summary">{r.summary}</p><button type="button" className="rh-wp-btn rh-wp-btn--outline" aria-haspopup="dialog" aria-describedby={`wp-title-${r.id}`} onClick={f => y(r, f)}>Get the whitepaper<ArrowRight size={16} aria-hidden="true" /></button></div></li>)}</ul><dialog ref={a} className="rh-wp-dialog" aria-labelledby="wp-dialog-title" onClose={C} onClick={A}>{o && <div className="rh-wp-dialog-panel"><button type="button" className="rh-wp-close" aria-label="Close" onClick={q}><X2 size={18} aria-hidden="true" /></button><aside className="rh-wp-dialog-aside"><De whitepaper={o} compact={true} /><p className="rh-wp-meta">Whitepaper<span aria-hidden="true"> · </span>{o.category}</p><h2 id="wp-dialog-title" className="rh-wp-dialog-title">{o.title}</h2><p className="rh-wp-inside">What’s inside</p><ul className="rh-wp-highlights">{o.highlights.map(r => <li key={r}><Check size={16} aria-hidden="true" />{r}</li>)}</ul></aside><div className="rh-wp-dialog-main">{x ? <div className="rh-wp-success"><span className="rh-wp-success-icon" aria-hidden="true"><Check size={22} /></span><h3 ref={n} tabIndex={-1} className="rh-wp-success-title">You’re all set, {x.firstName}.</h3><p className="rh-wp-success-copy">Your copy of this whitepaper is ready.</p>{o.file ? <a className="rh-wp-btn rh-wp-btn--primary" href={o.file} download={true}><Download size={16} aria-hidden="true" />Download PDF</a> : <><button type="button" className="rh-wp-btn rh-wp-btn--primary" disabled={true}><Download size={16} aria-hidden="true" />Download PDF</button><p className="rh-wp-note">This whitepaper will be available to download soon.</p></>}</div> : <form className="rh-wp-form" noValidate={true} onSubmit={U}><p className="rh-wp-form-intro">Tell us a little about yourself to get your free copy.</p><div className="rh-wp-row"><G name="firstName" label="First name" autoComplete="given-name" value={l.firstName} error={b.firstName} onChange={k} /><G name="lastName" label="Last name" autoComplete="family-name" value={l.lastName} error={b.lastName} onChange={k} /></div><G name="email" label="Work email" type="email" autoComplete="email" value={l.email} error={b.email} onChange={k} /><div className="rh-wp-row"><G name="company" label="Company" autoComplete="organization" value={l.company} error={b.company} onChange={k} /><G name="jobTitle" label="Job title" autoComplete="organization-title" optional={true} value={l.jobTitle} onChange={k} /></div><label className="rh-wp-check"><input type="checkbox" name="updates" checked={l.updates} onChange={k} /><span>Send me occasional product updates from Star Software (optional)</span></label><button type="submit" className="rh-wp-btn rh-wp-btn--primary rh-wp-submit">Get the whitepaper<ArrowRight size={16} aria-hidden="true" /></button></form>}</div></div>}</dialog></section>;
}
const he = [{
    id: "en-10204-3-1-certificate-validation-guidet",
    title: "EN 10204 3.1 Certificate Validation Guide",
    description: "This guide explains how to validate EN 10204 inspection certificates, identify common compliance issues, and reduce the risk of accepting incorrect or fraudulent material certificates.",
    pdf: "/resources/qa/EN-10204-3.1-Certificate-Validation-Guide.pdf"
  }, {
    id: "astm-a36-material-test-report-mtr-validation-checklist",
    title: "ASTM A36 Material Test Report (MTR) Validation Checklist",
    description: "Incorrect or incomplete MTRs can result in project delays, failed inspections, safety risks, and costly material rejections. This guide provides a systematic checklist to validate ASTM A36 MTRs before accepting material into inventory or production.",
    pdf: "/resources/qa/ASTM-A36-MTR-Validation-Checklist.pdf"
  }, {
    id: "astm-a572-grade-50-inspection-checklist",
    title: "ASTM A572 Grade 50 Inspection Checklist",
    description: "Use this checklist to verify that incoming ASTM A572 Grade 50 structural steel complies with purchase specifications, traceability requirements, and quality standards before acceptance.",
    pdf: "/resources/qa/ASTM_A572_Grade_50_Inspection_Checklist.pdf"
  }, {
    id: "heat-number-verification-guide",
    title: "Heat Number Verification Guide",
    description: "Star Software’s AI-powered MTR Automation solution extracts, validates and verifies heat numbers, chemical composition and mechanical properties from material certificates, helping manufacturers improve quality, compliance and productivity.",
    pdf: "/resources/qa/Heat_Number_Verification_Guide.pdf"
  }, {
    id: "chemical-composition-reference-charts",
    title: "Chemical Composition Reference Charts",
    description: "This quick-reference guide summarizes the major alloying elements found in common steel Material Test Reports (MTRs) and their role in material performance. Always verify values against the applicable ASTM, ASME, API or EN standard.",
    pdf: "/resources/qa/Chemical_Composition_Reference_Charts.pdf"
  }],
  ts = [{
    match: /EN\s*10204/i,
    task: "Check an EN 10204 3.1 inspection certificate",
    kind: "Guide",
    Icon: ShieldCheck
  }, {
    match: /A36/i,
    task: "Validate an ASTM A36 mill test report (MTR)",
    kind: "Checklist",
    Icon: ClipboardCheck
  }, {
    match: /A572/i,
    task: "Inspect incoming ASTM A572 Grade 50 steel",
    kind: "Checklist",
    Icon: ClipboardCheck
  }, {
    match: /heat number/i,
    task: "Verify heat numbers for traceability",
    kind: "Guide",
    Icon: ShieldCheck
  }, {
    match: /chemical/i,
    task: "Look up what each element in an MTR means",
    kind: "Reference chart",
    Icon: FlaskConical
  }];
function rs(a) {
  const t = ts.find(o => o.match.test(a.title));
  if (t) return t;
  const n = /checklist/i.test(a.title) ? "Checklist" : /chart|reference/i.test(a.title) ? "Reference chart" : "Guide";
  return {
    task: a.title,
    kind: n,
    Icon: FileText
  };
}
const is = ["Quality engineers", "Receiving inspectors", "Purchasing teams"];
function Ns() {
  return he.length ? <section id="qa-center" className="rs-section" aria-labelledby="rx-qa-heading"><SectionHead id="rx-qa-heading" eyebrow="QA engineering resource center" title="Free checklists for checking steel paperwork" /><div className="rx-qa-layout"><aside className="rx-qa-explain" aria-label="About these guides"><p className="rx-qa-explain-label">What’s this?</p><p className="rx-qa-explain-text">When steel arrives, its paperwork — <strong>mill test reports (MTRs)</strong> and{" "}<strong>inspection certificates</strong> — has to be checked against standards like ASTM and EN before the material is accepted. These free guides walk you through those checks.</p><p className="rx-qa-explain-label">Made for</p><ul className="rx-qa-audience">{is.map(a => <li key={a}>{a}</li>)}</ul><p className="rx-qa-explain-label">How to use them</p><ol className="rx-qa-steps"><li>Find the check you need to do.</li><li>Download the PDF — free, no sign-up.</li><li>Checking hundreds a month?{" "}<a href="/#demo" className="rx-qa-steps-link">Star Software automates these checks <ArrowRight size={14} aria-hidden="true" /></a></li></ol></aside><ul className="rx-qa-list">{he.map(a => {
          const {
            task: t,
            kind: n,
            Icon: CO
          } = rs(a);
          return <li key={a.id} className="rx-qa-row"><span className="rx-qa-row-icon" aria-hidden="true"><CO size={22} /></span><div className="rx-qa-row-text"><h3 className="rx-qa-row-task">{t}</h3><p className="rx-qa-row-doc"><span className="rx-qa-row-kind">{n}</span>{a.title}</p><p className="rx-qa-row-desc">{a.description}</p></div><a className="rx-qa-row-download" href={a.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Download ${a.title} (PDF, opens in a new tab)`}><Download size={17} aria-hidden="true" /><span>Download PDF</span></a></li>;
        })}</ul></div></section> : null;
}
const ls = [{
    id: "recent",
    label: "Most Recent"
  }, {
    id: "deep-dive",
    label: "Longest Read First"
  }],
  O = 6,
  cs = 3,
  os = 3,
  ds = 6,
  hs = 5,
  ms = /tariff|trade|policy|regulat|trend|future|outlook|market|economy|dollar|stimulus/i;
function me(a, t) {
  return a.some(n => n.id === t) ? t : "all";
}
function J(a, t) {
  return a.categories ? a.categories.includes(t) : a.category === t;
}
function us(a, t) {
  if (t <= 7) return Array.from({
    length: t
  }, (d, l) => l + 1);
  const n = new Set([1, t, a - 1, a, a + 1]);
  a <= 3 && [2, 3, 4].forEach(d => n.add(d)), a >= t - 2 && [t - 3, t - 2, t - 1].forEach(d => n.add(d));
  const o = [...n].filter(d => d >= 1 && d <= t).sort((d, l) => d - l);
  return o.flatMap((d, l) => l > 0 && d - o[l - 1] > 1 ? [`gap-${d}`, d] : [d]);
}
function zs() {
  var re;
  usePageMeta("Resources | Star Software — Insights for Smarter Document Automation", "Practical guides on MTR, CoA, AP/AR, QA, and transcript automation from the Star Software team — for enterprises processing mission-critical documents at scale.");
  const {
      status: a,
      articles: t
    } = useArticles(),
    n = a === "loading",
    o = useRef(null),
    d = useRef(null),
    l = useLocation(),
    [v] = useSearchParams(),
    b = me(RESOURCE_TYPES, v.get("type")),
    g = me(CATEGORIES, v.get("category")),
    [N, I] = useState(""),
    [x, _] = useState(b),
    [y, C] = useState(g);
  useEffect(() => {
    _(b), C(g), I("");
  }, [l.key, b, g]);
  const q = useRef(null);
  useEffect(() => {
    q.current = l.hash ? decodeURIComponent(l.hash.slice(1)) : null;
  }, [l.key, l.hash]);
  const [A, k] = useState("recent"),
    [U, r] = useState(1),
    f = useRef(null),
    [E, P] = useState({
      start: false,
      end: false
    }),
    M = () => {
      const s = f.current;
      if (!s) return;
      const i = s.scrollLeft > 1,
        u = s.scrollLeft + s.clientWidth < s.scrollWidth - 1;
      P(w => w.start === i && w.end === u ? w : {
        start: i,
        end: u
      });
    };
  useEffect(() => {
    const s = f.current;
    if (!s) return;
    M();
    const i = new ResizeObserver(M);
    return i.observe(s), () => i.disconnect();
  }, []), useEffect(() => {
    function s(i) {
      var u;
      (i.ctrlKey || i.metaKey) && i.key.toLowerCase() === "k" && (i.preventDefault(), (u = o.current) == null || u.focus());
    }
    return document.addEventListener("keydown", s), () => document.removeEventListener("keydown", s);
  }, []), useEffect(() => {
    r(1);
  }, [N, x, y, A]);
  const h = useMemo(() => [...t].sort((s, i) => new Date(i.date) - new Date(s.date)), [t]),
    F = useMemo(() => CATEGORIES.filter(s => s.id !== "all").map(s => {
      const i = h.filter(u => J(u, s.id));
      return {
        id: s.id,
        label: s.label,
        count: i.length,
        latest: i[0]
      };
    }).filter(s => s.count > 0).sort((s, i) => (s.id === "others") - (i.id === "others") || i.count - s.count), [h]),
    xe = useMemo(() => {
      const s = {
        all: t.length
      };
      return F.forEach(i => {
        s[i.id] = i.count;
      }), s;
    }, [t, F]),
    S = useMemo(() => {
      const s = h.slice(0, cs),
        i = h.filter(isComparisonTitle),
        u = new Set([...s, ...i].map(m => m.slug)),
        w = h.filter(m => !u.has(m.slug) && m.readMinutes >= ds).sort((m, Y) => Y.readMinutes - m.readMinutes).slice(0, os);
      w.forEach(m => u.add(m.slug));
      const p = h.filter(m => !u.has(m.slug) && (J(m, "others") || ms.test(m.title))).slice(0, hs);
      return {
        latest: s,
        comparisons: i,
        guides: w,
        news: p
      };
    }, [h]),
    ee = x !== "all" && !n && t.some(s => s.type !== x),
    j = !!N.trim() || ee || y !== "all";
  useEffect(() => {
    const s = q.current;
    if (!s) return;
    const i = document.getElementById(s);
    i && (i.scrollIntoView({
      behavior: "smooth",
      block: "start"
    }), a !== "loading" && (q.current = null));
  }, [l.key, l.hash, a, j]);
  const se = !j && A === "recent",
    T = useMemo(() => {
      const s = N.trim().toLowerCase(),
        i = new Set(S.latest.map(p => p.slug));
      let w = (se ? h.filter(p => !i.has(p.slug)) : h).filter(p => {
        const m = x === "all" || p.type === x,
          Y = y === "all" || J(p, y),
          Ne = !s || p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s) || p.categoryLabel.toLowerCase().includes(s);
        return m && Y && Ne;
      });
      return A === "deep-dive" && (w = [...w].sort((p, m) => m.readMinutes - p.readMinutes)), w;
    }, [h, S, se, x, y, N, A]),
    z = Math.max(1, Math.ceil(T.length / O)),
    R = Math.min(U, z),
    $ = (R - 1) * O,
    ae = T.slice($, $ + O),
    V = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        var s;
        return (s = d.current) == null ? void 0 : s.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }));
    },
    B = s => {
      r(s), V();
    },
    Q = s => {
      C(i => i === s ? "all" : s), V();
    },
    fe = () => {
      C("all"), k("deep-dive"), V();
    },
    je = () => {
      I(""), _("all"), C("all");
    },
    K = F.find(s => s.id === y),
    te = (re = RESOURCE_TYPES.find(s => s.id === x)) == null ? void 0 : re.label,
    W = N.trim(),
    ge = W ? `Results for “${W}”` : j ? (K == null ? void 0 : K.label) || te || "Filtered articles" : A === "recent" ? "More articles, newest first" : "Every article, longest first";
  return <div className="resource-hub-page"><Navbar variant="solid" /><div className="rh-ribbon" aria-hidden="true" /><section className="rh-hero"><div className="rh-hero-aura-a" aria-hidden="true" /><div className="rh-hero-aura-b" aria-hidden="true" /><div className="rh-container rh-hero-inner rh-hero-grid"><div className="rh-hero-main"><Breadcrumb trail={[["Resources"]]} className="rh-hero-crumbs" /><span className="rh-eyebrow">{"Resources & Insights"}</span><h1 className="rh-h1">Insights for Smarter Document Automation</h1><p className="rh-hero-copy">Explore practical guides and automation engineering write-ups to help your enterprise process mission-critical documents faster, error-free, and at scale.</p><div className="rh-search-wrap"><div className="rh-search-bar"><span className="rh-search-icon" aria-hidden="true"><Search size={18} /></span><input ref={o} id="resource-search" type="search" className="rh-search-input" placeholder={`Search ${n ? "" : `${t.length} `}guides, MTR parsing, AP workflows...`} value={N} onChange={s => I(s.target.value)} aria-label="Search resources" /><kbd className="rh-search-kbd">Ctrl + K</kbd></div></div><nav className="rh-topic-links" aria-label="Topics"><span className="rh-topic-links-label">Browse topics</span><div className="rh-topic-chips">{(n ? CATEGORIES.filter(s => s.id !== "all") : F).map((s, i) => {
                const u = y === s.id;
                return <React.Fragment key={s.id}><button type="button" className={`rh-topic-link${u ? " rh-topic-link--current" : ""}`} aria-pressed={u} onClick={() => Q(s.id)}>{s.label}<span className="rh-topic-link-count">{n ? "…" : s.count}</span></button>{i === 2 && (n || S.comparisons.length > 0) && <Link to="/resources#comparisons" className="rh-topic-link rh-topic-link--format">Comparisons<span className="rh-topic-link-count">{n ? "…" : S.comparisons.length}</span></Link>}</React.Fragment>;
              })}</div></nav></div><aside className="rh-hero-panel" aria-label="Library at a glance"><p className="rh-hero-panel-label">At a glance</p><dl className="rh-hero-stats"><div><dt>Articles</dt><dd>{n ? "…" : <RollingNumber value={String(t.length)} />}</dd></div><div><dt>Automation topics</dt><dd>{n ? "…" : <RollingNumber value={String(F.filter(s => s.id !== "others").length)} />}</dd></div><div><dt>Comparison sheets</dt><dd>{n ? "…" : <RollingNumber value={String(S.comparisons.length)} />}</dd></div></dl>{!n && h[0] && <a className="rh-hero-panel-latest" href="#latest"><span className="rh-hero-panel-dot" aria-hidden="true" /><span>Last published <strong>{formatDate(h[0].date)}</strong></span><ArrowRight size={16} aria-hidden="true" /></a>}</aside></div></section><div className="rh-main">{!j && (n ? <ResourcesLoading /> : <LatestSection articles={S.latest} />)}<section id="library" className="rh-grid-section rh-library" aria-labelledby="resource-grid-heading" ref={d}><SectionHead id="resource-grid-heading" eyebrow="Knowledge library" title={ge} action={j ? <button type="button" className="rs-see-all" onClick={je}><X2 size={16} aria-hidden="true" />Clear filters</button> : null} /><div className="rh-library-bar"><div className="rh-category-row"><div ref={f} className="rh-category-pills" role="tablist" aria-label="Topic" data-fade-start={E.start || void 0} data-fade-end={E.end || void 0} onScroll={M}>{CATEGORIES.map(s => <button key={s.id} type="button" role="tab" aria-selected={y === s.id} className={`rh-pill${y === s.id ? " rh-pill--active" : ""}`} onClick={() => C(s.id)}>{s.label}{!n && <span className="rh-pill-count">{xe[s.id] ?? 0}</span>}</button>)}</div><div className="rh-meta-sort"><span className="rh-meta-count"><strong>{n ? "…" : T.length}</strong> article{T.length === 1 ? "" : "s"}</span><div className="rh-sort"><label className="rh-sort-label" htmlFor="resource-sort">Sort:</label><select id="resource-sort" className="rh-sort-select" value={A} onChange={s => k(s.target.value)}>{ls.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}</select></div></div></div>{ee && <button type="button" className="rh-type-chip" onClick={() => _("all")}>{te}<X2 size={14} aria-label="Remove filter" /></button>}{a === "fallback" && <p className="rh-feed-note" role="status">Showing saved articles — the live feed couldn’t be reached.</p>}</div>{n ? <div className="rh-article-grid" aria-busy="true" aria-label="Loading resources">{Array.from({
            length: O
          }, (s, i) => <div key={i} className="rh-card rh-card--loading" aria-hidden="true"><div className="rh-card-media rh-skeleton" /><div className="rh-card-body"><div><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--kicker" /><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--title" /><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--title-short" /><span className="rh-skeleton rh-skeleton-line" /><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--short" /></div><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--meta" /></div></div>)}</div> : ae.length === 0 ? <div className="rh-empty-state">No articles match {W ? `“${W}”` : "these filters"} yet. Try another topic or clear your search — new guides are published every month.</div> : <div className="rh-article-grid">{ae.map(s => <ArticleCard key={s.slug} article={s} />)}</div>}{!n && T.length > 0 && <div className="rh-pagination"><span className="rh-pagination-note">Showing{" "}<strong>{$ + 1}–{Math.min($ + O, T.length)}</strong>{" "}of <strong>{T.length}</strong> article{T.length === 1 ? "" : "s"}</span>{z > 1 && <div className="rh-pagination-controls"><button type="button" className="rh-page-btn" disabled={R === 1} onClick={() => B(Math.max(1, R - 1))}><ArrowLeft size={16} aria-hidden="true" /><span className="rh-page-btn-text">Prev</span></button><div className="rh-page-numbers">{us(R, z).map(s => typeof s == "string" ? <span key={s} className="rh-page-gap" aria-hidden="true">…</span> : <button key={s} type="button" className={`rh-page-number${s === R ? " rh-page-number--active" : ""}`} onClick={() => B(s)} aria-label={`Page ${s}`} aria-current={s === R ? "page" : void 0}>{s}</button>)}</div><button type="button" className="rh-page-btn" disabled={R === z} onClick={() => B(Math.min(z, R + 1))}><span className="rh-page-btn-text">Next</span><ArrowRight size={16} aria-hidden="true" /></button></div>}</div>}</section>{!j && !n && <TopicsSection topics={F} onPick={Q} />}{!j && <As />}{!j && <Ns />}{!j && !n && <ArticleList articles={S.comparisons} />}{!j && <StoriesSection />}{!j && !n && <><MoreSection articles={S.guides} onSeeAll={fe} /><NewsSection articles={S.news} onSeeAll={() => Q("others")} /></>}{!j && <FaqSection />}<section className="rh-crosssell" aria-labelledby="crosssell-heading"><div className="rh-crosssell-stripe" aria-hidden="true" /><div className="rh-crosssell-inner"><span className="rh-eyebrow"><Zap size={14} /> Enterprise Automation Engine</span><h2 id="crosssell-heading" className="rh-h2">Turn insights into production automation</h2><p className="rh-crosssell-copy">See how Star Software extracts, validates, and moves document data directly into the systems your finance, quality, and operations teams already run on.</p><div className="rh-metrics"><div className="rh-metric-tile"><RollingNumber className="rh-metric-value" value="10M+" /><span className="rh-metric-label">Documents processed</span></div><div className="rh-metric-tile"><RollingNumber className="rh-metric-value" value="95%" /><span className="rh-metric-label">Increase in data-entry efficiency</span></div><div className="rh-metric-tile"><RollingNumber className="rh-metric-value" value="82%" /><span className="rh-metric-label">Fewer manual review errors</span></div></div><div className="rh-crosssell-ctas"><a className="rh-btn-primary" href="/#solutions"><span>Explore Star Software Solutions</span><ArrowRight size={18} /></a><a className="rh-btn-secondary" href={DEMO_PATH}><Calendar size={18} /><span>Schedule a Live Demo</span></a></div></div></section></div><Footer /></div>;
}
export default zs;
