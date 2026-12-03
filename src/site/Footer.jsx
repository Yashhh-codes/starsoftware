// Ported from the live site (starsoftware.co), chunk Footer-CQzUtqan.js.
import { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { LOGO_SRC, DEMO_PATH } from './core';
import './Footer.css';

/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/const C = [{
    label: "Blogs",
    to: "/resources?type=guide#latest",
    children: [{
      label: "AP Automation",
      to: "/resources?type=guide&category=ap#library"
    }, {
      label: "AR Automation",
      to: "/resources?type=guide&category=ar#library"
    }, {
      label: "CoA Automation",
      to: "/resources?type=guide&category=coa#library"
    }, {
      label: "MTR Automation",
      to: "/resources?type=guide&category=mtr#library"
    }, {
      label: "Transcript Automation",
      to: "/resources?type=guide&category=transcript#library"
    }, {
      label: "Others",
      to: "/resources?type=guide&category=others#library"
    }]
  }, {
    label: "FAQs | Frequently Asked Questions",
    to: "/resources#faqs",
    children: [{
      label: "Invoice Automation",
      to: "/resources?faq=invoice#faqs"
    }, {
      label: "MTR Automation",
      to: "/resources?faq=mtr#faqs"
    }, {
      label: "COA Automation",
      to: "/resources?faq=coa#faqs"
    }, {
      label: "RFQ to Quote",
      to: "/resources?faq=rfq#faqs"
    }, {
      label: "Transcript Processing",
      to: "/resources?faq=transcript#faqs"
    }, {
      label: "MTR Automation Insights",
      to: "https://starsoftware.co/mtr-automaton-insights/"
    }]
  }, {
    label: "Case Studies & Success Stories",
    to: "/resources#stories"
  }, {
    label: "QA Engineering Resource Center",
    to: "/resources#qa-center"
  }, {
    label: "Comparison Sheets",
    to: "/resources#comparisons"
  }, {
    label: "Whitepapers",
    to: "/resources#whitepapers"
  }],
  z = 140,
  W = 8;
function CK({
  to: n,
  children: o,
  ...r
}) {
  return /^https?:\/\//.test(n) ? <a href={n} {...r}>{o}</a> : <Link to={n} {...r}>{o}</Link>;
}
const H = [{
    label: "MTR Automation",
    to: "/mtr-automation-material-test-certificate-automation"
  }, {
    label: "COA Automation",
    to: "/coa-automation"
  }, {
    label: "RFQ to Quote",
    to: "/rfq-to-quote"
  }, {
    label: "AP Automation",
    to: "/ap-automation"
  }, {
    label: "AR Automation",
    to: "/ar-automation"
  }, {
    label: "Cash Application",
    to: "/cash-application"
  }, {
    label: "Procurement Automation",
    to: "/procurement-automation"
  }, {
    label: "Supplier Onboarding Automation",
    to: "/supplier-onboarding-automation"
  }, {
    label: "Sales Order Automation",
    to: "/sales-order-automation"
  }],
  K = [{
    heading: "Solutions by industry",
    links: [{
      label: "Metal Fabrication",
      to: "/industries/metal-fabrication"
    }, {
      label: "Metal Service Centers",
      to: "/industries/metal-service-centers"
    }, {
      label: "Steel & Metal Manufacturing",
      to: "/industries/steel-metal-manufacturing"
    }, {
      label: "Pharmaceutical Manufacturing",
      to: "/industries/pharmaceutical-manufacturing"
    }, {
      label: "Construction",
      to: "/industries/construction"
    }, {
      label: "Wholesale Distribution",
      to: "/industries/wholesale-distribution"
    }]
  }, {
    heading: "Solutions by team",
    links: [{
      label: "CFO & Finance",
      to: "/cfo-finance-automation"
    }, {
      label: "Operations & Manufacturing",
      to: "/operations-manufacturing-automation"
    }, {
      label: "Quality & Compliance",
      to: "/quality-compliance-automation"
    }, {
      label: "Sales & Estimating",
      to: "/sales-estimating-automation"
    }, {
      label: "Procurement & Supplier Management",
      to: "/procurement-supplier-management"
    }]
  }],
  U = [{
    label: "About us",
    to: "/about-us"
  }, {
    label: "Career",
    to: "/career"
  }];
function G({
  label: n,
  href: o,
  id: r,
  links: h,
  groups: c,
  pathname: j
}) {
  const [g, p] = useState(false),
    b = useRef(null),
    v = useRef(null),
    x = () => {
      clearTimeout(v.current), p(true);
    },
    f = () => {
      clearTimeout(v.current), v.current = setTimeout(() => p(false), 120);
    };
  useEffect(() => () => clearTimeout(v.current), []), useEffect(() => p(false), [j]);
  const N = (c ? c.flatMap(t => t.links) : h).some(t => t.to === j);
  return <li ref={b} className="nav-item nav-item--dropdown" onMouseEnter={x} onMouseLeave={f} onBlur={t => {
    var m;
    (m = b.current) != null && m.contains(t.relatedTarget) || p(false);
  }}><a href={o} className={`nav-link nav-dropdown-trigger${N ? " nav-link--active" : ""}`} aria-expanded={g} aria-controls={`nav-${r}-panel`} onFocus={x} onKeyDown={t => {
      t.key === "ArrowDown" && (t.preventDefault(), x(), requestAnimationFrame(() => {
        var m, w;
        return (w = (m = b.current) == null ? void 0 : m.querySelector(".nav-dropdown-link")) == null ? void 0 : w.focus();
      })), t.key === "Escape" && p(false);
    }}>{n}<svg className="nav-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></a><div id={`nav-${r}-panel`} className={`nav-dropdown${c ? " nav-dropdown--groups" : ""}${g ? " nav-dropdown--open" : ""}`} hidden={!g}>{c ? <div className="nav-dropdown-list nav-dropdown-groups">{c.map(t => <div key={t.heading} className="nav-dropdown-group"><p className="nav-dropdown-heading">{t.heading}</p><ul>{t.links.map(m => <L key={m.to} item={m} pathname={j} />)}</ul></div>)}</div> : <ul className="nav-dropdown-list">{h.map(t => <L key={t.to} item={t} pathname={j} />)}</ul>}</div></li>;
}
function L({
  item: n,
  pathname: o
}) {
  return <li className="nav-dropdown-item"><Link to={n.to} className="nav-dropdown-link" aria-current={o === n.to ? "page" : void 0}>{n.label}</Link></li>;
}
function Navbar({
  variant: n = "transparent"
}) {
  const [o, r] = useState(false),
    [h, c] = useState(false),
    [j, g] = useState(false),
    p = useRef(null),
    b = useRef(null),
    v = useRef(null),
    x = useRef(null),
    f = useLocation();
  useEffect(() => {
    if (!o) return;
    const a = document.documentElement;
    a.classList.add("nav-menu-open");
    const s = i => {
      i.key === "Escape" && r(false);
    };
    return document.addEventListener("keydown", s), () => {
      a.classList.remove("nav-menu-open"), document.removeEventListener("keydown", s);
    };
  }, [o]), useEffect(() => {
    r(false);
  }, [f.key]);
  const y = () => clearTimeout(x.current),
    N = () => {
      y(), c(true);
    },
    t = () => {
      y(), x.current = setTimeout(() => c(false), z);
    };
  useEffect(() => {
    c(false), r(false);
  }, [f.key]), useEffect(() => {
    if (!h) return;
    const a = i => {
        var u;
        (u = p.current) != null && u.contains(i.target) || c(false);
      },
      s = i => {
        var u;
        i.key === "Escape" && (c(false), (u = v.current) == null || u.focus());
      };
    return document.addEventListener("pointerdown", a), document.addEventListener("keydown", s), () => {
      document.removeEventListener("pointerdown", a), document.removeEventListener("keydown", s);
    };
  }, [h]), useEffect(() => () => clearTimeout(x.current), []), useLayoutEffect(() => {
    if (!h) return;
    const a = () => {
      const s = b.current,
        i = s == null ? void 0 : s.querySelector(".nav-dropdown-list");
      if (!i) return;
      const u = Math.max(0, ...[...s.querySelectorAll(".nav-submenu-list")].map(T => T.offsetWidth)),
        P = window.innerWidth - i.getBoundingClientRect().right;
      g(P < u + W);
    };
    return a(), window.addEventListener("resize", a), () => window.removeEventListener("resize", a);
  }, [h]);
  const m = a => {
      a.key === "ArrowDown" && (a.preventDefault(), N(), requestAnimationFrame(() => {
        var s, i;
        return (i = (s = b.current) == null ? void 0 : s.querySelector(".nav-dropdown-link")) == null ? void 0 : i.focus();
      }));
    },
    w = a => {
      var s;
      (s = p.current) != null && s.contains(a.relatedTarget) || c(false);
    },
    A = [{
      label: "Solutions",
      href: "/#industries",
      id: "solutions",
      groups: K
    }, {
      label: "Products",
      href: "/#solutions",
      id: "products",
      links: H
    }, {
      label: "Company",
      href: "/about-us",
      id: "company",
      links: U
    }],
    q = f.pathname.startsWith("/resources"),
    O = `navbar-root${n === "solid" ? " navbar-root--solid" : ""}`;
  return <header className={O}><div className="navbar-container"><div className="navbar-brand"><Link to="/" className="brand-link" aria-label="Star Software Home"><img src={LOGO_SRC} alt="Star Software" className="brand-logo-img" /></Link></div><nav className="navbar-nav" aria-label="Primary Navigation"><ul className="nav-list">{A.map(a => {
            if (a.links || a.groups) return <G key={a.label} {...a} pathname={f.pathname} />;
            const s = !!a.to && f.pathname === a.to;
            return <li key={a.label} className="nav-item">{a.to ? <Link to={a.to} className={`nav-link${s ? " nav-link--active" : ""}`} aria-current={s ? "page" : void 0}>{a.label}</Link> : <a href={a.href} className="nav-link">{a.label}</a>}</li>;
          })}<li ref={p} className="nav-item nav-item--dropdown" onMouseEnter={N} onMouseLeave={t} onBlur={w}><Link ref={v} to="/resources" className={`nav-link nav-dropdown-trigger${q ? " nav-link--active" : ""}`} aria-expanded={h} aria-controls="nav-resources-panel" onKeyDown={m}>Resources<svg className="nav-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></Link><div ref={b} id="nav-resources-panel" className={`nav-dropdown${h ? " nav-dropdown--open" : ""}${j ? " nav-dropdown--flip" : ""}`} hidden={!h}><ul className="nav-dropdown-list">{C.map(a => <li key={a.label} className={`nav-dropdown-item${a.children ? " nav-dropdown-item--has-children" : ""}`}><CK to={a.to} className="nav-dropdown-link">{a.label}{a.children && <svg className="nav-dropdown-caret" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M4.5 3L7.5 6L4.5 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}</CK>{a.children && <div className="nav-submenu"><ul className="nav-submenu-list" aria-label={a.label}>{a.children.map(s => <li key={s.label}><CK to={s.to} className="nav-dropdown-link">{s.label}</CK></li>)}</ul></div>}</li>)}</ul></div></li></ul></nav><div className="navbar-actions"><a href="/contact" className="action-talk">Talk to us</a><a href={DEMO_PATH} className="action-cta-demo">Get a Demo</a><button className="mobile-menu-btn" onClick={() => r(!o)} aria-label="Toggle navigation menu" aria-expanded={o}><span className={`hamburger-bar ${o ? "open" : ""}`} /><span className={`hamburger-bar ${o ? "open" : ""}`} /><span className={`hamburger-bar ${o ? "open" : ""}`} /></button></div></div>{o && <div className="mobile-nav-menu"><ul className="mobile-nav-list">{A.map(a => a.links || a.groups ? <li key={a.label} className="mobile-nav-group"><a href={a.href} className="mobile-nav-group-label" onClick={() => r(false)}>{a.label}</a>{(a.groups || [{
            links: a.links
          }]).map((s, i) => <ul key={s.heading || i} className="mobile-nav-sublist">{s.heading && <li className="mobile-nav-subheading">{s.heading}</li>}{s.links.map(u => <li key={u.label}><Link to={u.to} className="mobile-nav-sublink" onClick={() => r(false)}>{u.label}</Link></li>)}</ul>)}</li> : <li key={a.label}>{a.to ? <Link to={a.to} className="mobile-nav-link" aria-current={f.pathname === a.to ? "page" : void 0} onClick={() => r(false)}>{a.label}</Link> : <a href={a.href} className="mobile-nav-link" onClick={() => r(false)}>{a.label}</a>}</li>)}<li className="mobile-nav-group"><Link to="/resources" className="mobile-nav-group-label" onClick={() => r(false)}>Resources</Link><ul className="mobile-nav-sublist">{C.map(a => <li key={a.label}><CK to={a.to} className="mobile-nav-sublink" onClick={() => r(false)}>{a.label}</CK>{a.children && <ul className="mobile-nav-sublist mobile-nav-sublist--nested">{a.children.map(s => <li key={s.label}><CK to={s.to} className="mobile-nav-sublink mobile-nav-sublink--nested" onClick={() => r(false)}>{s.label}</CK></li>)}</ul>}</li>)}</ul></li><li className="mobile-nav-divider" /><li><a href="/contact" className="mobile-nav-link" onClick={() => r(false)}>Talk to us</a></li><li><a href={DEMO_PATH} className="mobile-nav-cta" onClick={() => r(false)}>Get a Demo</a></li></ul></div>}</header>;
}
const M = "+1 (254) 326-1661",
  R = "info@starsoftware.co",
  V = [{
    heading: "Agents",
    links: [{
      label: "MTR verification",
      to: "/mtr-automation-material-test-certificate-automation"
    }, {
      label: "COA verification",
      to: "/coa-automation"
    }, {
      label: "RFQ to quote",
      to: "/rfq-to-quote"
    }, {
      label: "Accounts payable",
      to: "/ap-automation"
    }, {
      label: "Cash application",
      to: "/cash-application"
    }, {
      label: "Supplier onboarding",
      to: "/supplier-onboarding-automation"
    }, {
      label: "Procurement",
      to: "/procurement-automation"
    }, {
      label: "AR automation",
      to: "/ar-automation"
    }]
  }, {
    heading: "Resources",
    links: [{
      label: "Customer stories",
      to: "/resources#stories"
    }, {
      label: "Blog",
      to: "/resources#library"
    }, {
      label: "QA checklists",
      to: "/resources#qa-center"
    }, {
      label: "FAQs",
      to: "/resources#faqs"
    }]
  }, {
    heading: "Company",
    links: [{
      label: "About us",
      to: "/about-us"
    }, {
      label: "How we work",
      to: "/about-us"
    }, {
      label: "Career",
      to: "/career"
    }, {
      label: "Contact",
      to: "/contact"
    }]
  }],
  Y = [{
    country: "Canada",
    lines: ["4333 St. Catherine West, Suite 201", "Montreal, Quebec H3Z 1P9"]
  }, {
    country: "India",
    lines: ["35, Sector A, Govindpura Industrial Area", "Bhopal, Madhya Pradesh 462023"]
  }],
  X = [{
    label: "Star Software on LinkedIn",
    href: "https://www.linkedin.com/company/starsoftware-official/",
    icon: <path d="M6.94 8.5H3.56V20h3.38zM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92M20.5 13.4c0-3.17-1.69-4.65-3.95-4.65-1.82 0-2.64 1-3.1 1.71V8.5H10.1c.04.94 0 11.5 0 11.5h3.36v-6.42c0-.34.02-.69.13-.93.27-.69.9-1.4 1.95-1.4 1.37 0 1.92 1.05 1.92 2.58V20h3.04z" fill="currentColor" />
  }, {
    label: "Star Software on YouTube",
    href: "https://www.youtube.com/@StarSoftware-AI",
    icon: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8M10 15V9l5.2 3z" fill="currentColor" />
  }];
function Z({
  link: n
}) {
  return n.to ? <Link className="ft-link" to={n.to}>{n.label}</Link> : <a className="ft-link" href={n.href}>{n.label}</a>;
}
function Footer() {
  return <footer className="ft"><div className="ft-in"><div className="ft-cta"><div><p className="ft-cta-k">Ready when you are</p><p className="ft-cta-h">See Star read your own documents.</p></div><a className="ft-cta-btn" href={DEMO_PATH}>Book a demo <ArrowRight size={18} aria-hidden="true" /></a></div><div className="ft-grid"><div className="ft-brand"><Link to="/" aria-label="Star Software home"><img src={LOGO_SRC} alt="Star Software" width="200" height="43" /></Link><p>AI agents that verify documents, catch discrepancies and act across your workflows and ERP.</p><ul className="ft-contact"><li><a href={`tel:${M.replace(/[^\d+]/g, "")}`}><span className="ft-ic"><Phone size={14} aria-hidden="true" /></span>{M}</a></li><li><a href={`mailto:${R}`}><span className="ft-ic"><Mail size={14} aria-hidden="true" /></span>{R}</a></li></ul><div className="ft-social">{X.map(n => <a key={n.href} href={n.href} aria-label={n.label} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true">{n.icon}</svg></a>)}</div></div>{V.map(n => <nav key={n.heading} className="ft-col" aria-label={n.heading}><p className="ft-h">{n.heading}</p><ul>{n.links.map(o => <li key={o.label}><Z link={o} /></li>)}</ul></nav>)}<div className="ft-col ft-offices"><p className="ft-h">Offices</p>{Y.map(n => <address key={n.country}><span className="ft-country"><MapPin size={13} aria-hidden="true" />{n.country}</span>{n.lines.map(o => <span key={o}>{o}</span>)}</address>)}</div></div><div className="ft-bottom"><p>© 2012–{new Date().getFullYear()} Star Software. All rights reserved.</p><Link to="/privacy-policy">Privacy policy</Link></div></div></footer>;
}
export { Footer, MapPin, Navbar };
