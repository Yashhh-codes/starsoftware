import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Star Software's redesigned governance section (docs/Star Software —
// Governance section3.html, supplied by Yash Parit), rebuilt as a component.
// Six controls play in turn on one sample invoice; each control's progress
// bar fills, then the next one opens. Autoplay pauses on hover, on keyboard
// focus, off screen, in a hidden tab, or with the pause button. With reduced
// motion the bars don't fill, so it never advances by itself.

const SVG = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const ICON = {
  access: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
  audit: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
  provenance: <><circle cx="6" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="M9 6h4a4 4 0 0 1 4 4v5" /></>,
  review: <><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  retention: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  monitoring: <path d="M3 12h4l3-8 4 16 3-8h4" />,
};

const Yes = () => (
  <span className="gv-yes" aria-label="Allowed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></span>
);
const No = () => (
  <span className="gv-no" aria-label="Not allowed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 12h12" /></svg></span>
);

// Counts up to `to` when it first renders.
function CountUp({ to, dec = 0, suffix = '', reduce }) {
  const [value, setValue] = useState(reduce ? to : 0);
  useEffect(() => {
    if (reduce) return undefined;
    const t0 = performance.now();
    let frame = 0;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 900);
      setValue(to * (1 - (1 - p) ** 3));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, reduce]);
  return <>{value.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}{suffix}</>;
}

function ReviewCard({ onDone }) {
  const [result, setResult] = useState(null);
  const act = (kind) => {
    setResult(kind);
    onDone(kind);
  };
  return (
    <div className={`gv-review${result ? ' is-ok' : ''}`}>
      <strong>Line 2 price needs a second look</strong>
      Read as 1,240.00, but this supplier’s contract rate is 1,210.00. This invoice won’t post until it’s approved or corrected.
      <div className="gv-conf"><span /></div>
      <div className="gv-conf-l"><span>Read confidence</span><span>62%</span></div>
      <div className="gv-actions">
        <button type="button" className="gv-btn" onClick={() => act('approve')}>Approve 1,240.00</button>
        <button type="button" className="gv-btn is-ghost" onClick={() => act('correct')}>Correct value</button>
      </div>
      <div className="gv-done">
        {result === 'approve' ? 'Approved by you. The invoice is released to post.' : 'Sent back for correction. The invoice stays on hold.'}
      </div>
    </div>
  );
}

const CONTROLS = [
  {
    id: 'access', title: 'Role-based access',
    desc: 'Decide who can view, edit and approve each document type.',
    chip: 'Visible to Accounts payable', chipColor: '#8B8FFF', rot: 'visible only to the right roles',
    panel: () => (
      <>
        <p className="gv-p-label">Permissions for supplier invoices</p>
        <p className="gv-p-title">Each role sees only what it needs</p>
        <table className="gv-matrix">
          <thead><tr><th>Role</th><th>View</th><th>Edit</th><th>Approve</th></tr></thead>
          <tbody>
            <tr><td>AP clerk</td><td><Yes /></td><td><Yes /></td><td><No /></td></tr>
            <tr><td>Controller</td><td><Yes /></td><td><Yes /></td><td><Yes /></td></tr>
            <tr><td>Auditor</td><td><Yes /></td><td><No /></td><td><No /></td></tr>
            <tr><td>Procurement</td><td><No /></td><td><No /></td><td><No /></td></tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: 'audit', title: 'Full audit trail',
    desc: 'Every extraction, edit and approval is recorded with who made it and when.',
    chip: '5 events recorded', chipColor: '#3CCB8A', rot: 'logged with who changed it and when',
    panel: () => (
      <>
        <p className="gv-p-label">History for INV-20481</p>
        <p className="gv-p-title">Nothing changes without a record</p>
        <ol className="gv-trail">
          <li><b>Received</b> from ap@northgate-steel.example<time>14 Oct, 09:02</time></li>
          <li><b>Extracted</b> 14 fields by Star<time>14 Oct, 09:02</time></li>
          <li className="is-hot"><b>Edited</b> line 2 price, 1,210.00 to 1,240.00 by Priya Nair<time>14 Oct, 10:47</time></li>
          <li><b>Approved</b> by Daniel Okafor, Controller<time>14 Oct, 11:15</time></li>
          <li><b>Posted</b> to ERP as AP-559203<time>14 Oct, 11:15</time></li>
        </ol>
      </>
    ),
  },
  {
    id: 'provenance', title: 'Source provenance',
    desc: 'Trace any value in your ERP back to the exact spot on the source document.',
    chip: 'Linked to ERP record', chipColor: '#8B8FFF', rot: 'traceable to the exact spot it came from',
    panel: () => (
      <>
        <p className="gv-p-label">ERP record AP-559203</p>
        <p className="gv-p-title">Click a value, land on its source</p>
        <div className="gv-erp">
          <div className="gv-erp-row"><span>Field</span><span>Value</span></div>
          <div className="gv-erp-row"><span>Vendor</span><span>Northgate Steel Ltd</span></div>
          <div className="gv-erp-row"><span>Invoice number</span><span>INV-20481</span></div>
          <div className="gv-erp-row is-linked"><span>Gross amount</span><span>18,420.00</span></div>
        </div>
        <dl className="gv-src">
          <dt>Source</dt><dd>INV-20481.pdf, page 1</dd>
          <dt>Location</dt><dd>Total due, bottom right</dd>
          <dt>Read by</dt><dd>Star, 99% confidence</dd>
        </dl>
      </>
    ),
  },
  {
    id: 'review', title: 'Human review gates',
    desc: 'Low-confidence values and failed checks wait for a person before they post.',
    chip: '1 field waiting for review', chipColor: '#F5B53D', rot: 'held for a person when confidence is low',
    panel: ({ onReview }) => (
      <>
        <p className="gv-p-label">Review queue</p>
        <p className="gv-p-title">Held until someone checks it</p>
        <ReviewCard onDone={onReview} />
      </>
    ),
  },
  {
    id: 'retention', title: 'Retention policies',
    desc: 'Keep or purge documents on the schedule your compliance team sets.',
    chip: 'Policy: Supplier invoices', chipColor: '#8B8FFF', rot: 'kept or purged on your schedule',
    panel: () => (
      <>
        <p className="gv-p-label">Retention policy</p>
        <p className="gv-p-title">Kept for as long as the law requires</p>
        <div className="gv-policy">
          <div className="gv-policy-name">Supplier invoices, 7 years from posting</div>
          <div className="gv-bar"><div className="is-a">Active</div><div className="is-b">Archived, read-only</div><div className="is-c">Purged</div></div>
          <div className="gv-ticks"><span>Oct 2026</span><span>Oct 2027</span><span>Oct 2033</span></div>
          <p>Legal holds pause the clock. Every purge is logged, so you can show when and why a record was removed.</p>
        </div>
      </>
    ),
  },
  {
    id: 'monitoring', title: 'Monitoring and reporting',
    desc: 'See volumes, exception causes and processing times for every workflow.',
    chip: '1 of 1,284 this week', chipColor: '#8B8FFF', rot: 'measured across every workflow',
    panel: ({ reduce }) => (
      <>
        <p className="gv-p-label">Supplier invoices, last 8 weeks</p>
        <p className="gv-p-title">How the workflow is running</p>
        <div className="gv-stats">
          <div className="gv-stat"><b><CountUp to={1284} reduce={reduce} /></b><span>This week</span></div>
          <div className="gv-stat"><b><CountUp to={3.1} dec={1} suffix="%" reduce={reduce} /></b><span>Exceptions</span></div>
          <div className="gv-stat"><b>2m 40s</b><span>Median time</span></div>
        </div>
        <div className="gv-chart" aria-label="Weekly invoice volume with exceptions">
          {[62, 70, 66, 78, 74, 85, 90, 100].map((v, i) => (
            <div key={i} style={{ height: `${v}%`, animationDelay: `${i * 45}ms` }}><i style={{ height: `${[6, 5, 7, 4, 5, 4, 3, 3][i]}%` }} /></div>
          ))}
        </div>
        <div className="gv-legend"><span>Processed</span><span>Exceptions</span></div>
      </>
    ),
  },
];
const ROT_COLORS = ['#3B3FD8', '#C02656', '#0E8A9E'];
const DURATION = 5800;
const SWAP_MS = 160;
const STAGGER = '.gv-p-label, .gv-p-title, .gv-matrix tr, .gv-trail li, .gv-erp-row, .gv-src dt, .gv-src dd, .gv-review, .gv-policy-name, .gv-bar, .gv-ticks, .gv-policy p, .gv-stat, .gv-legend';

export default function Governance() {
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);
  const [chip, setChip] = useState(null);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const secRef = useRef(null);
  const tabsRef = useRef(null);
  const gliderRef = useRef(null);
  const panelRef = useRef(null);
  const docRef = useRef(null);
  const activeRef = useRef(0);
  const timer = useRef(null);

  const paused = stopped || hovering || focused || !onScreen || hidden;
  const c = CONTROLS[shown];

  const select = useCallback((i, focus) => {
    if (i === activeRef.current) return;
    activeRef.current = i;
    setActive(i);
    if (focus) tabsRef.current.querySelectorAll('.gv-ctl')[i].focus();
    clearTimeout(timer.current);
    const apply = () => {
      setShown(i);
      setChip(null);
      setOut(false);
      // On narrow screens the dock scrolls: centre the open control, again
      // once it has finished widening.
      const centre = () => {
        const tabs = tabsRef.current;
        const t = tabs?.querySelectorAll('.gv-ctl')[i];
        if (t && tabs.scrollWidth > tabs.clientWidth) {
          tabs.scrollTo({ left: t.offsetLeft - (tabs.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
        }
      };
      centre();
      if (!reduce) timer.current = setTimeout(centre, 950);
    };
    if (reduce) apply();
    else {
      setOut(true);
      timer.current = setTimeout(apply, SWAP_MS);
    }
  }, [reduce]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Stagger the new panel in, and run the scan line over the invoice.
  useLayoutEffect(() => {
    if (reduce) return;
    panelRef.current?.querySelectorAll(STAGGER).forEach((el, k) => {
      el.style.animationDelay = `${k * 55}ms`;
      el.classList.add('gv-st');
    });
    const doc = docRef.current;
    if (doc) {
      doc.classList.remove('is-scanning');
      void doc.offsetWidth;
      doc.classList.add('is-scanning');
    }
  }, [shown, reduce]);

  // The indigo pill glides between controls and eases into each one's size.
  useEffect(() => {
    let frame = 0;
    let placed = false;
    let last = 0;
    const g = { x: 0, y: 0, w: 0, h: 0 };
    const follow = (t) => {
      const el = tabsRef.current?.querySelectorAll('.gv-ctl')[activeRef.current];
      const glider = gliderRef.current;
      if (el && glider) {
        const X = el.offsetLeft;
        const Y = el.offsetTop;
        const W = el.offsetWidth;
        const H = el.offsetHeight;
        if (!placed || reduce) {
          Object.assign(g, { x: X, y: Y, w: W, h: H });
          placed = true;
        } else {
          const k = 1 - Math.exp(-Math.min(64, t - (last || t)) / 140);
          g.x += (X - g.x) * k;
          g.y += (Y - g.y) * k;
          g.w += (W - g.w) * k;
          g.h += (H - g.h) * k;
        }
        glider.style.transform = `translate(${g.x.toFixed(2)}px, ${g.y.toFixed(2)}px)`;
        glider.style.width = `${g.w.toFixed(2)}px`;
        glider.style.height = `${g.h.toFixed(2)}px`;
      }
      last = t;
      frame = requestAnimationFrame(follow);
    };
    frame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(frame);
  }, [reduce]);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    if (!('IntersectionObserver' in window)) {
      setOnScreen(true);
      return () => document.removeEventListener('visibilitychange', onVis);
    }
    const io = new IntersectionObserver(([en]) => setOnScreen(en.isIntersecting), { threshold: 0.3 });
    io.observe(secRef.current);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let next = null;
    if (step) next = (activeRef.current + step + CONTROLS.length) % CONTROLS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = CONTROLS.length - 1;
    if (next !== null) {
      event.preventDefault();
      select(next, true);
    }
  };

  const onReview = (kind) => setChip([kind === 'approve' ? 'Review complete' : 'Correction requested', '#3CCB8A']);
  const chipText = chip ? chip[0] : c.chip;
  const chipColor = chip ? chip[1] : c.chipColor;

  return (
    <section
      className={`sec gv${paused ? ' is-paused' : ''}`}
      id="security"
      aria-labelledby="gv-title"
      ref={secRef}
      style={{ '--dur': `${DURATION}ms` }}
    >
      <div className="wrap">
        <div className="gv-head">
          <div>
            <p className="gv-kicker">
              <svg {...SVG}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
              Governance
            </p>
            <h2 className="gv-h" id="gv-title">Governed like any system that writes business records.</h2>
            <p className="gv-lede">
              Certificates and invoices carry supplier, product and pricing data. In Star, every value is{' '}
              <span key={shown} className={`gv-rot${reduce ? '' : ' is-swap'}`} style={{ '--kc': ROT_COLORS[shown % ROT_COLORS.length] }}>{c.rot}</span>.
            </p>
          </div>
          {!reduce && (
            <button className="gv-toggle" type="button" aria-pressed={stopped} onClick={() => setStopped((v) => !v)}>
              <span className="gv-toggle-ring" aria-hidden="true">
                {stopped
                  ? <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" /></svg>
                  : <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>}
              </span>
              <span>
                <span>{stopped ? 'Play the walkthrough' : 'Pause the walkthrough'}</span>
                <span className="gv-toggle-sub">Six controls on one sample invoice</span>
              </span>
            </button>
          )}
        </div>

        <div
          className="gv-body"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
        >
          <div className="gv-stage" id="gv-stage" role="tabpanel" aria-labelledby={`gv-tab-${c.id}`} aria-live="polite" data-view={c.id}>
            <div className="gv-doc-wrap">
              <span className={`gv-chip${out ? ' is-out' : ''}`} style={{ '--chip': chipColor }}><i />{chipText}</span>
              <div className="gv-doc" ref={docRef} aria-label="Sample supplier invoice">
                <div className="gv-scan" aria-hidden="true" />
                <div className="gv-doc-top">
                  <div className="gv-doc-logo">Northgate Steel Ltd<small>Unit 4, Riverside Works</small></div>
                  <div className="gv-doc-kind">Invoice</div>
                </div>
                <dl className="gv-meta">
                  <dt>Invoice no.</dt><dd>INV-20481</dd>
                  <dt>Date</dt><dd>14 Oct 2026</dd>
                  <dt>PO</dt><dd>PO-7731</dd>
                </dl>
                <table className="gv-lines">
                  <thead><tr><th>Item</th><th className="r">Qty</th><th className="r">Price</th><th className="r">Amount</th></tr></thead>
                  <tbody>
                    <tr><td>Hot-rolled coil 2mm</td><td className="r">12 t</td><td className="r">1,050.00</td><td className="r">12,600.00</td></tr>
                    <tr><td>Cutting service</td><td className="r">1</td><td className="r"><span className="gv-f" data-f="price2">1,240.00</span></td><td className="r">1,240.00</td></tr>
                    <tr><td>Freight</td><td className="r">1</td><td className="r">1,510.00</td><td className="r">1,510.00</td></tr>
                  </tbody>
                </table>
                <div className="gv-sum">
                  <div><span>Subtotal</span><span>15,350.00</span></div>
                  <div><span>VAT 20%</span><span>3,070.00</span></div>
                  <div className="gv-total"><span>Total due</span><span className="gv-f" data-f="total">18,420.00</span></div>
                </div>
              </div>
              <div className="gv-stamp">Retain until<br />Oct 2033<small>then purge</small></div>
            </div>

            <div className={`gv-panel${out ? ' is-out' : ''}`} ref={panelRef} key={shown}>
              {c.panel({ reduce, onReview })}
            </div>
          </div>

          <div className="gv-dock">
            <div className="gv-controls" role="tablist" aria-label="Governance controls" aria-orientation="horizontal" ref={tabsRef} onKeyDown={onKeyDown}>
              {CONTROLS.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  id={`gv-tab-${x.id}`}
                  className="gv-ctl"
                  aria-selected={i === active}
                  aria-controls="gv-stage"
                  aria-label={x.title}
                  title={x.title}
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => select(i)}
                >
                  <span className="gv-ico"><svg {...SVG}>{ICON[x.id]}</svg></span>
                  <span className="gv-tx"><span className="gv-tx-in"><span className="gv-t">{x.title}</span><span className="gv-d">{x.desc}</span></span></span>
                  <span className="gv-prog" aria-hidden="true">
                    {i === active && (
                      <i onAnimationEnd={() => select((activeRef.current + 1) % CONTROLS.length)} />
                    )}
                  </span>
                </button>
              ))}
              <span className="gv-glider" ref={gliderRef} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
