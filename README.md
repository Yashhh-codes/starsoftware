# Star Software website

The Star Software marketing site, live at **https://starsoftware.co** since
December 2026. WordPress stays the CMS for blog posts and form entries at
**https://cms.starsoftware.co** (hidden from search engines).

Built with React 19, Vite 6 and React Router 7. Styles are plain CSS files
beside the components. Hosted on Vercel.

## Getting started

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

The site runs at http://localhost:3000.

| Command           | What it does                                                        |
| ----------------- | ------------------------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                                          |
| `npm run build`   | Production build into `dist/`, then the prerender and the sitemap  |
| `npm run preview` | Serve the built `dist/` locally                                     |

`npm run build` runs four steps: the browser build, a server-render build
(`src/entry-server.jsx` into `dist-ssr/`), `scripts/prerender.mjs` (gives
every public page its own HTML file with its title, tags and full text, and
links that page's own code and styles), and `scripts/sitemap.mjs`.

### Environment

Copy `.env.example` to `.env.local` for local work. Every setting is
optional for running the site:

- `VITE_WP_API_URL`: the WordPress REST API (default
  `https://cms.starsoftware.co/wp-json/wp/v2`).
- `MTR_AUTH_URL`, `MTR_EXTRACT_URL`, `MTR_CLIENT`, `MTR_CLIENT_ID`,
  `MTR_CLIENT_SECRET`: the live MTR extraction on the MTR page. Server-side
  only; never commit their values or prefix them with `VITE_`. Without them
  the page says live reading isn't available.

On Vercel the same names are set in the project's environment variables.

## How the site works

- **Page addresses** match the old WordPress site (with a trailing slash), so
  existing links and search rankings carry over. Old addresses that moved are
  redirected in `vercel.json`.
- **Pages** are listed in `src/App.jsx`; each loads on demand with only its
  own code and styles.
- **Blog posts** live at `/<post-slug>/`. `api/page.js` (a Vercel function)
  fetches the post from WordPress and returns it as ready-made HTML for search
  engines; the React app then draws the designed article page. A post
  published in WordPress appears within about an hour.
- **Page titles and descriptions** are in `src/data/pageMeta.js` (pages that
  kept their old address keep their old Yoast tags, `src/data/oldSiteSeo.js`).
- **Forms** send to the Star team's Contact Form 7 forms in WordPress
  (`src/utils/leads.js`, `src/data/leadForms.js`), and demo and contact
  requests to HubSpot as well. Off the live domain they run in test mode and
  send nothing.
- **Tracking tags** load only on starsoftware.co (`src/data/tracking.js`).
- **MTR extraction**: `api/mtr-extract.js` and `server/mtrExtract.js`.
- **Fonts** (Hanken Grotesk, JetBrains Mono) are served from `public/fonts/`.

## Project layout

```
api/            Vercel functions: blog post pages, MTR extraction
server/         MTR extraction logic
scripts/        Prerender and sitemap, run by `npm run build`
src/
  App.jsx       Routes
  pages/        One file per page
  components/   Navbar, Footer, page sections
  data/         Page copy, page tags, forms, tracking, navigation
  utils/        Leads, tracking, page tags, post HTML cleaning
public/         Images, videos, PDFs, fonts, served as they are
campaign/       Source of the campaign landing pages
```

## Deploying

The site is deployed to Vercel from the command line (`vercel deploy --prod`
in this folder). Pushing to this repository does not deploy anything.
