// Addresses of blog posts and customer stories. They keep the old
// starsoftware.co (WordPress) addresses, so links already indexed by Google
// and shared elsewhere keep working after the move:
// - blog posts sit at the site root: /<post-slug>/
// - customer stories sit under /our-story/ or /our-casestudies/, as on the
//   old site.
// Every page address ends in "/", as WordPress's do (vercel.json sets
// trailingSlash so the server agrees).

// The two stories the old site filed as case studies; the rest were stories.
const CASE_STUDIES = new Set(['upm-case-study', 'basic-metals-case-study']);

export const articlePath = (slug) => `/${slug}/`;

export const storySection = (slug) => (CASE_STUDIES.has(slug) ? 'our-casestudies' : 'our-story');

export const storyPath = (slug) => `/${storySection(slug)}/${slug}/`;
