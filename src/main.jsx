import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { captureLeadSource, loadAnalytics } from './site/core';
import './index.css';

// Both only act on starsoftware.co: analytics tags load there, and the visit's
// campaign details are kept for the lead forms.
loadAnalytics();
captureLeadSource();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
