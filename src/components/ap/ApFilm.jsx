import React, { useEffect, useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { film } from '../../data/apFilm';

// The AP agent walkthrough under the hero: the Star team's video rebuilt in
// HTML so every document, label and step is real text. One invoice
// (INV-48213) runs through nine steps; on the left the document the agent
// is reading, on the right the context graph it builds. Plays while on
// screen and loops; the step bar picks a step. With reduced motion it rests
// on the finished graph and scorecard, and the step bar still works.

const LAST = film.steps.length - 1;
const STEP_MS = 4600;
const LAST_MS = 7200;

// A field the agent picks out; `d` staggers it within the step.
const M = ({ d = 0, children }) => <mark style={{ '--d': d }}>{children}</mark>;

function Email() {
  return (
    <>
      <div className="axf-mail-hd">
        <span className="axf-avatar" aria-hidden="true">NS</span>
        <div>
          <b>Dana Kowalski · Northline Steel AR</b>
          <small><M d={0}>ar@northlinesteel.com</M> → ap@apexmetal.com</small>
        </div>
        <time>Oct 21 · 16:42</time>
      </div>
      <h4 className="axf-subject">Invoice INV-48213 — PO-7731 · HR coil, 40 t</h4>
      <p>Hi team,<br />Please find attached our invoice for last week&rsquo;s shipment against PO-7731, together with the mill test report for heat 77214 and the signed bill of lading.</p>
      <p>Kind regards,<br />Dana</p>
      <p className="axf-label">3 attachments</p>
      <ul className="axf-files">
        <li style={{ '--d': 1 }}><i className="is-pdf">PDF</i><span><b>INV-48213.pdf</b><small>212 KB · 1 page</small></span></li>
        <li style={{ '--d': 2 }}><i className="is-pdf">PDF</i><span><b>MTR_77214.pdf</b><small>388 KB · 2 pages</small></span></li>
        <li style={{ '--d': 3 }}><i>JPG</i><span><b>BOL-55102.jpg</b><small>1.4 MB · photo</small></span></li>
      </ul>
    </>
  );
}

function Invoice() {
  return (
    <>
      <div className="axf-row axf-top">
        <div><h4><M d={0}>Northline Steel Supply</M></h4><p className="axf-meta">4410 Foundry Rd · Gary, IN 46402</p></div>
        <p className="axf-word">Invoice</p>
      </div>
      <div className="axf-row axf-split">
        <dl className="axf-dl">
          <dt>Bill to</dt><dd>Apex Metal Fabricators<br />220 Mill St, Toledo, OH</dd>
          <dt>Ship date</dt><dd>Oct 17, 2026</dd>
        </dl>
        <dl className="axf-dl">
          <dt>Invoice #</dt><dd><M d={1}>INV-48213</M></dd>
          <dt>Date</dt><dd>Oct 21, 2026</dd>
          <dt>PO #</dt><dd><M d={1}>PO-7731</M></dd>
          <dt>Terms</dt><dd><M d={1}>2/10 Net 30</M></dd>
        </dl>
      </div>
      <table className="axf-table">
        <thead><tr><th>Description</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
        <tbody>
          <tr><td>HR Coil A1011 CS-B · 0.25&Prime; × 48&Prime;<small>Heat 77214 · MTR attached</small></td><td><M d={2}>40 t</M></td><td><M d={2}>1,062.50</M></td><td>42,500.00</td></tr>
          <tr><td>Slitting service</td><td>40 t</td><td>45.00</td><td>1,800.00</td></tr>
          <tr><td>Freight — flatbed, Gary → Toledo</td><td>1</td><td><M d={3}>1,450.00</M></td><td>1,450.00</td></tr>
        </tbody>
      </table>
      <dl className="axf-sum">
        <dt>Subtotal</dt><dd>45,750.00</dd>
        <dt>Sales tax</dt><dd><M d={4}>0.00 · resale exempt</M></dd>
        <dt><b>Total due</b></dt><dd><b><M d={4}>$45,750.00</M></b></dd>
      </dl>
      <p className="axf-label">Remit to</p>
      <p>First Lakes Bank · ACH · <M d={5}>Acct ••••4417</M> · Routing ••••0283</p>
    </>
  );
}

function VendorForm() {
  const rows = [
    ['1 · Legal entity', [['Registered name', 'Northline Steel Supply LLC'], ['Tax ID (W-9)', <M d={0}>84-•••6621 — IRS TIN match</M>]]],
    ['2 · Remittance', [['Bank', 'First Lakes Bank · ACH'], ['Account', <M d={1}>••••4417 — verified by callback</M>], ['Last bank change', 'None in 14 months']]],
    ['3 · Compliance', [['Insurance (COI)', <M d={2}>Valid through Mar 31, 2027</M>], ['Sanctions / OFAC', <M d={3}>Re-screened today · no matches</M>], ['Tax exemption', <><M d={4}>Indiana</M> ST-105 resale cert on file</>]]],
    ['4 · Commercial', [['Category', 'Raw materials — flat-rolled steel'], ['Contract', 'MSA-NSS-26 · index-linked pricing'], ['Duplicate scan', <M d={5}>1,284 invoices · 18 months · 0 matches</M>]]],
  ];
  return (
    <>
      <h4>Supplier Onboarding Form</h4>
      <p className="axf-meta">VND-0192 · Approved Aug 12, 2026 · Procurement</p>
      {rows.map(([head, items]) => (
        <div className="axf-form" key={head}>
          <h5>{head}</h5>
          <dl className="axf-kv">{items.map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
        </div>
      ))}
    </>
  );
}

function PurchaseOrder() {
  return (
    <>
      <div className="axf-row axf-top">
        <div><h4>Purchase Order · PO-7731</h4><p className="axf-meta">Apex Metal Fabricators · Issued Oct 6, 2026</p></div>
        <dl className="axf-dl is-tight">
          <dt>Buyer</dt><dd>M. Alvarez</dd>
          <dt>Promised</dt><dd><M d={3}>Oct 18, 2026</M></dd>
          <dt>Spec</dt><dd>SPEC-HR-12</dd>
        </dl>
      </div>
      <table className="axf-table">
        <thead><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Ext.</th></tr></thead>
        <tbody>
          <tr><td>HR Coil A1011 CS-B · 0.25&Prime; × 48&Prime;</td><td><M d={0}>40 t</M></td><td><M d={1}>1,050.00</M></td><td>42,000.00</td></tr>
          <tr><td>Slitting service</td><td>40 t</td><td>45.00</td><td>1,800.00</td></tr>
          <tr><td>Freight</td><td>1</td><td>1,450.00</td><td>1,450.00</td></tr>
        </tbody>
      </table>
      <dl className="axf-sum"><dt><b>PO total</b></dt><dd><b>$45,250.00</b></dd></dl>
      <div className="axf-grn">
        <p className="axf-label">Goods receipt</p>
        <p><M d={2}>GRN-2290 · 40 t received Oct 20 · Dock 3</M></p>
        <small>2 coils · tag weights 40.06 t · no damage noted</small>
        <span className="axf-stamp is-teal" aria-hidden="true">Received<small>Oct 20 · Dock 3</small></span>
      </div>
    </>
  );
}

function TestCertificate() {
  return (
    <>
      <div className="axf-row axf-top">
        <div><h4>Test Certificate (COA / MTR) · Certified</h4><p className="axf-meta">Lakeshore Works · EN 10204 3.1</p></div>
        <dl className="axf-dl is-tight">
          <dt>Heat</dt><dd><M d={0}>77214</M></dd>
          <dt>Grade</dt><dd>ASTM A1011 CS Type B</dd>
          <dt>Size</dt><dd>0.250&Prime; × 48&Prime;</dd>
        </dl>
      </div>
      <p className="axf-label">Chemistry (wt %) — vs SPEC-HR-12</p>
      <table className="axf-table is-num">
        <thead><tr><th>Element</th><th>C</th><th>Mn</th><th>P</th><th>S</th><th>Cu</th></tr></thead>
        <tbody>
          <tr><td>Result</td><td><M d={1}>0.06</M></td><td>0.42</td><td>0.012</td><td>0.006</td><td>0.08</td></tr>
          <tr className="is-dim"><td>Spec max</td><td>0.10</td><td>0.60</td><td>0.030</td><td>0.025</td><td>0.20</td></tr>
        </tbody>
      </table>
      <p className="axf-label">Mechanical</p>
      <table className="axf-table is-mech">
        <thead><tr><th>Property</th><th>Result</th><th>Spec</th><th><span className="sr-only">Check</span></th></tr></thead>
        <tbody>
          <tr><td>Yield strength</td><td><M d={2}>44.2 ksi</M></td><td>30 – 50 ksi</td><td><i className="axf-pass">pass</i></td></tr>
          <tr><td>Tensile strength</td><td>58.1 ksi</td><td>≥ 45 ksi</td><td><i className="axf-pass">pass</i></td></tr>
          <tr><td>Elongation (2&Prime;)</td><td><M d={3}>32 %</M></td><td>≥ 25 %</td><td><i className="axf-pass">pass</i></td></tr>
          <tr><td>Thickness</td><td><M d={4}>0.248&Prime;</M></td><td>0.250 ± 0.010</td><td><i className="axf-pass">pass</i></td></tr>
        </tbody>
      </table>
    </>
  );
}

function SupplyAgreement() {
  return (
    <>
      <h4>Master Supply Agreement · MSA-NSS-26</h4>
      <p className="axf-meta">Northline Steel Supply ↔ Apex Metal · Effective Jan 1, 2026</p>
      <h5>3.1 Base price</h5>
      <p>HR coil A1011 CS-B, 0.25&Prime; gauge: $1,050.00 per net ton, FOB mill.</p>
      <h5>3.2 Index adjustment</h5>
      <p>The base price <M d={0}>adjusts monthly by the change in the CRU US HRC index</M>, applied to shipments in the following month.</p>
      <ul className="axf-tiles">
        <li><small>CRU HRC · Aug avg</small><b>$842.00 / t</b></li>
        <li><small>CRU HRC · Sep avg</small><b>$854.50 / t</b></li>
        <li className="is-on" style={{ '--d': 1 }}><small>Oct adjustment</small><b>+ $12.50 / t</b></li>
      </ul>
      <h5>5.1 Freight</h5>
      <p>Lane Gary, IN → Toledo, OH, flatbed: <M d={2}>$1,450.00 per load</M> up to 48,000 lb.</p>
      <div className="axf-photo">
        <i aria-hidden="true" />
        <div><p className="axf-label">BOL-55102.jpg · Read from photo</p><p><M d={3}>1 load · 2 coils · 40,060 lb · signed Oct 20</M></p></div>
      </div>
    </>
  );
}

function Policy() {
  const rules = [
    ['2.1 Approval authority', <>Invoices fully matched to a purchase order and receipt, <M d={1}>under $50,000, may post without review.</M></>],
    ['4.2 Matching tolerance', 'Invoices matching a purchase order within 2% or $750, whichever is lower, may post without review.'],
    ['4.4 Contractual adjustments', <>Variances <M d={0}>explained by an index clause and verified against the published index</M> are treated as matched; the buyer is asked to amend the PO.</>],
    ['4.3 Early payment', <>Where terms carry <M d={2}>2/10 net-30</M>, the invoice is scheduled inside the discount window.</>],
    ['5.1 Sales tax', <>Zero-tax invoices require an <M d={3}>exemption certificate on the vendor file</M>.</>],
    ['7.2 Quality documents', <>Steel receipts require a <M d={4}>3.1 mill certificate matched to heat</M> before payment.</>],
  ];
  return (
    <>
      <h4>Accounts Payable — Policy Manual</h4>
      <p className="axf-meta">Revision 14 · Controller approved</p>
      {rules.map(([h, t]) => <div className="axf-rule" key={h}><h5>{h}</h5><p>{t}</p></div>)}
    </>
  );
}

function Decision() {
  const why = [
    ['Vendor verified — bank ••4417 matches onboarding form', 'VND-0192'],
    ['4-way match — PO, receipt, MTR and invoice all 40 t', 'PO · GRN · MTR'],
    ['+$12.50/t explained by CRU index adjustment', 'MSA §3.2 · AP §4.4'],
    ['Freight = contracted lane rate, 1 load on BOL', 'MSA §5.1 · BOL'],
    ['Heat 77214 in spec — chemistry & mechanicals', 'MTR · AP §7.2'],
    ['Under $50k auto-approval · tax-exempt cert on file', 'AP §2.1 · §5.1'],
    ['Scheduled inside the 2/10 discount window', 'AP §4.3'],
  ];
  return (
    <>
      <div className="axf-row axf-top">
        <div><h4>Decision record · INV-48213</h4><p className="axf-meta">Star AP agent · Oct 22, 2026 09:14</p></div>
        <span className="axf-stamp is-ok">Approved<small>No human touch</small></span>
      </div>
      <dl className="axf-outcome">
        <div><dt>Outcome</dt><dd className="is-ok">Approve &amp; post</dd></div>
        <div><dt>Pay on</dt><dd>Oct 30 · ACH</dd></div>
        <div><dt>Amount</dt><dd>$44,835.00</dd></div>
        <div><dt>Saved</dt><dd className="is-ok">$915.00</dd></div>
      </dl>
      <p className="axf-label">Why — every reason traced to its source</p>
      <ul className="axf-why">
        {why.map(([t, src], i) => <li key={t} style={{ '--d': i }}><span>{t}</span><code>{src}</code></li>)}
        <li className="is-next" style={{ '--d': why.length }}><span>Buyer asked to amend PO-7731 to $1,062.50/t</span><code>ERP · AP-26-10457</code></li>
      </ul>
    </>
  );
}

function Scorecard() {
  const rows = [
    ['Price accuracy', '20%', 92, 'Billed per contract; PO lagged the Oct index change'],
    ['On-time delivery', '25%', 84, 'Received Oct 20 vs promised Oct 18 · 11 of 13 on time', true],
    ['Material quality', '25%', 100, 'All heats in spec · 0 rejects · 0 NCRs'],
    ['Document completeness', '10%', 96, 'MTR + BOL arrived with the invoice'],
    ['Invoice accuracy', '10%', 95, '0 errors on 3 lines · terms correct'],
    ['Compliance', '10%', 100, 'W-9, COI, OFAC, tax cert all current'],
  ];
  return (
    <>
      <div className="axf-score-hd">
        <div className="axf-ring">
          <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" /><circle className="is-val" cx="32" cy="32" r="28" pathLength="100" /></svg>
          <b>93.5</b><small>/ 100</small>
        </div>
        <div>
          <p className="axf-meta">Supplier scorecard · Rolling 90 days</p>
          <h4>Northline Steel Supply</h4>
          <p className="axf-grade"><b>A-</b> Preferred supplier <span>▲ 1.5 vs last quarter</span></p>
        </div>
        <div className="axf-spark" aria-hidden="true">
          <p className="axf-meta">Score · 6 months</p>
          <svg viewBox="0 0 90 26"><polyline points="2,20 16,17 30,19 44,13 58,15 72,9 88,4" /><circle cx="88" cy="4" r="2.4" /></svg>
        </div>
      </div>
      <ul className="axf-bars">
        {rows.map(([name, w, v, note, warn], i) => (
          <li key={name} style={{ '--d': i, '--v': `${v}%` }} className={warn ? 'is-warn' : undefined}>
            <span className="axf-bar-name">{name} <small>{w}</small></span>
            <span className="axf-bar"><i /></span>
            <b>{v}</b>
            <small className="axf-bar-note">{note}</small>
          </li>
        ))}
      </ul>
      <div className="axf-notes">
        <p className="is-warn"><b>Watch:</b> 2 of 13 deliveries late this quarter — note added to QBR agenda.</p>
        <p className="is-ok"><b>Action:</b> keep as preferred source for Q1 flat-rolled allocation.</p>
      </div>
    </>
  );
}

const DOCS = [Email, Invoice, VendorForm, PurchaseOrder, TestCertificate, SupplyAgreement, Policy, Decision, Scorecard];

const center = ({ x, y, w }) => [x + w / 2, y + 15];
function edgePath(a, b) {
  const [x1, y1] = center(a);
  const [x2, y2] = center(b);
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.abs(dx) > Math.abs(dy)
    ? `M${x1} ${y1} C${x1 + dx / 2} ${y1} ${x1 + dx / 2} ${y2} ${x2} ${y2}`
    : `M${x1} ${y1} C${x1} ${y1 + dy / 2} ${x2} ${y1 + dy / 2} ${x2} ${y2}`;
}

// On phones the graph is redrawn in two columns so its labels stay legible.
const PHONE = '(max-width: 640px)';
function usePhone() {
  const [phone, setPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const onChange = () => setPhone(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return phone;
}

function Graph({ at }) {
  const phone = usePhone();
  const nodes = Object.entries(film.nodes).map(([key, n]) => [key, phone ? { ...n, x: n.m[0], y: n.m[1], w: 128 } : n]);
  const place = Object.fromEntries(nodes);
  const shownNodes = nodes.filter(([, n]) => n.on <= at).length;
  const shownEdges = film.edges.filter(([, , on]) => on <= at).length;
  return (
    <>
      <p className="axf-graph-hd"><span>{film.graphTitle}</span><span>{shownNodes} nodes · {shownEdges} edges</span></p>
      <svg className="axf-svg" viewBox={phone ? '0 0 270 294' : '0 0 400 350'} role="img" aria-label="Context graph linking invoice INV-48213 to its supplier email, vendor file, purchase order, goods receipt, test certificate, bill of lading, supply agreement, AP policy rules, decision and supplier score">
        <g className="axf-edges">
          {film.edges.map(([from, to, on, look, d]) => (
            <path key={`${from}-${to}`} className={`is-${look}${on <= at ? ' is-on' : ''}${on === at ? ' is-new' : ''}`} d={(!phone && d) || edgePath(place[from], place[to])} pathLength="1" />
          ))}
        </g>
        {nodes.map(([key, n]) => {
          const [, line, mark] = n.sub.filter(([from]) => from <= Math.max(at, n.on)).pop();
          const cls = ['axf-node', n.on <= at && 'is-on', n.hot.includes(at) && 'is-hot', n.ring && n.on <= at && 'is-ring'].filter(Boolean).join(' ');
          return (
            <g key={key} transform={`translate(${n.x} ${n.y})`}>
              <g className={cls}>
                <rect className="axf-node-box" width={n.w} height="30" rx="6" />
                <rect className={`axf-node-icon is-${n.tone}`} x="6" y="6" width="18" height="18" rx="4" />
                <text className="axf-node-glyph" x="15" y="18.2" textAnchor="middle">{n.icon}</text>
                <text className="axf-node-title" x="30" y="13.5">{n.title}</text>
                <text className="axf-node-sub" x="30" y="23.5">{line}</text>
                {mark && (
                  <g className={`axf-node-mark is-${mark}`} transform={`translate(${n.w - 2} 2)`}>
                    <circle r="5.5" />
                    {mark === 'ok' ? <path d="M-2.4 0.1 L-0.6 1.9 L2.6 -1.6" /> : <path d="M0 -2.6 V0.6 M0 2.3 V2.4" />}
                  </g>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </>
  );
}

export default function ApFilm({ caption }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.15 });
  const [at, setAt] = useState(reduce ? LAST : 0);

  useEffect(() => {
    if (reduce) setAt(LAST);
  }, [reduce]);

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const timer = setTimeout(() => setAt((v) => (v >= LAST ? 0 : v + 1)), at === LAST ? LAST_MS : STEP_MS);
    return () => clearTimeout(timer);
  }, [at, onScreen, reduce]);

  const [, file, working, done, secs, title, text] = film.steps[at];
  const paused = !reduce && !onScreen;

  return (
    <figure
      className={`ax-film axf${reduce ? ' is-still' : ''}${paused ? ' is-paused' : ''}`}
      ref={ref}
      style={{ '--step-ms': `${at === LAST ? LAST_MS : STEP_MS}ms` }}
    >
      <div className="ax-film-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="axf-stage">
        <ol className="axf-tabs" aria-label="Steps">
          {film.steps.map(([name], i) => (
            <li key={name} className={i < at ? 'is-done' : i === at ? 'is-now' : undefined}>
              <button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => setAt(i)}>
                <i>{i < at ? '✓' : String(i + 1).padStart(2, '0')}</i>
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className="axf-body">
          <div className="axf-win">
            <p className="axf-win-hd"><i aria-hidden="true" /><span key={file}>{file}</span></p>
            <div className="axf-paper">
              {DOCS.map((Doc, i) => (
                <article key={film.steps[i][1]} className={`axf-doc axf-doc-${i + 1}${i === at ? ' is-on' : ''}`} aria-hidden={i === at ? undefined : true}>
                  <Doc />
                </article>
              ))}
            </div>
            <p className="axf-status">
              <span className="axf-status-txt" key={at}>
                <i aria-hidden="true" />
                {done ? <><span className="is-a">{working}</span><span className="is-b">{done}</span></> : <span>{working}</span>}
              </span>
              <span>{secs} s · {film.touches}</span>
            </p>
          </div>

          <div className="axf-graph">
            <Graph at={at} />
            <div className="axf-cap" key={at}>
              <i>{String(at + 1).padStart(2, '0')}</i>
              <div><b>{title}</b><p>{text}</p></div>
            </div>
          </div>
        </div>
      </div>
      <figcaption><span>{caption[0]}</span><span>{caption[1]}</span></figcaption>
    </figure>
  );
}
