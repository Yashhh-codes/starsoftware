import React, { useEffect, useRef, useState } from 'react';
import { Head } from './parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// Integrations: the two-way sync drawn as a bridge between Star and the
// ERP. What Star reads (open items, customers, terms) rides up from the ERP,
// what it writes (receipts, applications, credit memos, notes) rides down
// into it; every word is the lede's. The ERP end takes each supported
// system in turn, lit on the wall of systems beside it (their own logos from
// the site's logo set; names without a logo file show as a name). The three
// results close the section on a navy strip.

// The fourth value: the logo spells out the whole name, so the name is kept
// for readers and search but not shown twice.
const LOGO = {
  INVEX: ['/home/img/systems/invex.png', 491, 80, false],
  'SAP S/4HANA': ['/home/img/systems/sap.svg', 512, 254, false],
  'SAP Business One': ['/home/img/systems/sap.svg', 512, 254, false],
  'Oracle NetSuite': ['/home/img/systems/netsuite.png', 219, 80, true],
  'Dynamics 365': ['/home/img/systems/dynamics365.svg', 1017, 355, false],
  'Infor CloudSuite': ['/home/img/systems/infor.png', 204, 80, false],
  'Sage Intacct': ['/home/img/systems/sage.svg', 57, 32, false],
  // from each company's own site: Epicor's brand guide (assets.epicor.com),
  // the QuickBooks site header, Microsoft's Teams page, Slack's media kit
  'Epicor Prophet 21': ['/home/img/systems/epicor.png', 606, 80, false],
  'Epicor Kinetic': ['/home/img/systems/epicor.png', 606, 80, false],
  QuickBooks: ['/home/img/systems/quickbooks.svg', 28, 28, false],
  'Microsoft Teams': ['/home/img/systems/teams.svg', 48, 48, false],
  Slack: ['/home/img/systems/slack.svg', 54, 54, false],
};
const whole = (name) => Boolean(LOGO[name] && LOGO[name][3]);

function Logo({ name }) {
  const l = LOGO[name];
  if (!l) return null;
  return <img src={l[0]} width={l[1]} height={l[2]} alt="" loading="lazy" decoding="async" />;
}

// "Star reads open items, customers and terms, and writes receipts,
// applications, credit memos and notes." -> the two lists
const READS = ['Open items', 'Customers', 'Terms'];
const WRITES = ['Receipts', 'Applications', 'Credit memos', 'Notes'];

function useCycle(count, ms, active) {
  const reduce = usePrefersReducedMotion();
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (reduce || held || !active) return undefined;
    const t = setInterval(() => setAt((a) => (a + 1) % count), ms);
    return () => clearInterval(t);
  }, [reduce, held, active, count, ms]);
  return [at, (i) => { setHeld(true); setAt(i); }];
}

// The results count up from zero when they come on screen ("80%+" runs
// 0 -> 80 and keeps its "%+"); the build and reduced motion show the figure.
function Count({ value, run }) {
  const reduce = usePrefersReducedMotion();
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[2]) : 0;
  const [n, setN] = useState(null);
  useEffect(() => {
    if (!m || reduce || !run) return undefined;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1400);
      setN(Math.round(target * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, reduce, target]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m || n === null) return value;
  return <>{m[1]}{n}{m[3]}</>;
}

const StarMark = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true" style={{ width: 18, height: 18 }}><path d="M10 2.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L10 14.2l-4.7 2.6 1-5.3-3.9-3.7 5.3-.7z" fill="currentColor" /></svg>
);

const Arrow = ({ up }) => (
  <svg viewBox="0 0 12 12" aria-hidden="true" style={{ width: 12, height: 12 }}>
    <path d={up ? 'M6 10V2M2.5 5.5L6 2l3.5 3.5' : 'M6 2v8M2.5 6.5L6 10l3.5-3.5'} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CaIntegrations({ integrations }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.25 });
  const statsRef = useRef(null);
  const statsSeen = useInView(statsRef, { threshold: 0.4, once: true });
  const reduce = usePrefersReducedMotion();
  const entered = useInView(ref, { threshold: 0.15, once: true });
  const seen = SERVER || reduce || entered;
  const systems = integrations.systems;
  const [at, pick] = useCycle(systems.length, 2400, onScreen);
  const cur = systems[at];

  return (
    <section className="sec ca-int" id="integrations">
      <div className="wrap">
        <Head kicker={integrations.kicker} heading={integrations.heading} lede={integrations.lede} />
        <div className={`ca-sy${seen ? ' is-in' : ''}`} ref={ref}>
          <figure className="ca-sy-bridge" aria-hidden="true">
            <div className="ca-sy-end is-star"><span className="ca-sy-mark"><StarMark /></span><b>Star</b></div>
            <div className="ca-sy-lanes">
              <div className="ca-sy-lane is-up">
                <span className="ca-sy-track"><i /></span>
                <ul>{READS.map((r, i) => <li key={r} style={{ '--k': i }}><Arrow up />{r}</li>)}</ul>
              </div>
              <div className="ca-sy-lane is-down">
                <span className="ca-sy-track"><i /></span>
                <ul>{WRITES.map((w, i) => <li key={w} style={{ '--k': i }}><Arrow />{w}</li>)}</ul>
              </div>
            </div>
            <div className="ca-sy-end is-erp">
              <span className={`ca-sy-logo${LOGO[cur] ? '' : ' is-word'}`} key={cur}>
                {LOGO[cur] ? <Logo name={cur} /> : <b>{cur}</b>}
                {LOGO[cur] && !whole(cur) && <b>{cur}</b>}
              </span>
              <small>System of record</small>
            </div>
          </figure>
          <ul className="ca-sy-wall" aria-label={integrations.label}>
            {systems.map((s, i) => (
              <li key={s} style={{ '--i': i }}>
                <button type="button" aria-pressed={i === at} onClick={() => pick(i)} className={LOGO[s] ? undefined : 'is-word'}>
                  {LOGO[s] && <span className="ca-sy-tl"><Logo name={s} /></span>}
                  <span className={whole(s) ? 'sr-only' : 'ca-sy-tn'}>{s}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <dl className="ca-sy-stats" ref={statsRef}>
          {integrations.stats.map(([b, p]) => (
            <div key={b}><dt><Count value={b} run={statsSeen} /></dt><dd>{p}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
