// Renders a page to HTML at build time (scripts/prerender.mjs), so each public
// page's file carries its full text for crawlers and AI tools that don't run
// JavaScript. Built with `vite build --ssr` into dist-ssr/ (not deployed).
// In the browser, src/main.jsx renders the app as usual.
import React from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App, { renderedPages } from './App';

// onError receives each error React meets while rendering (the prerender
// script stops the build on any, so a page never ships half-rendered).
// Returns the HTML and the page files it rendered (as listed in App.jsx,
// e.g. './pages/Home.jsx'), so the prerender can link their code and styles.
export async function render(url, { onError } = {}) {
  renderedPages.clear();
  const { prelude } = await prerenderToNodeStream(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>,
    { onError }
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return { html, pages: [...renderedPages] };
}
