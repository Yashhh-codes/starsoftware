// Ported from the live site (starsoftware.co), chunk StoryDetail-CD_4nRSe.js.
import { useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Building2 } from 'lucide-react';
import { Breadcrumb } from '../Breadcrumb';
import { CUSTOMER_STORIES, usePageMeta, DEMO_PATH } from '../core';
import { useHeadings, withMarkup, enhanceArticle, ArticleToc, ArticleAside } from '../enhanceArticle';
import { Navbar, Footer } from '../Footer';
import { excerptHtml } from '../ResourceResponsive';
import { useRollingNumbers, RollingNumber } from '../RollingNumber';
import { storyKindLabel, TOPIC_LABELS, StoryCard } from '../StoriesSection';
import './StoryDetail.page.css';

/* empty css                      */function W() {
  var h;
  const {
      slug: i
    } = useParams(),
    e = CUSTOMER_STORIES.find(r => r.slug === i);
  usePageMeta(e ? `${e.company}: ${storyKindLabel(e.kind)} | Star Software Resources` : "Story not found | Star Software", e == null ? void 0 : e.summary);
  const t = useRef(null),
    c = useHeadings(t, i),
    o = useMemo(() => e ? withMarkup(enhanceArticle(excerptHtml(e.html), null, {
      figures: false
    })) : null, [e]);
  useRollingNumbers(t, o);
  const n = useMemo(() => {
    if (!e) return [];
    const r = CUSTOMER_STORIES.filter(a => a.slug !== e.slug);
    return [...r.filter(a => a.topic === e.topic), ...r.filter(a => a.topic !== e.topic)].slice(0, 2);
  }, [e]);
  return e ? <div className="resource-hub-page rh-article-page"><Navbar variant="solid" /><article className="rh-article-layout"><header className="rh-article-header"><Breadcrumb trail={[["Resources", "/resources"], [e.title]]} className="rh-article-crumbs" /><span className="rh-article-category">{storyKindLabel(e.kind)} · {e.label || TOPIC_LABELS[e.topic]}</span><h1 className="rh-article-h1">{e.title}</h1><div className="rh-article-meta"><Building2 size={16} aria-hidden="true" /><span>{e.company}</span></div></header><div className="rh-article-body"><p className="rh-article-lede">{e.summary}</p>{((h = e.metrics) == null ? void 0 : h.length) > 0 && <div className="rh-stats rx-story-metrics">{e.metrics.map(r => <div key={r.label} className="rh-stat"><p className={r.value.length > 6 ? "rh-stat-value rh-stat-value--long" : "rh-stat-value"}><RollingNumber value={r.value} /></p><p className="rh-stat-label">{r.label}</p>{r.note && <p className="rh-stat-note">{r.note}</p>}</div>)}</div>}{e.image && <img className="rx-story-hero" src={e.image} alt="" />}<ArticleToc headings={c} /><div className="rh-article-content" ref={t}>{o.map(r => <section key={r.id} className="rh-article-section">{r.title && <h2 className="rh-article-section-title">{r.title}</h2>}<div className="rh-article-html" dangerouslySetInnerHTML={r.markup} /></section>)}</div>{n.length > 0 && <div className="rx-related"><span className="rh-section-eyebrow">More customer stories</span><div className="rx-stories">{n.map(r => <StoryCard key={r.slug} story={r} />)}</div></div>}<div className="rh-crosssell" style={{
          marginTop: "4rem"
        }}><div className="rh-crosssell-stripe" aria-hidden="true" /><div className="rh-crosssell-inner" style={{
            display: "block"
          }}><h2 className="rh-h2">{e.cta ? e.cta.replace(/\.$/, "") : "See what Star Software can do for your documents"}</h2><p className="rh-crosssell-copy">See how it works on your own documents in a live demo with the Star Software team.</p><div className="rh-crosssell-ctas"><a className="rh-btn-primary" href={DEMO_PATH}><span>Schedule a live demo</span><ArrowRight size={18} /></a></div></div></div></div><ArticleAside headings={c} category={e.topic === "coa" ? "coa" : e.topic} /></article><Footer /></div> : <div className="resource-hub-page"><Navbar variant="solid" /><div className="rh-not-found"><h1 className="rh-h1" style={{
        fontSize: 28
      }}>Story not found</h1><p className="rh-hero-copy">This story may have moved.</p><Link to="/resources#stories" className="rh-featured-link" style={{
        justifyContent: "center",
        marginTop: "1.5rem"
      }}><ArrowLeft size={18} /><span>All customer stories</span></Link></div><Footer /></div>;
}
export default W;
