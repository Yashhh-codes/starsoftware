// Writes src/data/redirectMap.js: vercel.json's fixed-address redirects
// (sources without :params or patterns) as a plain map, so code outside
// Vercel's router can follow them: src/utils/finalLink.js points links in
// blog posts straight at their final page. The build (scripts/prerender.mjs)
// stops if the map no longer matches vercel.json; run this script after
// changing a redirect there:  node scripts/redirect-map.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function redirectsFromVercel(file = 'vercel.json') {
  const { redirects = [] } = JSON.parse(readFileSync(file, 'utf8'));
  const map = {};
  for (const { source, destination } of redirects) {
    if (/[:(*]/.test(source) || /[:(*]/.test(destination)) continue;
    const key = source.endsWith('/') ? source : `${source}/`;
    map[key.toLowerCase()] = destination;
  }
  return map;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const map = redirectsFromVercel();
  const body = Object.entries(map).map(([from, to]) => `  ${JSON.stringify(from)}: ${JSON.stringify(to)},`).join('\n');
  writeFileSync(
    'src/data/redirectMap.js',
    `// Generated from vercel.json by scripts/redirect-map.mjs. Don't edit by hand:\n// change the redirect in vercel.json and run the script.\nexport const REDIRECTS = {\n${body}\n};\n`
  );
  console.log(`redirectMap.js: ${Object.keys(map).length} redirects`);
}
