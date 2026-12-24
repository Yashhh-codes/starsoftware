// Runs after the two builds in `npm run build`: the browser build (dist/) and
// the server-render bundle (dist-ssr/, from src/entry-server.jsx). Gives every
// public page its own HTML file with:
// - its title, description, canonical link and share tags in <head> (from
//   src/data/pageMeta.js), for link previews (LinkedIn, WhatsApp, Slack,
//   email);
// - its full text, rendered by the React app itself, for search engines and
//   AI tools that read pages without running JavaScript.
// Visitors see the same as before: the rendered text stays hidden while the
// app loads and draws the page over it (it shows after a few seconds only if
// the app can't load).
//
// Writes:
// - dist/<path>/index.html for each page in PUBLIC_PAGES (dist/index.html
//   for the homepage). Vercel serves these files before any rewrite.
// - dist/app-shell.html, the untouched app page, for every other address:
//   blog posts (api/page.js adds their own tags and text), hidden and preview
//   pages.
// The build stops if a page has no entry in pageMeta.js or fails to render.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';
import { PUBLIC_PAGES } from '../src/data/publicPages.js';
import { metaFor, SITE_URL, DEFAULT_IMAGE, ORGANIZATION } from '../src/data/pageMeta.js';
import { STORIES } from '../src/data/customerStories.js';
import { storyPath } from '../src/data/sitePaths.js';
import { REDIRECTS } from '../src/data/redirectMap.js';
import { redirectsFromVercel } from './redirect-map.mjs';

// src/data/redirectMap.js (vercel.json's redirects, for the blog link fix in
// src/utils/finalLink.js) must match vercel.json.
if (JSON.stringify(redirectsFromVercel()) !== JSON.stringify(REDIRECTS)) {
  throw new Error('prerender: src/data/redirectMap.js is out of date with vercel.json. Run: node scripts/redirect-map.mjs');
}

// The article and FAQ code splits HTML with the browser's DOMParser; the
// build has no browser, so jsdom provides the same parser.
const { window } = new JSDOM('');
globalThis.DOMParser = window.DOMParser;
globalThis.Node = window.Node;
globalThis.NodeFilter = window.NodeFilter;

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const DIST = 'dist';
const shell = readFileSync(join(DIST, 'index.html'), 'utf8');
writeFileSync(join(DIST, 'app-shell.html'), shell);

// Every page is loaded on demand (src/App.jsx). So that the browser doesn't
// wait for the main script before asking for the page's own code and styles,
// each page's HTML links them directly, found in Vite's build manifest.
const MANIFEST_FILE = join(DIST, '.vite', 'manifest.json');
const manifest = JSON.parse(readFileSync(MANIFEST_FILE, 'utf8'));
const mainEntry = Object.values(manifest).find((chunk) => chunk.isEntry);

// The chunk's own file, the files it imports and all their styles, minus what
// the main script already brings.
function pageFiles(sourceKey) {
  const scripts = new Set();
  const styles = new Set();
  const seen = new Set();
  const walk = (key) => {
    if (seen.has(key) || !manifest[key]) return;
    seen.add(key);
    const chunk = manifest[key];
    scripts.add(chunk.file);
    for (const css of chunk.css || []) styles.add(css);
    for (const imported of chunk.imports || []) walk(imported);
  };
  walk(sourceKey);
  const inMain = new Set();
  const walkMain = (key) => {
    if (inMain.has(key) || !manifest[key]) return;
    inMain.add(key);
    for (const imported of manifest[key].imports || []) walkMain(imported);
  };
  walkMain(Object.keys(manifest).find((key) => manifest[key] === mainEntry));
  for (const key of inMain) {
    scripts.delete(manifest[key].file);
    for (const css of manifest[key].css || []) styles.delete(css);
  }
  return { scripts: [...scripts], styles: [...styles] };
}

function pageLinks(pages) {
  const tags = [];
  for (const file of pages) {
    const key = `src/${file.replace(/^\.\//, '')}`;
    if (!manifest[key]) throw new Error(`prerender: ${key} is not in the build manifest`);
    const { scripts, styles } = pageFiles(key);
    for (const href of styles) tags.push(`<link rel="stylesheet" crossorigin href="/${href}">`);
    for (const href of scripts) tags.push(`<link rel="modulepreload" crossorigin href="/${href}">`);
  }
  return tags;
}

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// Hidden while the app loads (it replaces the contents of #root when it
// draws the page); shown after 4 seconds if the app hasn't loaded by then.
const PRERENDER_STYLE =
  '<style>.prerendered{animation:prerendered-show 0s 4s both}@keyframes prerendered-show{from{visibility:hidden}to{visibility:visible}}</style>';

const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// Customer stories, by their page address. Their dates: the revamped case
// study copy went live on Oct 26, 2026 (commit 8cd24b2) and was last edited
// on Dec 3, 2026 (commit b329fee). Change STORY_MODIFIED when a story's text
// changes.
const STORY_AT = new Map(STORIES.map((s) => [storyPath(s.slug), s]));
const STORY_PUBLISHED = '2026-10-26';
const STORY_MODIFIED = '2026-12-03';
const PUBLISHER = { '@type': 'Organization', '@id': ORGANIZATION['@id'], name: ORGANIZATION.name, url: ORGANIZATION.url, logo: { '@type': 'ImageObject', url: ORGANIZATION.logo } };

function storyArticle(story, url, img) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: story.title.length > 110 ? `${story.title.slice(0, 107).replace(/\s+\S*$/, '')}…` : story.title,
    name: story.title,
    description: story.summary,
    image: [story.image ? new URL(story.image, SITE_URL).href : img],
    datePublished: STORY_PUBLISHED,
    dateModified: STORY_MODIFIED,
    author: PUBLISHER,
    publisher: PUBLISHER,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: { '@type': 'Organization', name: story.company },
  };
}

function headTags(path, { title, description, ogTitle, ogDescription, image }, pages) {
  const url = `${SITE_URL}${path}`;
  const img = new URL(image || DEFAULT_IMAGE, SITE_URL).href;
  const tags = [
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Star Software" />`,
    `<meta property="og:title" content="${escapeHtml(ogTitle || title)}" />`,
    `<meta property="og:description" content="${escapeHtml(ogDescription || description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(img)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  // Our own share images (public/og/) are all 1200x630.
  if (img.startsWith(`${SITE_URL}/og/`)) {
    tags.push('<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />');
  }
  // Who the company is, for search engines: on the homepage only.
  if (path === '/') tags.push(jsonLd(ORGANIZATION));
  // A customer story is an article: its headline, summary, picture and dates.
  const story = STORY_AT.get(path);
  if (story) tags.push(jsonLd(storyArticle(story, url, img)));
  tags.push(PRERENDER_STYLE, ...pageLinks(pages));
  return tags;
}

async function renderPage(path) {
  const errors = [];
  const result = await render(path, { onError: (error) => errors.push(error) });
  if (errors.length) {
    throw new Error(`prerender: ${path} failed to render: ${errors[0]?.stack || errors[0]}`);
  }
  if (!result.pages.length) throw new Error(`prerender: ${path} rendered no page file`);
  return result;
}

// React prints render warnings while rendering; the build log only needs
// the summary and any failure.
const consoleError = console.error;
console.error = () => {};
let written = 0;
try {
  for (const path of PUBLIC_PAGES) {
    const entry = metaFor(path);
    if (!entry) throw new Error(`prerender: no title and description for ${path} in src/data/pageMeta.js`);
    const { html: body, pages } = await renderPage(path);
    const html = shell
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(entry.title)}</title>`)
      .replace('</head>', `  ${headTags(path, entry, pages).join('\n    ')}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root"><div class="prerendered">${body}</div></div>`);
    const file = join(DIST, path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    written += 1;
  }
} finally {
  console.error = consoleError;
}
// Blog posts (api/page.js) start from article-shell.html: the app page with
// the article page's own code and styles linked.
writeFileSync(
  join(DIST, 'article-shell.html'),
  shell.replace('</head>', `  ${pageLinks(['./pages/ArticleDetail.jsx']).join('\n    ')}\n  </head>`)
);
// The manifest is a build aid, not part of the site.
rmSync(join(DIST, '.vite'), { recursive: true, force: true });
console.log(`prerender: ${written} pages with their own tags, full text and page files; app-shell.html written`);
