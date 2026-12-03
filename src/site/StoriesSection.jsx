// Ported from the live site (starsoftware.co), chunk StoriesSection-gemn8Twl.js.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Building2 } from 'lucide-react';
import { CUSTOMER_STORIES, storyPath } from './core';
import { SectionHead } from './ResourceResponsive';

const h = [{
    id: "success-story",
    label: "Success story",
    plural: "Success stories"
  }, {
    id: "case-study",
    label: "Case study",
    plural: "Case studies"
  }],
  TOPIC_LABELS = {
    ap: "AP automation",
    ar: "AR automation",
    coa: "CoA & MTR automation",
    mtr: "MTR automation",
    po: "Sales order automation"
  };
function storyKindLabel(e) {
  var a;
  return ((a = h.find(t => t.id === e)) == null ? void 0 : a.label) || "Customer story";
}
function StoryCard({
  story: e
}) {
  return <article className="rx-story"><Link to={storyPath(e.slug)} className="rx-story-media" tabIndex={-1} aria-hidden="true">{e.image ? <img src={e.image} alt="" loading="lazy" /> : <Building2 size={40} />}<span className="rx-story-kind rx-story-kind--success-story">Customer story</span></Link><div className="rx-story-body"><p className="rx-story-company"><Building2 size={15} aria-hidden="true" />{e.company}<span className="rx-story-topic">{TOPIC_LABELS[e.topic]}</span></p><Link to={storyPath(e.slug)} className="rs-title-link"><h3 className="rx-story-title">{e.title}</h3></Link><p className="rs-desc rx-story-desc">{e.summary}</p><Link to={storyPath(e.slug)} className="rs-read rx-story-read">Read the story <ArrowRight size={16} aria-hidden="true" /></Link></div></article>;
}
const c = 6;
function StoriesSection() {
  const [e, a] = useState(false),
    t = e ? CUSTOMER_STORIES : CUSTOMER_STORIES.slice(0, c);
  return <section id="stories" className="rs-section" aria-labelledby="rx-stories-heading"><SectionHead id="rx-stories-heading" eyebrow={"Case studies & success stories"} title="How teams automate with Star Software" /><div className="rx-stories">{t.map(r => <StoryCard key={r.slug} story={r} />)}</div>{CUSTOMER_STORIES.length > c && <div className="rx-more"><button type="button" className="rx-more-btn" aria-expanded={e} onClick={() => a(r => !r)}>{e ? "Show fewer stories" : "Show more stories"}<ChevronDown size={18} aria-hidden="true" style={e ? {
          transform: "rotate(180deg)"
        } : void 0} /></button></div>}</section>;
}
export { StoriesSection, TOPIC_LABELS, StoryCard, storyKindLabel };
