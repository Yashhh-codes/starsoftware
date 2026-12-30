// Run once right after each deployment:  node scripts/warm-cache.mjs
//
// A new deployment starts with an empty CDN cache, so the first request for
// each blog post waits while api/page.js fetches it from WordPress (a few
// seconds). If a crawler such as Google or Ahrefs is that first request, it
// records a slow page. This script requests every address in the live
// sitemap once, so the cache is full before crawlers arrive. It only reads
// pages; it changes nothing.
//
// SITE_URL picks the site (default https://starsoftware.co).

const SITE = (process.env.SITE_URL || 'https://starsoftware.co').replace(/\/$/, '');
const CONCURRENCY = 4;

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urls.length) throw new Error(`No addresses found in ${SITE}/sitemap.xml`);

let next = 0;
let slow = 0;
const failed = [];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (next < urls.length) {
      const url = urls[next++];
      const started = Date.now();
      try {
        const res = await fetch(url, { headers: { 'User-Agent': 'Star cache warm-up' }, signal: AbortSignal.timeout(30000) });
        await res.arrayBuffer();
        if (!res.ok) failed.push(`${res.status} ${url}`);
        if (Date.now() - started > 2000) slow += 1;
      } catch (error) {
        failed.push(`${error.message} ${url}`);
      }
    }
  })
);

console.log(`Warmed ${urls.length} pages (${slow} took over 2s on this first visit).`);
if (failed.length) {
  console.log(`Not OK (${failed.length}):\n  ${failed.join('\n  ')}`);
  process.exitCode = 1;
}
