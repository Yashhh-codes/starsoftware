// Ported from the live site (starsoftware.co), chunk ArticleDetail-Dta77OFH.js.
import React, { useState, useMemo, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Check, Mail, ArrowLeft, ScanLine, Copy } from 'lucide-react';
import { Breadcrumb } from '../Breadcrumb';
import { usePageMeta, LOGO_SRC, DEMO_PATH } from '../core';
import { useHeadings, withMarkup, enhanceArticle, dropTitleSection, ArticleToc, ArticleAside, DEMO_ANCHOR, categoryInfo } from '../enhanceArticle';
import { Navbar, Footer } from '../Footer';
import { formatDate } from '../ResourceResponsive';
import { useRollingNumbers } from '../RollingNumber';
import { useArticle, useArticles, ArticleCard } from '../useResources';
import './ArticleDetail.page.css';

/* empty css                      */const l = {
    efficiency: {
      value: "95%",
      label: "increase in manual data-entry efficiency"
    },
    errors: {
      value: "82%",
      label: "decrease in manual document review errors"
    },
    costs: {
      value: "70%",
      label: "reduction in operation costs"
    }
  },
  G = {
    ap: [{
      value: "90%",
      label: "decrease in human error"
    }, {
      value: "85%",
      label: "increase in overall AP efficiency"
    }, {
      value: "99%",
      label: "reduction in manual entry"
    }],
    ar: [{
      value: "~90%",
      label: "auto lockbox matching with invoice and remittance"
    }, l.costs, l.errors],
    coa: [{
      value: "Up to 70%",
      label: "lower operational costs with automated CoA processing"
    }, l.efficiency, l.errors],
    mtr: [{
      value: "90%",
      label: "less MTR processing time at Dover Tubular Alloys"
    }, l.efficiency, l.errors],
    transcript: [{
      value: "68%",
      label: "increase in enrollment speed"
    }, {
      value: "96%",
      label: "increase in workflow efficiency"
    }, {
      value: "310%",
      label: "return on investment"
    }]
  },
  V = [l.efficiency, l.errors, l.costs],
  q = "Star Software by the numbers";
function J(t) {
  return G[t] || V;
}
function Q({
  articleTitle: t,
  articleUrl: s
}) {
  const [r, h] = useState(false),
    [o, c] = useState(null),
    p = () => {
      navigator.clipboard.writeText(s), h(true), setTimeout(() => h(false), 2e3);
    },
    d = () => {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(s)}`, "_blank");
    },
    j = () => {
      const i = `Check out "${t}" from Star Software - ${s}`;
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(i)}`, "_blank");
    },
    n = () => {
      const i = `Check out: ${t}`,
        f = `I thought you'd find this article interesting: ${t}

${s}`;
      window.location.href = `mailto:?subject=${encodeURIComponent(i)}&body=${encodeURIComponent(f)}`;
    };
  return <div className="rh-share"><div className="rh-share-group"><p className="rh-share-label" id="rh-share-label">Share this article</p><div className="rh-share-buttons" role="group" aria-labelledby="rh-share-label"><button type="button" className="rh-share-btn" onClick={d} title="Share on LinkedIn" aria-label="Share on LinkedIn"><span className="rh-share-in" aria-hidden="true">in</span></button><button type="button" className="rh-share-btn" onClick={j} title="Share on X" aria-label="Share on X"><span aria-hidden="true">𝕏</span></button><button type="button" className="rh-share-btn" onClick={p} title={r ? "Link copied" : "Copy link"} aria-label={r ? "Link copied" : "Copy link"}>{r ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}</button><button type="button" className="rh-share-btn" onClick={n} title="Share by email" aria-label="Share by email"><Mail size={16} aria-hidden="true" /></button></div></div><div className="rh-share-group"><p className="rh-share-label" id="rh-helpful-label">Was this article helpful?</p><div className="rh-share-buttons" role="group" aria-labelledby="rh-helpful-label"><button type="button" className={`rh-helpful-btn${o === true ? " rh-helpful-btn--yes" : ""}`} aria-pressed={o === true} onClick={() => c(true)}>Yes</button><button type="button" className={`rh-helpful-btn${o === false ? " rh-helpful-btn--no" : ""}`} aria-pressed={o === false} onClick={() => c(false)}>No</button></div></div></div>;
}
function Z({
  category: t
}) {
  const s = categoryInfo(t);
  return <aside className="rh-inline-promo" aria-label="Star Software for this"><span className="rh-inline-promo-ic" aria-hidden="true"><ScanLine size={22} /></span><div className="rh-inline-promo-text"><p className="rh-inline-promo-kicker">Star Software for this</p><p className="rh-inline-promo-title">{s.title}</p><p className="rh-inline-promo-desc">{s.description}</p></div><a className="rh-inline-promo-cta" href={DEMO_ANCHOR}>See how it works <ArrowRight size={16} aria-hidden="true" /></a></aside>;
}
function ge() {
  var k;
  const {
      slug: t
    } = useParams(),
    {
      status: s,
      article: r,
      sections: h
    } = useArticle(t),
    {
      articles: o
    } = useArticles();
  usePageMeta(r ? r.seoTitle || `${r.title} | Star Software Resources` : s === "loading" ? "Resources | Star Software" : "Resource not found | Star Software", r ? r.description : void 0, ((k = r == null ? void 0 : r.cover) == null ? void 0 : k.src) || (r == null ? void 0 : r.image));
  const c = useMemo(() => {
      if (!r) return [];
      const a = o.filter(x => x.slug !== r.slug),
        u = a.filter(x => x.category === r.category),
        A = a.filter(x => x.category !== r.category);
      return [...u, ...A].slice(0, 3);
    }, [r, o]),
    p = useRef(null),
    d = useHeadings(p, `${t}:${s}`),
    j = useMemo(() => d.length >= 2 ? d : [{
      id: "rh-overview",
      text: "Overview"
    }, ...d, ...(c.length ? [{
      id: "rh-keep-title",
      text: "Keep reading"
    }] : []), {
      id: "rh-explore",
      text: "Next steps"
    }], [d, c]),
    n = useMemo(() => h ? withMarkup(enhanceArticle(dropTitleSection(h, r == null ? void 0 : r.title), {
      stats: J(r == null ? void 0 : r.category),
      caption: q
    })) : null, [h, r]);
  useRollingNumbers(p, n);
  const i = (r == null ? void 0 : r.cover) || (r != null && r.image ? {
      src: r.image
    } : null),
    f = n && n.length ? Math.max(0, Math.floor(n.length / 2) - 1) : -1;
  return s === "loading" ? <div className="resource-hub-page rh-article-page"><Navbar variant="solid" /><div className="rh-article-layout" aria-busy="true" aria-label="Loading article"><header className="rh-article-header"><Breadcrumb trail={[["Resources", "/resources"]]} className="rh-article-crumbs" /><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--kicker" aria-hidden="true" /><span className="rh-skeleton rh-article-skeleton-title" aria-hidden="true" /><span className="rh-skeleton rh-article-skeleton-title rh-article-skeleton-title--short" aria-hidden="true" /><span className="rh-skeleton rh-skeleton-line rh-skeleton-line--meta" aria-hidden="true" /></header><div className="rh-article-body" aria-hidden="true">{Array.from({
          length: 6
        }, (a, u) => <span key={u} className={`rh-skeleton rh-skeleton-line rh-article-skeleton-line${u % 3 === 2 ? " rh-skeleton-line--short" : ""}`} />)}</div></div><Footer /></div> : r ? <div className="resource-hub-page rh-article-page" style={{
    position: "relative"
  }}><div className="watermark-left" style={{
      position: "fixed",
      left: "20px",
      top: "50%",
      transform: "translateY(-50%) rotate(-28deg)",
      zIndex: 0,
      pointerEvents: "none",
      opacity: .18
    }}><img src={LOGO_SRC} alt="" style={{
        width: "320px",
        height: "auto",
        userSelect: "none",
        WebkitUserDrag: "none",
        display: "block"
      }} /></div><div className="watermark-right" style={{
      position: "fixed",
      top: "50%",
      transform: "translateY(-50%) rotate(-28deg)",
      zIndex: 0,
      pointerEvents: "none",
      opacity: .18
    }}><img src={LOGO_SRC} alt="" style={{
        width: "320px",
        height: "auto",
        userSelect: "none",
        WebkitUserDrag: "none",
        display: "block"
      }} /></div><Navbar variant="solid" /><div style={{
      position: "relative",
      zIndex: 1
    }}><article className="rh-article-layout"><header className="rh-article-header"><Breadcrumb trail={[["Resources", "/resources"], [r.title]]} className="rh-article-crumbs" /><span className="rh-article-category">{r.categoryLabel}</span><h1 className="rh-article-h1">{r.title}</h1><div className="rh-article-meta"><span>{r.author}</span><span>·</span><span>{formatDate(r.date)}</span><span>·</span><span>{r.readMinutes} min read</span></div></header><div className="rh-article-body" id="rh-overview" tabIndex={-1}>{i && <figure className="rh-article-cover"><img src={i.src} srcSet={i.srcset || void 0} sizes="(max-width: 860px) 100vw, (max-width: 1599px) 768px, (max-width: 2099px) 920px, 1200px" alt="" width={i.width || void 0} height={i.height || void 0} decoding="async" fetchPriority="high" /></figure>}<p className="rh-article-lede">{r.description}</p><ArticleToc headings={j} /><div className="rh-article-content" ref={p}>{n ? n.map((a, u) => <React.Fragment key={a.id}><section className="rh-article-section">{a.title && <h2 className="rh-article-section-title">{a.title}</h2>}<div className="rh-article-html" dangerouslySetInnerHTML={a.markup} /></section>{u === f && <Z category={r.category} />}</React.Fragment>) : <p className="rh-article-note">This guide is being expanded with the full write-up. In the meantime, reach out via{" "}<a href="/contact">Talk to us</a> if you'd like to discuss {r.categoryLabel.toLowerCase()}{" "}for your team.</p>}</div><Q articleTitle={r.title} articleUrl={window.location.href} />{c.length > 0 && <section className="rh-keep" aria-labelledby="rh-keep-title"><div className="rh-keep-head"><h2 id="rh-keep-title" className="rh-keep-title" tabIndex={-1}>Keep reading</h2><Link to={`/resources?type=guide&category=${r.category}#library`} className="rh-keep-more">More on {r.categoryLabel}{" "}<ArrowRight size={16} aria-hidden="true" /></Link></div><div className="rh-article-grid">{c.map(a => <ArticleCard key={a.slug} article={a} />)}</div></section>}<aside className="rh-article-cta" id="rh-explore" tabIndex={-1} aria-labelledby="rh-article-cta-title"><p className="rh-article-cta-kicker">Star Software</p><h2 id="rh-article-cta-title" className="rh-article-cta-title">Ready to automate your document workflows?</h2><p className="rh-article-cta-text">Talk to our team about document extraction, validation and workflow automation, or keep exploring guides from the resource hub.</p><div className="rh-article-cta-actions"><a className="rh-btn-primary" href={DEMO_PATH}>Get a Demo <ArrowRight size={16} aria-hidden="true" /></a><Link className="rh-btn-secondary" to="/resources">Explore resources</Link></div></aside><p className="rh-article-foot-meta"><strong>Star Software</strong><span aria-hidden="true">·</span><span>{r.categoryLabel}</span><span aria-hidden="true">·</span><span>Updated {formatDate(r.date)}</span></p></div><ArticleAside headings={j} category={r.category} /></article><Footer /></div></div> : <div className="resource-hub-page"><Navbar variant="solid" /><div className="rh-not-found"><h1 className="rh-h1" style={{
        fontSize: 28
      }}>Resource not found</h1><p className="rh-hero-copy">This guide may have moved or been retired.</p><Link to="/resources" className="rh-featured-link" style={{
        justifyContent: "center",
        marginTop: "1.5rem"
      }}><ArrowLeft size={18} /><span>Back to Resource Hub</span></Link></div><Footer /></div>;
}
export default ge;
