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

// An image on this site's old WordPress address (starsoftware.co/wp-content/…,
// which redirects to cms.starsoftware.co) pointed straight at where it lives,
// so the browser and crawlers fetch it without a redirect. Any other address
// comes back as it was.
// Used only where an image is shown on the page, never for share images or
// other page metadata.
const CMS = 'https://cms.starsoftware.co';
const OLD_UPLOADS = /^(?:https?:)?\/\/(?:(?:www|cms)\.)?starsoftware\.co(\/wp-content\/\S*)$/i;

// Images far too heavy to show as they are, each with the same photo saved
// small in the media library (checked side by side).
const LIGHTER = {
  // UPM case study photo: 7.8 MB JPEG → 73 KB WebP.
  '/wp-content/uploads/2023/11/revenue-operations-concept.jpg':
    '/wp-content/uploads/2024/12/revenue-operations-concept_56_11zon-1536x1022.webp',
};

export function finalSrc(src) {
  if (typeof src !== 'string') return src;
  const match = src.trim().match(OLD_UPLOADS);
  if (!match) return src;
  return `${CMS}${LIGHTER[match[1]] || match[1]}`;
}

// The same for every candidate in a srcset ("url 300w, url 768w").
export function finalSrcset(srcset) {
  if (typeof srcset !== 'string') return srcset;
  return srcset
    .split(',')
    .map((candidate) => {
      const [url, ...descriptor] = candidate.trim().split(/\s+/);
      return [finalSrc(url), ...descriptor].join(' ');
    })
    .join(', ');
}
