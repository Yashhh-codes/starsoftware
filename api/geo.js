// The visitor's country, for the cookie banner (src/utils/region.js).
//
// Vercel adds the country it sees for each request (x-vercel-ip-country,
// two letters, e.g. "US" or "DE"). The page asks this function once per
// visit: visitors in the countries that require consent first (the EU, the
// rest of the EEA, the UK and Switzerland) see the cookie banner; everyone
// else gets the site's tags as before, with "Cookie settings" in the footer
// to switch them off. Nothing is stored or logged here.

export const config = { runtime: 'edge' };

export default function handler(request) {
  const country = (request.headers.get('x-vercel-ip-country') || '').toUpperCase().slice(0, 2);
  return new Response(JSON.stringify({ country }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      // Per visitor: never cached by the CDN or shared between visitors.
      'cache-control': 'private, no-store',
    },
  });
}
