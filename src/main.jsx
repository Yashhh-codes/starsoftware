// Older-browser fixes first, before anything else runs.
import './utils/compat';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import AppSafetyNet from './components/AppSafetyNet';
import './index.css';
import { startTracking } from './utils/tracking';
import { rememberSource } from './utils/leads';

// After a new deploy, a page that was already open (or an old copy of one)
// can ask for code files the new deploy no longer has, and the page would
// stop. Load the page again once to pick up the new version; if that happened
// in the last 20 seconds already, don't loop (AppSafetyNet shows the page).
window.addEventListener('vite:preloadError', (event) => {
  let last = 0;
  try {
    last = Number(sessionStorage.getItem('star-reloaded-at')) || 0;
    if (Date.now() - last > 20000) sessionStorage.setItem('star-reloaded-at', String(Date.now()));
  } catch {
    // No storage: reload anyway, once per page view.
  }
  if (Date.now() - last > 20000) {
    event.preventDefault();
    window.location.reload();
  }
});

// Analytics and the visitor's source must never stop the page from opening.
try {
  startTracking();
} catch (error) {
  console.error('Tracking could not start', error);
}
try {
  rememberSource();
} catch (error) {
  console.error('Could not remember the visit source', error);
}

const root = document.getElementById('root');
// The ready-made page the build put in #root, kept in case the app fails
// (AppSafetyNet shows it instead of a blank screen).
const fallbackHtml = root.innerHTML;

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <AppSafetyNet fallbackHtml={fallbackHtml}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppSafetyNet>
  </React.StrictMode>
);
