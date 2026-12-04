// Writes dist/sitemap.xml and dist/robots.txt after the build (npm run build).
// Lists the site's public pages (src/data/publicPages.js) and every published
// blog post, read from the WordPress REST API at build time. If WordPress
// can't be reached, a local build goes on with the pages only, but a Vercel
// build stops: publishing a sitemap without the posts would tell search
// engines they're gone, and Vercel keeps serving the last good deployment.
// SITE_URL is the address the site is published at (default: the domain it
// will launch on); WP_API_URL is the WordPress REST API.
import { writeFileSync } from 'node:fs';
import { PUBLIC_PAGES } from '../src/data/publicPages.js';

const SITE = (process.env.SITE_URL || 'https://starsoftware.co').replace(/\/$/, '');
const WP = (process.env.WP_API_URL || process.env.VITE_WP_API_URL || 'https://cms.starsoftware.co/wp-json/wp/v2').replace(/\/$/, '');

// [slug, last modified date] for every published post.
async function fetchPosts() {
  const posts = [];
  for (let page = 1; page <= 20; page += 1) {
    const res = await fetch(`${WP}/posts?per_page=100&page=${page}&_fields=slug,modified_gmt`, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`WordPress API ${res.status}`);
    posts.push(...(await res.json()).map((p) => [p.slug, p.modified_gmt.slice(0, 10)]));
    if (page >= Number(res.headers.get('X-WP-TotalPages') || 1)) break;
  }
  return posts;
}

let posts = [];
try {
  posts = await fetchPosts();
} catch (error) {
  if (process.env.VERCEL) {
    console.error(`sitemap.xml: WordPress could not be reached (${error.message}); stopping the deploy so the live sitemap keeps its posts.`);
    process.exit(1);
  }
  console.warn(`sitemap.xml: blog posts left out (${error.message})`);
}

const today = new Date().toISOString().slice(0, 10);
const entries = [...PUBLIC_PAGES.map((p) => [p, today]), ...posts.map(([slug, modified]) => [`/${slug}/`, modified])];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(([p, date]) => `  <url><loc>${SITE}${p}</loc><lastmod>${date}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync('dist/sitemap.xml', xml);

const robots = `User-agent: *
Allow: /
Disallow: /preview/
Disallow: /old/
Disallow: /app-shell.html
Disallow: /ap-automation/redesign
Disallow: /ar-automation/redesign
Disallow: /procurement-automation/redesign
Disallow: /supplier-onboarding-automation/redesign
Disallow: /rfq-to-quote/redesign
Disallow: /mtr-campaign
Disallow: /book-a-demo/thank-you
Disallow: /*-old/
Disallow: /*-v2/

Sitemap: ${SITE}/sitemap.xml
`;
writeFileSync('dist/robots.txt', robots);
console.log(`sitemap.xml: ${PUBLIC_PAGES.length} pages and ${posts.length} posts at ${SITE}; robots.txt written`);
