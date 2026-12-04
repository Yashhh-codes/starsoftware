// Sets a page's title, description, canonical link and share tags (Open
// Graph and Twitter) in <head>.
//
// The site's public pages have theirs in src/data/pageMeta.js. The build
// writes them into each page's HTML file (scripts/prerender.mjs), and
// <RouteMeta> in App.jsx applies them when the visitor moves between pages.
// Pages without an entry (articles, hidden and preview pages) call
// usePageMeta with their own title and description.

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor, SITE_URL, DEFAULT_IMAGE } from '../data/pageMeta.js';

function setTag(selector, create, value) {
  let el = document.head.querySelector(selector);
  if (!value) {
    el?.remove();
    return;
  }
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', value);
}

const meta = (attr, key) => () => {
  const el = document.createElement('meta');
  el.setAttribute(attr, key);
  return el;
};

export function applyMeta({ title, description, ogTitle, ogDescription, image, path }) {
  if (title) document.title = title;
  const url = path ? `${SITE_URL}${path}` : null;
  const img = image ? new URL(image, SITE_URL).href : null;
  setTag('meta[name="description"]', meta('name', 'description'), description);
  setTag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), url);
  setTag('meta[property="og:title"]', meta('property', 'og:title'), ogTitle || title);
  setTag('meta[property="og:description"]', meta('property', 'og:description'), ogDescription || description);
  setTag('meta[property="og:url"]', meta('property', 'og:url'), url);
  setTag('meta[property="og:image"]', meta('property', 'og:image'), img);
  setTag('meta[name="twitter:card"]', meta('name', 'twitter:card'), img ? 'summary_large_image' : null);
}

// Placed once in App.jsx: applies the entry for each public page as the
// visitor moves around the site.
export function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const entry = metaFor(pathname);
    if (entry) applyMeta({ ...entry, path: pathname });
  }, [pathname]);
  return null;
}

// For pages that aren't in src/data/pageMeta.js: applies the title and
// description given. A page that has an entry keeps the entry's.
export function usePageMeta(title, description, image) {
  const { pathname } = useLocation();
  useEffect(() => {
    if (metaFor(pathname) || !title) return;
    applyMeta({ title, description, image: image || DEFAULT_IMAGE, path: pathname });
  }, [pathname, title, description, image]);
}
