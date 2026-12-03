// Ported from the live site (starsoftware.co), chunk useResources-DtSay7ya.js.
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { articlePath, WP_API } from './core';
import { CATEGORY_ICONS, formatDate, cleanHtml, excerptHtml, htmlToText, PINNED_ARTICLES } from './ResourceResponsive';

function ArticleCard({
  article: t
}) {
  const CS = CATEGORY_ICONS[t.category] || Layers;
  return <article className="rh-card"><div className="rh-card-media">{t.image ? <img src={t.image} alt="" className="rh-card-image" loading="lazy" /> : <CS size={56} strokeWidth={1.5} className="rh-card-media-icon" />}</div><div className="rh-card-body"><div><p className="rh-card-kicker">{t.categoryLabel}{t.tag && <><span aria-hidden="true"> · </span>{t.tag}</>}</p><Link to={articlePath(t.slug)}><h3 className="rh-card-title">{t.title}</h3></Link><p className="rh-card-desc">{t.description}</p></div><div className="rh-card-footer"><span className="rh-card-meta">{formatDate(t.date)} · {t.readMinutes} min read</span><Link to={articlePath(t.slug)} className="rh-card-link">{t.type === "case-study" ? "Read case study" : "Read guide"}{" "}<ArrowRight size={16} aria-hidden="true" /></Link></div></div></article>;
}
const z = 15e3,
  h = 100,
  C = ["id", "slug", "date", "title", "categories", "tags", "sticky", "featured_media", "yoast_head_json.title", "yoast_head_json.description", "yoast_head_json.twitter_misc", "yoast_head_json.og_image", "excerpt"].join(","),
  q = `${C},content`,
  G = [["ap-automation", "ap", "AP"], ["ar-automation", "ar", "AR"], ["coa", "coa", "CoA"], ["mtr", "mtr", "MTR"], ["qa-automation", "qa", "QA"], ["transcript-automation", "transcript", "Transcript"]],
  H = "Star Software",
  Q = /\badmin\b/i;
async function _(t, s) {
  const e = new URL(`${WP_API}/${t}`);
  Object.entries(s).forEach(([n, i]) => e.searchParams.set(n, i));
  const a = new AbortController(),
    r = setTimeout(() => a.abort(), z);
  try {
    const n = await fetch(e, {
      signal: a.signal,
      headers: {
        Accept: "application/json"
      }
    });
    if (!n.ok) throw new Error(`WordPress API ${n.status} for ${t}`);
    return {
      data: await n.json(),
      totalPages: Number(n.headers.get("X-WP-TotalPages")) || 1
    };
  } finally {
    clearTimeout(r);
  }
}
async function Y(t, s) {
  const e = await _(t, {
      ...s,
      per_page: h,
      page: 1
    }),
    a = await Promise.all(Array.from({
      length: e.totalPages - 1
    }, (r, n) => _(t, {
      ...s,
      per_page: h,
      page: n + 2
    }).then(i => i.data)));
  return e.data.concat(...a);
}
async function R(t, s, e) {
  const a = [...new Set(s)].filter(Boolean),
    r = [];
  for (let i = 0; i < a.length; i += h) r.push(a.slice(i, i + h));
  return (await Promise.all(r.map(i => _(t, {
    include: i.join(","),
    per_page: h,
    _fields: e
  }).then(l => l.data)))).flat();
}
let p = null;
function b() {
  return p || (p = _("categories", {
    per_page: h,
    _fields: "id,slug"
  }).then(({
    data: t
  }) => new Map(t.map(s => [s.id, s.slug]))).catch(t => {
    throw p = null, t;
  })), p;
}
function A(t) {
  return htmlToText(t || "");
}
function J(t) {
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} & ${t[t.length - 1]}` : t[0];
}
function K(t, s) {
  const e = new Set(t.categories.map(r => s.get(r))),
    a = G.filter(([r]) => e.has(r));
  return a.length ? {
    category: a[0][1],
    categories: a.map(([, r]) => r),
    categoryLabel: `${J(a.map(([,, r]) => r))} Automation`
  } : {
    category: "others",
    categories: ["others"],
    categoryLabel: "Industry & Trends"
  };
}
function V(t, s, e) {
  const a = t.tags.map(i => s.get(i)).filter(Boolean),
    r = e.toLowerCase(),
    n = r.split(" ")[0];
  return a.find(i => !r.includes(i.toLowerCase()) && !i.toLowerCase().includes(n)) || a[0] || "";
}
function X(t, s) {
  var n, i;
  const e = (i = (n = t.yoast_head_json) == null ? void 0 : n.twitter_misc) == null ? void 0 : i["Est. reading time"],
    a = parseInt(e, 10);
  if (a > 0) return a;
  const r = (s || "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(r / 225));
}
function S(t, {
  categorySlugs: s,
  tagNames: e,
  cardImages: a
}, r) {
  var f, g, m, u, j, T, x;
  const n = t.yoast_head_json || {},
    {
      category: i,
      categories: l,
      categoryLabel: o
    } = K(t, s),
    d = (f = n.twitter_misc) == null ? void 0 : f["Written by"];
  return {
    id: t.id,
    slug: t.slug,
    featured: !!t.sticky,
    type: "guide",
    category: i,
    categories: l,
    categoryLabel: o,
    tag: V(t, e, o),
    title: A((g = t.title) == null ? void 0 : g.rendered),
    seoTitle: n.title ? A(n.title) : null,
    description: n.description || A((m = t.excerpt) == null ? void 0 : m.rendered).replace(/\s*\[…\]\s*$/, "…"),
    author: d && !Q.test(d) ? d : H,
    date: t.date.slice(0, 10),
    readMinutes: X(t, r),
    image: ((u = a.get(t.featured_media)) == null ? void 0 : u.card) || ((T = (j = n.og_image) == null ? void 0 : j[0]) == null ? void 0 : T.url) || null,
    cover: Z(a.get(t.featured_media), (x = n.og_image) == null ? void 0 : x[0])
  };
}
function Z(t, s) {
  return t != null && t.cover ? t.cover : s != null && s.url ? {
    src: s.url,
    width: s.width || null,
    height: s.height || null
  } : null;
}
async function M(t) {
  const s = await R("tags", t.flatMap(e => e.tags), "id,name").catch(() => []);
  return new Map(s.map(e => [e.id, A(e.name)]));
}
async function O(t) {
  const s = await R("media", t.map(e => e.featured_media), "id,source_url,media_details").catch(() => []);
  return new Map(s.map(e => {
    var o, d, f, g, m;
    const a = ((o = e.media_details) == null ? void 0 : o.sizes) || {},
      r = {
        source_url: e.source_url,
        width: (d = e.media_details) == null ? void 0 : d.width,
        height: (f = e.media_details) == null ? void 0 : f.height
      },
      n = a.large || r,
      i = [a.medium_large, a.large, a["1536x1536"], a["2048x2048"], r].filter(u => (u == null ? void 0 : u.source_url) && u.width),
      l = [...new Map(i.map(u => [u.width, `${u.source_url} ${u.width}w`])).values()].join(", ");
    return [e.id, {
      card: ((g = a.medium_large) == null ? void 0 : g.source_url) || ((m = a.large) == null ? void 0 : m.source_url) || e.source_url,
      cover: {
        src: n.source_url,
        width: n.width || null,
        height: n.height || null,
        srcset: l
      }
    }];
  }));
}
let w = null;
function tt() {
  return w || (w = (async () => {
    const [t, s] = await Promise.all([Y("posts", {
        _fields: C,
        orderby: "date",
        order: "desc"
      }), b()]),
      [e, a] = await Promise.all([M(t), O(t)]);
    return t.map(r => S(r, {
      categorySlugs: s,
      tagNames: e,
      cardImages: a
    }));
  })().catch(t => {
    throw w = null, t;
  })), w;
}
const y = new Map();
function et(t) {
  if (!y.has(t)) {
    const s = (async () => {
      var o;
      const [{
          data: e
        }, a] = await Promise.all([_("posts", {
          slug: t,
          _fields: q
        }), b()]),
        r = e[0];
      if (!r) return null;
      const [n, i] = await Promise.all([M([r]), O([r])]),
        l = cleanHtml(((o = r.content) == null ? void 0 : o.rendered) || "");
      return {
        article: S(r, {
          categorySlugs: a,
          tagNames: n,
          cardImages: i
        }, htmlToText(l)),
        sections: excerptHtml(l)
      };
    })().catch(e => {
      throw y.delete(t), e;
    });
    y.set(t, s);
  }
  return y.get(t);
}
function useArticles() {
  const [t, s] = useState({
    status: "loading",
    articles: []
  });
  return useEffect(() => {
    let e = true;
    return tt().then(a => e && s({
      status: "live",
      articles: a
    })).catch(a => {
      console.warn("Resource hub: showing saved articles, WordPress API unavailable.", a), e && s({
        status: "fallback",
        articles: PINNED_ARTICLES
      });
    }), () => {
      e = false;
    };
  }, []), t;
}
function useArticle(t) {
  const [s, e] = useState({
    slug: t,
    status: "loading",
    article: null,
    sections: null
  });
  return useEffect(() => {
    let a = true;
    return e({
      slug: t,
      status: "loading",
      article: null,
      sections: null
    }), et(t).then(r => {
      a && e(r ? {
        slug: t,
        status: "live",
        article: r.article,
        sections: r.sections
      } : {
        slug: t,
        status: "notfound",
        article: null,
        sections: null
      });
    }).catch(async r => {
      var l;
      if (!a) return;
      console.warn(`Article "${t}": showing saved copy, WordPress API unavailable.`, r);
      const n = PINNED_ARTICLES.find(o => o.slug === t);
      if (!n) {
        e({
          slug: t,
          status: "notfound",
          article: null,
          sections: null
        });
        return;
      }
      const {
        ARTICLE_CONTENT: i
      } = await (async () => {
        const {
          ARTICLE_CONTENT: o
        } = await import("./articleContent");
        return {
          ARTICLE_CONTENT: o
        };
      })().catch(() => ({
        ARTICLE_CONTENT: {}
      }));
      a && e({
        slug: t,
        status: "fallback",
        article: n,
        sections: ((l = i[t]) == null ? void 0 : l.sections) || null
      });
    }), () => {
      a = false;
    };
  }, [t]), s.slug === t ? s : {
    slug: t,
    status: "loading",
    article: null,
    sections: null
  };
}
export { ArticleCard, useArticles, useArticle };
