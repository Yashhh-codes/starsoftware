import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import starSoftwareLogo from '../assets/star-software-logo.png';
import { RESOURCE_LINKS } from '../data/resourceNav';
import { DEMO_PATH } from '../data/demo';
import './Navbar.css';

// The same page, with or without the trailing slash the live site adds.
const samePage = (a, b) => Boolean(a && b) && a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

// Lets the pointer cross the gap between trigger and panel without closing it.
const HOVER_CLOSE_DELAY_MS = 140;
// Gap between the main panel and a sub-panel; mirrors the CSS 0.5rem.
const SUBMENU_GAP_PX = 8;

// A resource link: the router for pages in this site, a plain link for full
// URLs (case studies and success stories on starsoftware.co).
function ResourceLink({ to, children, ...props }) {
  if (/^https?:\/\//.test(to)) {
    return (
      <a href={to} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  );
}

// Products: the product pages. Solutions: the industry and By-Team pages,
// in two groups (Robin, Nov 19). A group is { heading, links }.
const PRODUCT_LINKS = [
  { label: 'MTR Automation', to: '/mtr-automation-material-test-certificate-automation/' },
  { label: 'COA Automation', to: '/coa-automation/' },
  { label: 'RFQ to Quote', to: '/rfq-to-quote/' },
  { label: 'AP Automation', to: '/ap-automation/' },
  { label: 'AR Automation', to: '/ar-automation/' },
  { label: 'Cash Application', to: '/cash-application/' },
  { label: 'Procurement Automation', to: '/procurement-automation/' },
  { label: 'Supplier Onboarding Automation', to: '/supplier-onboarding-automation/' },
  { label: 'Sales Order Automation', to: '/sales-order-automation/' },
];
const SOLUTION_GROUPS = [
  {
    heading: 'Solutions by industry',
    links: [
      { label: 'Metal Fabrication', to: '/industries/metal-fabrication/' },
      { label: 'Metal Service Centers', to: '/industries/metal-service-centers/' },
      { label: 'Steel & Metal Manufacturing', to: '/industries/steel-metal-manufacturing/' },
      { label: 'Pharmaceutical Manufacturing', to: '/industries/pharmaceutical-manufacturing/' },
      { label: 'Construction', to: '/industries/construction/' },
      { label: 'Wholesale Distribution', to: '/industries/wholesale-distribution/' },
    ],
  },
  {
    heading: 'Solutions by team',
    links: [
      { label: 'CFO & Finance', to: '/cfo-finance-automation/' },
      { label: 'Operations & Manufacturing', to: '/operations-manufacturing-automation/' },
      { label: 'Quality & Compliance', to: '/quality-compliance-automation/' },
      { label: 'Sales & Estimating', to: '/sales-estimating-automation/' },
      { label: 'Procurement & Supplier Management', to: '/procurement-supplier-management/' },
    ],
  },
];
const COMPANY_LINKS = [
  { label: 'About us', to: '/about-us/' },
  { label: 'Career', to: '/career/' },
];

// A top-level menu (Products, Solutions, Company): opens on hover, focus or
// Arrow Down; clicking the label itself goes to `href`. Uses the Resources
// menu's styles. `groups` shows headed columns side by side instead of one list.
function NavMenu({ label, href, id, links, groups, pathname }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const timer = useRef(null);
  const show = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 120);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => setOpen(false), [pathname]);
  const all = groups ? groups.flatMap((g) => g.links) : links;
  const active = all.some((l) => l.to === pathname);
  return (
    <li
      ref={ref}
      className="nav-item nav-item--dropdown"
      onMouseEnter={show}
      onMouseLeave={hideSoon}
      onBlur={(e) => { if (!ref.current?.contains(e.relatedTarget)) setOpen(false); }}
    >
      <a
        href={href}
        className={`nav-link nav-dropdown-trigger${active ? ' nav-link--active' : ''}`}
        aria-expanded={open}
        aria-controls={`nav-${id}-panel`}
        onFocus={show}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            show();
            requestAnimationFrame(() => ref.current?.querySelector('.nav-dropdown-link')?.focus());
          }
          if (e.key === 'Escape') setOpen(false);
        }}
      >
        {label}
        <svg className="nav-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      <div
        id={`nav-${id}-panel`}
        className={`nav-dropdown${groups ? ' nav-dropdown--groups' : ''}${open ? ' nav-dropdown--open' : ''}`}
        hidden={!open}
      >
        {groups ? (
          <div className="nav-dropdown-list nav-dropdown-groups">
            {groups.map((g) => (
              <div key={g.heading} className="nav-dropdown-group">
                <p className="nav-dropdown-heading">{g.heading}</p>
                <ul>
                  {g.links.map((item) => <MenuLink key={item.to} item={item} pathname={pathname} />)}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <ul className="nav-dropdown-list">
            {links.map((item) => <MenuLink key={item.to} item={item} pathname={pathname} />)}
          </ul>
        )}
      </div>
    </li>
  );
}

function MenuLink({ item, pathname }) {
  return (
    <li className="nav-dropdown-item">
      <Link to={item.to} className="nav-dropdown-link" aria-current={samePage(pathname, item.to) ? 'page' : undefined}>
        {item.label}
      </Link>
    </li>
  );
}

export default function Navbar({ variant = 'transparent' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [flipSubmenus, setFlipSubmenus] = useState(false);
  const resourcesRef = useRef(null);
  const panelRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimerRef = useRef(null);
  const location = useLocation();

  // While the mobile menu is open the page behind it stays put (the menu
  // scrolls on its own), and Escape closes it.
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const root = document.documentElement;
    root.classList.add('nav-menu-open');
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      root.classList.remove('nav-menu-open');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  // Any navigation (including #section links on the same page) closes it.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.key]);

  const cancelClose = () => clearTimeout(closeTimerRef.current);
  const openResources = () => {
    cancelClose();
    setResourcesOpen(true);
  };
  const closeResourcesSoon = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => setResourcesOpen(false), HOVER_CLOSE_DELAY_MS);
  };

  useEffect(() => {
    setResourcesOpen(false);
    setMobileMenuOpen(false);
  }, [location.key]);

  useEffect(() => {
    if (!resourcesOpen) return undefined;
    const onPointerDown = (event) => {
      if (!resourcesRef.current?.contains(event.target)) setResourcesOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setResourcesOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [resourcesOpen]);

  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  // Sub-panels open to the right, but where the trigger sits shifts with the
  // viewport, so on narrower desktops there isn't room. Measure on open and on
  // resize, and open them to the left instead. Hidden sub-panels use
  // visibility rather than display, so their widths are measurable.
  useLayoutEffect(() => {
    if (!resourcesOpen) return undefined;
    const measure = () => {
      const panel = panelRef.current;
      const list = panel?.querySelector('.nav-dropdown-list');
      if (!list) return;
      const widest = Math.max(
        0,
        ...[...panel.querySelectorAll('.nav-submenu-list')].map((sub) => sub.offsetWidth)
      );
      const roomOnRight = window.innerWidth - list.getBoundingClientRect().right;
      setFlipSubmenus(roomOnRight < widest + SUBMENU_GAP_PX);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [resourcesOpen]);

  // The trigger is a link, so Enter follows it; Arrow Down opens the menu and
  // moves focus to its first item instead.
  const openResourcesFromKeyboard = (event) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    openResources();
    requestAnimationFrame(() => panelRef.current?.querySelector('.nav-dropdown-link')?.focus());
  };

  // Close when keyboard focus leaves the trigger-and-panel group entirely.
  const handleResourcesBlur = (event) => {
    if (!resourcesRef.current?.contains(event.relatedTarget)) setResourcesOpen(false);
  };

  // `href` links are homepage sections; `to` links are pages of this site,
  // through the router, marked while you're on them.
  // Items with `links` are menus (NavMenu).
  const navLinks = [
    { label: 'Solutions', href: '/#industries', id: 'solutions', groups: SOLUTION_GROUPS },
    { label: 'Products', href: '/#solutions', id: 'products', links: PRODUCT_LINKS },
    { label: 'Company', href: '/about-us/', id: 'company', links: COMPANY_LINKS },
  ];

  const resourcesActive = location.pathname.startsWith('/resources');
  const rootClassName = `navbar-root${variant === 'solid' ? ' navbar-root--solid' : ''}`;

  return (
    <header className={rootClassName}>
      <div className="navbar-container">
        {/* Left: Star Software Logo */}
        <div className="navbar-brand">
          <Link to="/" className="brand-link" aria-label="Star Software Home">
            <img
              src={starSoftwareLogo}
              alt="Star Software"
              className="brand-logo-img"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="navbar-nav" aria-label="Primary Navigation">
          <ul className="nav-list">
            {navLinks.map((item) => {
              if (item.links || item.groups) return <NavMenu key={item.label} {...item} pathname={location.pathname} />;
              const current = Boolean(item.to) && samePage(location.pathname, item.to);
              return (
                <li key={item.label} className="nav-item">
                  {item.to ? (
                    <Link
                      to={item.to}
                      className={`nav-link${current ? ' nav-link--active' : ''}`}
                      aria-current={current ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a href={item.href} className="nav-link">
                      {item.label}
                    </a>
                  )}
                </li>
              );
            })}
            <li
              ref={resourcesRef}
              className="nav-item nav-item--dropdown"
              onMouseEnter={openResources}
              onMouseLeave={closeResourcesSoon}
              onBlur={handleResourcesBlur}
            >
              {/* Clicking goes to the resources landing page; hovering (or
                  Arrow Down from the keyboard) opens the menu. */}
              <Link
                ref={triggerRef}
                to="/resources/"
                className={`nav-link nav-dropdown-trigger${resourcesActive ? ' nav-link--active' : ''}`}
                aria-expanded={resourcesOpen}
                aria-controls="nav-resources-panel"
                onKeyDown={openResourcesFromKeyboard}
              >
                Resources
                <svg
                  className="nav-dropdown-chevron"
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 4.5L6 7.5L9 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <div
                ref={panelRef}
                id="nav-resources-panel"
                className={`nav-dropdown${resourcesOpen ? ' nav-dropdown--open' : ''}${flipSubmenus ? ' nav-dropdown--flip' : ''}`}
                hidden={!resourcesOpen}
              >
                <ul className="nav-dropdown-list">
                  {RESOURCE_LINKS.map((item) => (
                    <li
                      key={item.label}
                      className={`nav-dropdown-item${item.children ? ' nav-dropdown-item--has-children' : ''}`}
                    >
                      <ResourceLink to={item.to} className="nav-dropdown-link">
                        {item.label}
                        {item.children && (
                          <svg
                            className="nav-dropdown-caret"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M4.5 3L7.5 6L4.5 9"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </ResourceLink>
                      {item.children && (
                        <div className="nav-submenu">
                          <ul className="nav-submenu-list" aria-label={item.label}>
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <ResourceLink to={child.to} className="nav-dropdown-link">
                                  {child.label}
                                </ResourceLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </nav>

        {/* Right: Actions */}
        <div className="navbar-actions">
          <a href="/contact/" className="action-talk">
            Talk to us
          </a>
          <a href={DEMO_PATH} className="action-cta-demo">
            Get a Demo
          </a>

          {/* Mobile hamburger toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`} />
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`} />
            <span className={`hamburger-bar ${mobileMenuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-nav-menu">
          <ul className="mobile-nav-list">
            {navLinks.map((item) => (item.links || item.groups ? (
              <li key={item.label} className="mobile-nav-group">
                <a href={item.href} className="mobile-nav-group-label" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </a>
                {(item.groups || [{ links: item.links }]).map((g, gi) => (
                  <ul key={g.heading || gi} className="mobile-nav-sublist">
                    {g.heading && <li className="mobile-nav-subheading">{g.heading}</li>}
                    {g.links.map((link) => (
                      <li key={link.label}>
                        <Link to={link.to} className="mobile-nav-sublink" onClick={() => setMobileMenuOpen(false)}>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ))}
              </li>
            ) : (
              <li key={item.label}>
                {item.to ? (
                  <Link
                    to={item.to}
                    className="mobile-nav-link"
                    aria-current={samePage(location.pathname, item.to) ? 'page' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    className="mobile-nav-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            )))}
            <li className="mobile-nav-group">
              <Link
                to="/resources/"
                className="mobile-nav-group-label"
                onClick={() => setMobileMenuOpen(false)}
              >
                Resources
              </Link>
              <ul className="mobile-nav-sublist">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.label}>
                    <ResourceLink
                      to={item.to}
                      className="mobile-nav-sublink"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </ResourceLink>
                    {item.children && (
                      <ul className="mobile-nav-sublist mobile-nav-sublist--nested">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <ResourceLink
                              to={child.to}
                              className="mobile-nav-sublink mobile-nav-sublink--nested"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.label}
                            </ResourceLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </li>
            <li className="mobile-nav-divider" />
            <li>
              <a
                href="/contact/"
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Talk to us
              </a>
            </li>
            <li>
              <a
                href={DEMO_PATH}
                className="mobile-nav-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a Demo
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
