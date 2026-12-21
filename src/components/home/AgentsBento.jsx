import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { CoaCheck, MtrFlow } from './MtrCoaCards';
import ApHero from './ApHero';
import RfqWin from './RfqWin';
import { ALSO_READS } from './AlsoReads';
import { useFitScene, useInView, usePrefersReducedMotion, useTimeline } from '../../hooks/useHomeMotion';


// "Know what's right. Catch what's wrong. Act before it becomes a problem."
// One line lights up at a time, with its first word underlined.
function KnowCatchAct() {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.4 });
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const timer = setInterval(() => setStep((s) => (s % 3) + 1), 2600);
    return () => clearInterval(timer);
  }, [reduce, onScreen]);

  return (
    <div className="kca-head">
      <h2 className={`kca ${reduce ? 'all' : `s${step}`}`} ref={ref}>
        <span className="k k1"><em>Know</em> what&rsquo;s right.</span>{' '}
        <span className="k k2"><em>Catch</em> what&rsquo;s wrong.</span>{' '}
        <span className="k k3"><em>Act</em> before it becomes a problem.</span>
      </h2>
      <p className="kca-sub">
        AI agents verify documents, detect discrepancies and trigger the right action across your workflows and ERP.
      </p>
    </div>
  );
}

function VideoTile({ className, artClassName, icon, title, text, link, children }) {
  return (
    <article className={`tile ${className}`}>
      <div className="tile-h">
        <h3 className="agent-h">
          <span className="agent-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
          {title}
        </h3>
        {text && <p className="tile-p">{text}</p>}
        {link && (link.href.startsWith('/')
          ? <Link className="link" to={link.href}>{link.label}<Icon name="arr" /></Link>
          : <a className="link" href={link.href}>{link.label}<Icon name="arr" /></a>)}
      </div>
      <div className={`tile-art ${artClassName}`}>{children}</div>
    </article>
  );
}

// An agent card: icon and title, a short description, an optional stat, a
// link, and an animated illustration underneath.
function Agent({ className = '', hue, icon, title, text, stat, link, children }) {
  return (
    <article className={`agent ${className}`} style={hue}>
      <div className="agent-copy">
        <h3 className="agent-h">
          <span className="agent-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{icon}</svg></span>
          {title}
        </h3>
        <p>{text}</p>
        {stat && <p className="agent-stat">{stat}</p>}
        {link.href.startsWith('/')
          ? <Link className="link" to={link.href}>{link.label}<Icon name="arr" /></Link>
          : <a className="link" href={link.href}>{link.label}<Icon name="arr" /></a>}
      </div>
      <div className="agent-ill">{children}</div>
    </article>
  );
}

const DEPOSITS = [
  { top: 30, k: 'd1', amount: '$48,200.00', from: 'ACH, Halvorsen Marine' },
  { top: 104, k: 'd2', amount: '$12,940.50', from: 'Check 4471, Ortiz Fabrication' },
  { top: 178, k: 'd3', amount: '$7,615.00', from: 'Wire, Keel Bay Supply' },
];
const OPEN_INVOICES = [
  { top: 26, k: 'i1', no: 'INV-5512', amount: '$30,000.00' },
  { top: 82, k: 'i2', no: 'INV-5519', amount: '$18,200.00' },
  { top: 138, k: 'i3', no: 'INV-5530', amount: '$12,940.50' },
  { top: 194, k: 'i4', no: 'INV-5534', amount: '$7,615.00' },
];

function CashIllustration() {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  useFitScene(wrapRef, 420, 300);
  useTimeline(
    stageRef,
    () => {
      const on = (...keys) => (q) => keys.forEach((k) => q(k).classList.add('on'));
      return [
        [300, on('d1')], [700, on('p1', 'p2')], [1200, on('i1', 'i2')],
        [1800, on('d2')], [2100, on('p3')], [2500, on('i3')],
        [3100, on('d3')], [3400, on('p4')], [3800, on('i4')],
        [4400, on('posted')],
      ];
    },
    8500
  );
  return (
    <div className="scene-wrap" ref={wrapRef}>
      <div
        className="stage cash-stage"
        ref={stageRef}
        role="img"
        aria-label="Animation: three bank deposits are matched to four open invoices and posted."
      >
        <span className="col-label" style={{ left: 0 }}>Bank deposits</span>
        <span className="col-label" style={{ left: 250 }}>Open invoices</span>
        {DEPOSITS.map((d) => (
          <div className="dep" style={{ top: d.top }} data-k={d.k} key={d.k}>
            <b>{d.amount}</b><span>{d.from}</span>
          </div>
        ))}
        <svg className="links" viewBox="0 0 420 300" aria-hidden="true">
          <path pathLength="1" data-k="p1" d="M170 56 C 210 56, 210 46, 250 46" />
          <path pathLength="1" data-k="p2" d="M170 56 C 210 56, 210 102, 250 102" />
          <path pathLength="1" data-k="p3" d="M170 130 C 210 130, 210 158, 250 158" />
          <path pathLength="1" data-k="p4" d="M170 204 C 210 204, 210 214, 250 214" />
        </svg>
        {OPEN_INVOICES.map((inv) => (
          <div className="inv-row" style={{ top: inv.top }} data-k={inv.k} key={inv.k}>
            <b>{inv.no}</b><span>{inv.amount}</span><em>Applied</em>
          </div>
        ))}
        <div className="posted" data-k="posted"><Icon name="check" />$68,755.50 posted to 4 invoices</div>
      </div>
    </div>
  );
}

const SUPPLIER_DOCS = [
  { doc: 'W-9 tax form', note: 'Tax ID matches the supplier record', pill: ['pass', 'check', 'Verified'] },
  { doc: 'Bank letter', note: 'Account holder matches legal name', pill: ['pass', 'check', 'Verified'] },
  { doc: 'Insurance certificate', note: 'Valid until 04 Feb 2027', pill: ['pass', 'check', 'Verified'] },
  { doc: 'ISO 9001 certificate', note: 'Expired 12 Aug 2026', pill: ['review', 'mail', 'Renewal requested'] },
];

function OnboardingIllustration() {
  const ref = useRef(null);
  useTimeline(
    ref,
    (root) => {
      const count = root.querySelector('[data-count]');
      const events = [[0, () => { count.textContent = '0 of 4 checked'; }]];
      SUPPLIER_DOCS.forEach((_, i) =>
        events.push([500 + i * 750, (q) => {
          q(`o${i + 1}`).classList.add('on');
          count.textContent = `${i + 1} of 4 checked`;
        }])
      );
      return events;
    },
    8000
  );
  return (
    <div
      className="onb-card"
      ref={ref}
      role="img"
      aria-label="Animation: a new supplier's tax form, bank letter and insurance certificate are verified, and a renewal is requested for an expired quality certificate."
    >
      <div className="onb-head">
        <span className="onb-av">RS</span>
        <div><b>Ridgeline Steel</b><span>New supplier</span></div>
        <span className="onb-count" data-count>0 of 4 checked</span>
      </div>
      {SUPPLIER_DOCS.map((d, i) => (
        <div className="onb-row" data-k={`o${i + 1}`} key={d.doc}>
          <Icon name="doc" className="dico" />
          <div><b>{d.doc}</b><span>{d.note}</span></div>
          <span className={`pill ${d.pill[0]}`}><Icon name={d.pill[1]} />{d.pill[2]}</span>
        </div>
      ))}
    </div>
  );
}


export default function AgentsBento() {
  const reduce = usePrefersReducedMotion();
  return (
    <section className="sec sec-soft" id="solutions">
      <div className="wrap">
        <KnowCatchAct />

        <div className="bento">
          <VideoTile className="t-wide hue-tile hue-mtr" artClassName="art-mc"
            icon={<><path d="M5 3.5h9l4.5 4.5v12.5H5z" fill="currentColor" fillOpacity={0.16} /><path d="M5 3.5h9l4.5 4.5v12.5H5z M14 3.5V8h4.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M8 9h3.5M8 12h6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="14.5" cy="16.2" r="2.4" fill="#fff" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M13.3 18.3l-.7 2.7 1.9-.9 1.9.9-.7-2.7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>}
            title="Mill test reports (MTR)"
            text="Chemistry, mechanical properties, heat numbers and grades verified against ASTM, ASME, API and EN, plus the requirements on your customer's PO."
            link={{ href: '/mtr-automation-material-test-certificate-automation/', label: 'Explore MTR verification' }}
          >
            <MtrFlow />
          </VideoTile>

          <VideoTile className="t-narrow hue-tile hue-coa" artClassName="art-mc"
            icon={<><path d="M7.2 14.5h9.6l1.9 3.3a1.6 1.6 0 0 1-1.4 2.4H6.7a1.6 1.6 0 0 1-1.4-2.4z" fill="currentColor" fillOpacity={0.16} /><path d="M9.5 3.5h5M10.5 3.5v5.3l-5.2 9a1.6 1.6 0 0 0 1.4 2.4h10.6a1.6 1.6 0 0 0 1.4-2.4l-5.2-9V3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M7.4 14.5h9.2" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="11" cy="17.3" r=".6" fill="currentColor" /><circle cx="13.6" cy="16.6" r=".45" fill="currentColor" /></>}
            title="Certificates of analysis (COA)"
            text="A COA can say pass and still fail your requirements. Star checks every result against your specification, not just the supplier's."
            link={{ href: '/coa-automation/', label: 'Explore COA verification' }}
          >
            <CoaCheck />
          </VideoTile>

          <Agent
            className="agent-ap"
            icon={<><path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4z" fill="currentColor" fillOpacity={0.16} /><path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4z" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M8.5 8h4M8.5 11h7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M9.2 14.6l1.6 1.6 3.4-3.6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>}
            title="Accounts payable"
            text="Invoices matched, coded and checked before anyone on your team opens them."
            link={{ href: '/ap-automation/', label: 'Explore AP automation' }}
          >
            <ApHero />
          </Agent>

          <Agent
            className="agent-cash"
            icon={<><rect x="2.5" y="5" width="11" height="7.5" rx="1.8" fill="currentColor" fillOpacity={0.16} /><rect x="2.5" y="5" width="11" height="7.5" rx="1.8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="8" cy="8.75" r="1.7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M7.5 13.8v2.7a2.5 2.5 0 0 0 2.5 2.5h1.8M10.6 17.3l1.7 1.7-1.7 1.7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M14 11.5h6.5v9H14z" fill="currentColor" fillOpacity={0.16} /><path d="M14 11.5h6.5v9H14z M16 14.5h2.5M16 17.5h2.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>}
            title="Cash application"
            text="Deposits and remittances matched to open invoices, so cash posts the day it lands."
            stat={<><b>Almost 90%</b> of receivables work automated</>}
            link={{ href: '/cash-application/', label: 'Explore cash application' }}
          >
            <CashIllustration />
          </Agent>

          <Agent
            className="agent-onb"
            icon={<><path d="M4 20.5V7.5l6-3v16" fill="currentColor" fillOpacity={0.16} /><path d="M4 20.5V7.5l6-3v16M10 10.5h5.5v4M2.5 20.5H12M6.5 10h1M6.5 13h1M6.5 16h1" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="17" cy="17.5" r="4" fill="currentColor" fillOpacity={0.16} /><circle cx="17" cy="17.5" r="4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M15.3 17.6l1.2 1.2 2.3-2.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>}
            title="Supplier onboarding"
            text="Supplier documents collected, checked and filed, without the chase emails."
            stat={<><b>Over 50%</b> less time spent on manual review</>}
            link={{ href: '/supplier-onboarding-automation/', label: 'Explore supplier onboarding' }}
          >
            <OnboardingIllustration />
          </Agent>

          <Agent
            className="agent-rfq agent-full"
            icon={<><path d="M3.5 4.5h12v15h-12z" fill="currentColor" fillOpacity={0.16} /><path d="M3.5 4.5h12v15h-12z M6.5 8.5h6v5h-6z M6.5 16.5h6M6 16v1M13 16v1" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M15.2 12.4l3.6-3.6 2.7 2.7-6.6 6.6h-2.7v-2.7z" fill="#fff" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="18.6" cy="11.1" r=".6" fill="currentColor" /></>}
            title="RFQ to quote"
            text="Every drawing and datasheet in the RFQ read, the bill of materials built and priced with your rules, while competitors are still re-keying."
            stat={<><b>42 minutes</b> to quote, down from 3 days</>}
            link={{ href: '/rfq-to-quote/', label: 'Explore RFQ to quote' }}
          >
            <RfqWin />
          </Agent>
        </div>

        <div className={`doc-types${reduce ? ' is-still' : ''}`}>
          <div className="dt-copy">
            <p className="dt-k">Star also reads</p>
            <p className="dt-h">Every other document your teams handle.</p>
          </div>
          <div className="dt-rows">
            {[ALSO_READS.slice(0, 5), ALSO_READS.slice(5)].map((row, r) => (
              <div className={`dt-row${r ? ' rev' : ''}`} key={r}>
                <ul>
                  {(reduce ? [row] : [row, row, row, row]).map((set, copy) =>
                    set.map(([name, colour, reads, thumb]) => (
                      <li style={{ '--c': colour }} key={`${copy}-${name}`} aria-hidden={copy > 0 || undefined}>
                        <span className="dt-thumb">{thumb}</span>
                        <span className="dt-txt"><b>{name}</b><small>{reads}</small></span>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
