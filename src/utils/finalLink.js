// A link to one of this site's own pages, pointed straight at its final
// address: the trailing slash the site uses added, and any redirect in
// vercel.json followed (src/data/redirectMap.js). Blog posts come from
// WordPress with old addresses in their text (/mtr-automation/,
// /resources?faq=mtr); without this, every such link costs a redirect.
// Used for the post HTML crawlers get (api/page.js) and the article page
// visitors see (src/utils/postHtml.js). Everything else comes back as it
// was: other sites, mail and phone links, #fragments, files (/wp-content/,
// anything with an extension) and the query and fragment of a link.
import { REDIRECTS } from '../data/redirectMap.js';

const SITE = 'https://starsoftware.co';
const OWN_ORIGIN = /^https?:\/\/(?:www\.|cms\.)?starsoftware\.co(?=[/?#]|$)/i;
const NOT_A_PAGE = /^\/(?:wp-content|wp-json|wp-admin|wp-includes|api|assets)\/|\.[a-z0-9]{2,5}$/i;

const split = (rest) => {
  const hashAt = rest.indexOf('#');
  const beforeHash = hashAt >= 0 ? rest.slice(0, hashAt) : rest;
  const queryAt = beforeHash.indexOf('?');
  return {
    path: (queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash) || '/',
    query: queryAt >= 0 ? beforeHash.slice(queryAt) : '',
    hash: hashAt >= 0 ? rest.slice(hashAt) : '',
  };
};

export function finalHref(href) {
  if (typeof href !== 'string') return href;
  const link = href.trim();
  const origin = link.match(OWN_ORIGIN);
  let rest;
  if (origin) rest = link.slice(origin[0].length) || '/';
  else if (/^\/(?!\/)/.test(link)) rest = link;
  else return href;

  let { path, query, hash } = split(rest);
  if (NOT_A_PAGE.test(path)) return href;
  path = path.replace(/\/{2,}/g, '/');
  if (!path.endsWith('/')) path += '/';

  // Follow the redirects as Vercel would: the link's own query goes along
  // (after the destination's), its own fragment wins.
  for (let hop = 0; hop < 5; hop += 1) {
    const to = REDIRECTS[path.toLowerCase()];
    if (!to) break;
    const next = split(to);
    path = next.path.endsWith('/') || NOT_A_PAGE.test(next.path) ? next.path : `${next.path}/`;
    if (next.query) query = query ? `${next.query}&${query.slice(1)}` : next.query;
    hash = hash || next.hash;
  }

  const out = `${path}${query}${hash}`;
  return origin ? `${SITE}${out}` : out;
}
