// Blog posts at their old starsoftware.co addresses (/<post-slug>/), delivered
// as ready-made HTML.
//
// vercel.json sends every one-segment address that isn't a file to this
// function. It looks the slug up in WordPress and returns the site's
// app page (app-shell.html) with the post's title, description, share tags, structured data
// and full text already in it, so search engines and AI crawlers read the post
// without running JavaScript. The React app then loads as usual and draws the
// designed article page over it.
//
// - An app page (/about-us/ and the like) gets the app page unchanged.
// - An unknown address gets the app page with a 404 status and noindex; the app
//   shows its "not found" page.
//
// Caching: Vercel's CDN keeps each response for an hour and, after that,
// keeps serving the saved copy while it refreshes it in the background
// (stale-while-revalidate). Visitors and crawlers almost never wait on
// WordPress, and each post is fetched from WordPress at most about once an
// hour, however many times it's visited. An edit in WordPress shows within an
// hour.
//
// Settings (Vercel environment variables, both optional):
// - WP_API_URL: the WordPress REST API (default: the current site's).
// - SITE_URL: the public address used in canonical links (default:
//   https://starsoftware.co).

import { APP_SEGMENTS } from '../src/data/publicPages.js';
import { finalHref, finalSrc, finalSrcset } from '../src/utils/finalLink.js';

const WP_API = (process.env.WP_API_URL || 'https://cms.starsoftware.co/wp-json/wp/v2').replace(/\/$/, '');
const WP_ORIGIN = new URL(WP_API).origin;
const SITE = (process.env.SITE_URL || 'https://starsoftware.co').replace(/\/$/, '');

const CACHE_FOUND = 'public, max-age=0, s-maxage=3600, stale-while-revalidate=31536000';
const CACHE_MISSING = 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400';
const CACHE_ERROR = 'no-store';

const POST_FIELDS = 'slug,date_gmt,modified_gmt,link,title,content,excerpt,yoast_head_json';

// The app pages written by scripts/prerender.mjs, the same for every request
// of a deployment, so each is read once per function instance:
// - app-shell.html: the app page without any page's own tags;
// - article-shell.html: the same, with the article page's code and styles
//   linked, for posts.
const templates = new Map();
function loadTemplate(origin, name = 'app-shell.html') {
  if (!templates.has(name)) {
    templates.set(
      name,
      fetch(`${origin}/${name}`, { signal: AbortSignal.timeout(8000) })
        .then((res) => {
          if (!res.ok) throw new Error(`${name} ${res.status}`);
          return res.text();
        })
        .catch((error) => {
          templates.delete(name);
          throw error;
        })
    );
  }
  return templates.get(name);
}

async function fetchPost(slug) {
  const url = `${WP_API}/posts?slug=${encodeURIComponent(slug)}&_fields=${POST_FIELDS}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8000), headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`WordPress API ${res.status}`);
  const posts = await res.json();
  return Array.isArray(posts) && posts.length ? posts[0] : null;
}

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// WordPress titles arrive HTML-encoded (&#8217; and the like).
const decodeEntities = (value) =>
  String(value ?? '')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const escapeRe = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const textOf = (html) => decodeEntities(String(html ?? '').replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// The post body for crawlers: the article's own markup without scripts,
// styles, embeds or inline event handlers. Links to the WordPress host are
// pointed at the public site, and links to this site's own pages straight at
// their final address (src/utils/finalLink.js), so none goes through a
// redirect; images in the post on the old starsoftware.co/wp-content address
// load from cms.starsoftware.co directly. Exported so it can be tested on real
// posts.
export function cleanBody(html) {
  return String(html ?? '')
    .replace(/<(script|style|noscript|iframe|object|embed|form)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<(script|style|iframe|object|embed|link|meta|input|button)\b[^>]*\/?>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"')
    .replace(new RegExp(`href=(["'])${escapeRe(WP_ORIGIN)}/(?!wp-content/)`, 'g'), `href=$1${SITE}/`)
    .replace(/\bhref=(["'])([^"']*)\1/gi, (match, quote, href) => `href=${quote}${finalHref(href)}${quote}`)
    .replace(/\b(src|data-src)=(["'])([^"']*)\2/gi, (match, attr, quote, src) => `${attr}=${quote}${finalSrc(src)}${quote}`)
    .replace(/\b(srcset|data-srcset)=(["'])([^"']*)\2/gi, (match, attr, quote, set) => `${attr}=${quote}${finalSrcset(set)}${quote}`);
}

// Yoast's structured data, with any WordPress-host addresses moved to the
// public site (when WordPress runs on its own subdomain).
// A TechArticle node is also typed Article: tools that look for an Article
// (Google's article results, site auditors) don't count TechArticle alone.
// The WebSite node loses Yoast's site-search action (potentialAction
// SearchAction): the site has no search box, and Google crawled the
// addresses built from its {search_term_string} template as pages.
function withArticleType(schema) {
  const graph = schema?.['@graph'];
  if (!Array.isArray(graph)) return schema;
  return {
    ...schema,
    '@graph': graph.map((node) => {
      const types = [].concat(node?.['@type'] || []);
      if (types.includes('WebSite') && node.potentialAction) {
        const actions = [].concat(node.potentialAction).filter((a) => ![].concat(a?.['@type'] || []).includes('SearchAction'));
        const { potentialAction, ...rest } = node;
        return actions.length ? { ...rest, potentialAction: actions } : rest;
      }
      return types.includes('TechArticle') && !types.includes('Article') ? { ...node, '@type': ['Article', ...types] } : node;
    }),
  };
}

function schemaOf(yoast) {
  if (!yoast?.schema) return '';
  const json = JSON.stringify(withArticleType(yoast.schema))
    .split(`${WP_ORIGIN}/`)
    .join(`${SITE}/`)
    .replace(new RegExp(`${escapeRe(SITE)}/wp-content/`, 'g'), `${WP_ORIGIN}/wp-content/`)
    .replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}

// Yoast's @graph node types, e.g. Article, WebPage, FAQPage.
function schemaTypes(yoast) {
  const types = new Set();
  for (const node of yoast?.schema?.['@graph'] || []) {
    for (const type of [].concat(node?.['@type'] || [])) types.add(type);
  }
  return types;
}

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const PUBLISHER = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Star Software',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/apple-touch-icon.png` },
};

// A post whose Yoast data has no article node at all: one built from the
// post itself, so search engines and AI tools read its headline, picture
// and dates. (None today; a safeguard for posts Yoast hasn't described.)
function articleSchema(post, canonical, title, description, image) {
  if (['Article', 'BlogPosting', 'NewsArticle', 'TechArticle'].some((t) => schemaTypes(post.yoast_head_json).has(t))) return '';
  const writer = post.yoast_head_json?.twitter_misc?.['Written by'];
  return jsonLd({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title.length > 110 ? `${title.slice(0, 107).replace(/\s+\S*$/, '')}…` : title,
    description,
    ...(image?.url ? { image: [image.url] } : {}),
    datePublished: `${post.date_gmt}Z`,
    dateModified: `${post.modified_gmt}Z`,
    author: writer && !/\badmin\b/i.test(writer) ? { '@type': 'Person', name: writer } : PUBLISHER,
    publisher: PUBLISHER,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  });
}

// An FAQ post ("faq" or "frequently asked questions" in its address or
// title) whose Yoast data has no FAQPage: one built from its own question
// headings (an h2 or h3 ending in "?") and the text under each, up to the
// next heading or rule. Only with three or more questions.
function faqSchema(post, title) {
  if (schemaTypes(post.yoast_head_json).has('FAQPage')) return '';
  if (!/\bfaqs?\b|frequently[- ]asked[- ]questions/i.test(`${post.slug} ${title}`)) return '';
  const html = String(post.content?.rendered ?? '');
  const heads = [...html.matchAll(/<h([23])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  const items = [];
  heads.forEach((m, i) => {
    const question = textOf(m[2]).replace(/^\d+[.)]\s*/, '');
    if (!question.endsWith('?')) return;
    const start = m.index + m[0].length;
    const next = html.slice(start).search(/<h[1-6]\b|<hr\b/i);
    const answer = textOf(html.slice(start, next === -1 ? undefined : start + next));
    if (answer) items.push({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } });
  });
  if (items.length < 3) return '';
  return jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items });
}

function headTags(post, canonical) {
  const yoast = post.yoast_head_json || {};
  const title = yoast.title || `${textOf(post.title?.rendered)} | Star Software`;
  const description = yoast.description || textOf(post.excerpt?.rendered).replace(/\s*\[…\]\s*$/, '…');
  const image = yoast.og_image?.[0];
  const tags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="Star Software" />`,
    `<meta property="og:title" content="${escapeHtml(yoast.og_title || title)}" />`,
    `<meta property="og:description" content="${escapeHtml(yoast.og_description || description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="article:published_time" content="${escapeHtml(`${post.date_gmt}Z`)}" />`,
    `<meta property="article:modified_time" content="${escapeHtml(`${post.modified_gmt}Z`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (image?.url) {
    tags.push(`<meta property="og:image" content="${escapeHtml(image.url)}" />`);
    if (image.width) tags.push(`<meta property="og:image:width" content="${escapeHtml(image.width)}" />`);
    if (image.height) tags.push(`<meta property="og:image:height" content="${escapeHtml(image.height)}" />`);
  }
  const headline = textOf(post.title?.rendered);
  const extra = [schemaOf(yoast), articleSchema(post, canonical, headline, description, image), faqSchema(post, headline)].filter(Boolean);
  return { title, html: tags.join('\n    ') + '\n    ' + extra.join('\n    ') };
}

// What a crawler (or a visitor before the app loads) sees inside #root. It's
// hidden for the first moments so visitors don't see it flash before the
// designed page replaces it; if the app fails to load, it fades in.
function bodyMarkup(post) {
  const title = textOf(post.title?.rendered);
  const author = post.yoast_head_json?.twitter_misc?.['Written by'];
  const date = post.date_gmt.slice(0, 10);
  return `<style>.ssr-post{max-width:760px;margin:0 auto;padding:32px 16px;font-family:system-ui,sans-serif;line-height:1.6;animation:ssr-show 0s 4s both}@keyframes ssr-show{from{visibility:hidden}to{visibility:visible}}.ssr-post img{max-width:100%;height:auto}</style>
      <div class="ssr-post">
        <nav aria-label="Breadcrumb"><a href="/">Star Software</a> › <a href="/resources/">Resources</a></nav>
        <article>
          <h1>${escapeHtml(title)}</h1>
          <p><time datetime="${escapeHtml(date)}">${escapeHtml(date)}</time>${author && !/\badmin\b/i.test(author) ? ` · ${escapeHtml(author)}` : ''}</p>
          ${cleanBody(post.content?.rendered)}
        </article>
      </div>`;
}

function render(template, { title, head, body, noindex }) {
  let html = template;
  if (title) html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  const extra = [noindex ? '<meta name="robots" content="noindex" />' : '', head || ''].filter(Boolean).join('\n    ');
  if (extra) html = html.replace('</head>', `    ${extra}\n  </head>`);
  if (body) html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

export default async function handler(req, res) {
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const proto = req.headers['x-forwarded-proto'] || (host?.startsWith('localhost') ? 'http' : 'https');
  const origin = `${proto}://${host}`;
  const slug = String(req.query.slug || '').toLowerCase();

  res.setHeader('Content-Type', 'text/html; charset=utf-8');

  let template;
  try {
    template = await loadTemplate(origin);
  } catch (error) {
    console.error('page: app-shell.html unavailable', error.message);
    res.setHeader('Cache-Control', CACHE_ERROR);
    res.status(502).send('The page could not be loaded. Please try again in a moment.');
    return;
  }

  // An app page: the app draws it.
  if (APP_SEGMENTS.has(slug)) {
    res.setHeader('Cache-Control', CACHE_FOUND);
    res.status(200).send(template);
    return;
  }

  if (!/^[a-z0-9][a-z0-9-]{0,199}$/.test(slug)) {
    res.setHeader('Cache-Control', CACHE_MISSING);
    res.status(404).send(render(template, { noindex: true }));
    return;
  }

  let post;
  try {
    post = await fetchPost(slug);
  } catch (error) {
    // WordPress didn't answer: send the plain app page, not cached, so the
    // app can try loading the post itself and the next visit tries again.
    console.error(`page: WordPress unavailable for ${slug}`, error.message);
    res.setHeader('Cache-Control', CACHE_ERROR);
    res.status(200).send(template);
    return;
  }

  if (!post) {
    res.setHeader('Cache-Control', CACHE_MISSING);
    res.status(404).send(render(template, { noindex: true }));
    return;
  }

  const canonical = `${SITE}/${post.slug}/`;
  const { title, html: head } = headTags(post, canonical);
  // The post page's own files linked; the plain app page if that file is missing.
  const articleTemplate = await loadTemplate(origin, 'article-shell.html').catch(() => template);
  res.setHeader('Cache-Control', CACHE_FOUND);
  res.status(200).send(render(articleTemplate, { title, head, body: bodyMarkup(post) }));
}
