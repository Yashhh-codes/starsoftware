import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_URL } from '../data/pageMeta';
import './Breadcrumb.css';

// Full address of a site path, ending in "/" like every page address.
const fullUrl = (path) => SITE_URL + (path.endsWith('/') ? path : `${path}/`);

// "Home › Solutions › CFO & Finance": one breadcrumb on every page below the
// navbar (client, Nov 20). `trail` lists the steps after Home as
// [label, to] pairs; a step without `to` is plain text (a menu group such as
// Solutions or Products has no page of its own). The last step is the
// current page.
//
// Structured data for search engines comes with it. Google needs a full
// address for every step but the last, so it lists only the steps that are
// pages: Home, any linked step, and the current page with its own address.
// Menu groups without a page are shown to visitors but left out there.
export default function Breadcrumb({ trail, className = '' }) {
  const { pathname } = useLocation();
  const steps = [['Home', '/'], ...trail];
  const pageSteps = steps.filter(([, to], i) => to || i === steps.length - 1);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: pageSteps.map(([label, to], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      item: fullUrl(i === pageSteps.length - 1 ? pathname : to),
    })),
  };
  return (
    <nav className={`crumbs ${className}`} aria-label="Breadcrumb">
      <ol>
        {steps.map(([label, to], i) => {
          const last = i === steps.length - 1;
          return (
            <li key={label}>
              {last ? (
                <span aria-current="page">{label}</span>
              ) : to ? (
                <Link to={to}>{label}</Link>
              ) : (
                <span>{label}</span>
              )}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </nav>
  );
}

// The label above a product page's headline, the same on every product page
// (Yash, Dec 3: the COA page's pattern): a short accent line and the page's
// name in capitals. `center` for heroes set in the middle of the page.
export function PageKicker({ children, center = false }) {
  return (
    <p className={`page-kicker${center ? ' page-kicker--center' : ''}`}>
      <i aria-hidden="true" />
      {children}
    </p>
  );
}

// The trail for each page, by the navbar's menus (Products, Solutions,
// Company), so every page names the same parents.
export const TRAILS = {
  products: (label) => [['Products'], [label]],
  industry: (label) => [['Solutions'], ['Solutions by industry'], [label]],
  team: (label) => [['Solutions'], ['Solutions by team'], [label]],
  company: (label) => [['Company'], [label]],
};
