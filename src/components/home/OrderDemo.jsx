import React, { useCallback, useRef } from 'react';
import DemoIcon from './DemoIcon';
import { useDemoClock, useDemoStage } from '../../hooks/useDemoStage';
import './OrderDemo.css';

// "Order Automation – How the AI decides": the Star team's product walkthrough
// (previously a video), rebuilt in HTML so every step is readable text. A PO
// arrives by email, the agent gathers context from eight sources, reads the
// order policy and onboarding packet, reasons about price, recommends an
// action, then lists harder scenarios it handles the same way.

const SCENES = [
  { id: 'intro', ms: 3800 },
  { id: 'intake', tab: 'PO intake', ms: 9500 },
  { id: 'context', tab: 'Gather context', ms: 9000 },
  { id: 'docs', tab: 'Read documents', ms: 9500 },
  { id: 'price', tab: 'Price & discounts', ms: 8500 },
  { id: 'decide', tab: 'Decide', ms: 10500 },
  { id: 'scenarios', tab: 'Scenarios', ms: 9000 },
  { id: 'outro', ms: 4200 },
];
const STARTS = SCENES.reduce((acc, s, i) => [...acc, i ? acc[i - 1] + SCENES[i - 1].ms : 0], []);
const TOTAL = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].ms;
const DECIDE = SCENES.findIndex((s) => s.id === 'decide');
const sceneAt = (ms) => {
  let i = 0;
  while (i < SCENES.length - 1 && ms >= STARTS[i + 1]) i += 1;
  return i;
};

const WIDE = { w: 1280, h: 720, max: 1 };
const NARROW = { w: 360, h: 870, max: 1.5 };

// Reveal delay, in ms after the scene opens.
const at = (ms) => ({ '--d': `${ms}ms` });

function Status({ tone }) {
  const icon = { ok: 'check', warn: 'alert', bad: 'x', info: 'info' }[tone];
  return <span className={`oad-st ${tone}`}><DemoIcon name={icon} /></span>;
}

function Pill({ tone, children }) {
  return <span className={`oad-pill ${tone}`}><Status tone={tone} />{children}</span>;
}

const EXTRACTED = [
  ['Customer', <>Apex Fabrication Inc. &rarr; <b>CUST-1042</b></>, 'Email domain', '99%'],
  ['PO number', '45821', 'PDF header', '99%'],
  ['Customer part', 'SS-4418', 'PDF line 1', '98%'],
  ['Description', '316L seamless tube, 2″ × 0.065″', 'PDF line 1', '97%'],
  ['Quantity', <>251 pcs × 20 ft = <b>5,020 ft</b></>, 'PDF line 1', '98%'],
  ['Requested price', <b>$14.82 / ft</b>, 'PDF line 1', '99%'],
  ['Need-by date', <b>Nov 15, 2026</b>, 'Email', '99%'],
  ['Freight terms', '“Same as last project” → look up', 'Email', 'lookup'],
  ['Documents', 'MTRs required with shipment', 'Email', '96%'],
];

const SOURCES = [
  ['tag', 'Product Mapping', <>SS-4418 &rarr; <b>T316L-200-065</b></>, '316L seamless, 2″ × 0.065″', 'ok', 'Mapped'],
  ['history', 'Contract History', <>Contract $14.82/ft <b>expired Sep 30</b></>, 'Current list price $16.40/ft', 'warn', 'Expired'],
  ['box', 'Inventory & Supply', <><b>51 pcs</b> on hand</>, <><b>200 pcs</b> inbound Oct 28</>, 'warn', 'Split ship'],
  ['card', 'Credit & Customer Master', 'Limit $250,000', <>Exposure after order <b>$287,000</b></>, 'bad', 'Over limit'],
  ['mail', 'Sales / Email Context', <>Rep agreed to <b>project pricing</b></>, 'in email thread, Oct 14', 'info', 'Promise'],
  ['scale', 'Order Policy Terms', 'Order Policy v4.2 · 14 rules', 'credit, freight, approvals', 'warn', '4 rules apply', true],
  ['userCheck', 'Customer Onboarding Docs', 'Agreement, tax-exempt cert,', 'quality & MTR reqs', 'warn', 'Cert expiring', true],
  ['percent', 'Discounts & Price Rules', 'Volume 2% ≥ 5,000 ft/order', 'Early pay 1% 10, Net 30', 'info', '2 eligible', true],
];
// Connector curves from each source card to the agent (scene coordinates).
const LINKS = [0, 1, 2, 3].flatMap((row) => {
  const y = 154 + row * 130;
  return [
    `M432 ${y} C 520 ${y}, 500 ${y < 347 ? 347 - 16 : 347 + 16}, 572 347`,
    `M848 ${y} C 760 ${y}, 780 ${y < 347 ? 347 - 16 : 347 + 16}, 708 347`,
  ];
});
const LINK_ORDER = [0, 2, 4, 6, 1, 3, 5, 7];

const POLICY = [
  ['3. Pricing', '§3.1', 'Project pricing not combinable with other discounts'],
  ['5. Credit', '§5.2', 'Orders over credit limit need Finance approval'],
  ['6. Freight', '§6.4', 'Free freight, prepaid, on orders > $50,000'],
  ['7. Approvals', '§7.1', 'Price >5% below list needs Sales Mgr approval'],
];
const PACKET = [
  // [section, [[ref, text, row in CLAUSES it feeds]]]
  ['Customer Agreement', [['§4', '2% volume discount on orders ≥ 5,000 ft', 4], ['§5', 'Payment terms 1% 10, Net 30', 5]]],
  ['Tax Exemption Certificate', [['Exp.', 'Valid through Oct 31, 2026', 6]]],
  ['Quality Requirements', [['QR-2', 'EN 10204 3.1 MTR per heat, DFARS compliant', 7]]],
];
const CLAUSES = [
  ['Policy §3.1', 'Project pricing can’t stack with other discounts', 'info', 'Pick the single best price'],
  ['Policy §5.2', 'Over-limit orders need Finance approval', 'bad', 'Route credit exception'],
  ['Policy §6.4', 'Free freight on orders > $50,000', 'ok', 'Freight = $0 (order $74.4K)'],
  ['Policy §7.1', '>5% below list needs Sales Mgr approval', 'warn', '$14.82 is 9.6% below list'],
  ['Agreement §4', '2% volume discount, ≥ 5,000 ft per order', 'info', 'Eligible: 5,020 ft'],
  ['Agreement §5', 'Payment terms 1% 10, Net 30', 'ok', 'Offer early-pay discount'],
  ['Tax cert', 'Exemption expires Oct 31, 2026', 'warn', 'Renew before 2nd invoice'],
  ['Quality QR-2', 'EN 10204 3.1 MTR per heat, DFARS', 'ok', 'Attach certs at shipment'],
];
const CLAUSE_MS = 700;

const PRICES = [
  ['Current list price', 'Price book, Oct 2026', '$16.40', '$82,328.00', 1, ''],
  ['List – 2% volume discount', 'Agreement §4 · 5,020 ft ≥ 5,000', '$16.07', '$80,681.44', 0.98, ''],
  ['Project pricing', 'Expired contract + rep’s email promise', '$14.82', '$74,396.40', 0.9, 'sel'],
  ['Project price + 2% stacked', 'Would be $14.52/ft', '$14.52', '$72,908.48', 0.88, 'blocked'],
];
const TOTALS = [
  ['Order value', '$74,396.40', '5,020 ft × $14.82', ''],
  ['Freight', '$0', 'Over $50K threshold (§6.4) · covers both split shipments', 'ok'],
  ['Early-pay offer', '−$743.96', '1% if paid within 10 days (Agreement §5)', 'ok'],
  ['Margin check', '17.9%', 'Above 15% policy floor at $14.82/ft', 'ok'],
];

const FINDINGS = [
  ['ok', 'Item mapped & valid', 'SS-4418 → T316L-200-065'],
  ['warn', 'Requested price is from an expired contract', 'Contract ended Sep 30'],
  ['ok', 'Full quantity feasible by Nov 15', '51 pcs now + 200 pcs after Oct 28'],
  ['bad', 'Order exceeds credit limit', '$287K exposure vs $250K limit'],
  ['info', 'Sales rep promised project pricing', 'Email thread, Oct 14'],
  ['info', '2% volume discount not applied', 'Can’t stack with project price (§3.1)'],
  ['ok', 'Free freight qualifies', 'Order > $50K (§6.4)'],
  ['warn', 'Tax-exempt certificate expires Oct 31', 'Onboarding packet'],
];
const ACTIONS = [
  <>Create sales order draft: 251 pcs × 20 ft at $14.82/ft = <b>$74,396.40</b></>,
  <>Split shipment: <b>51 pcs ship now</b>, 200 pcs after Oct 28 receipt — both before Nov 15</>,
  <>Request <b>Sales Manager</b> approval for project pricing (9.6% below list)</>,
  <>Route <b>$37K credit exception</b> to Finance; offer 1% 10 early-pay to reduce exposure</>,
  <>Ask buyer for a <b>renewed tax-exempt certificate</b> before the 2nd invoice</>,
  <>Attach <b>EN 10204 3.1 MTRs</b> per heat to each shipment</>,
  <><b>Hold release</b> until approvals complete; draft confirmation email for the rep</>,
];
const APPROVERS = [['Sales Manager', 'price approval'], ['Finance', 'credit exception'], ['Customer', 'tax certificate']];

const CASES = [
  ['swap', 'blue', 'Conflicting prices', 'PO says $14.20, the quote says $14.82, and email promises “last project pricing”.', 'Ranks sources by authority, shows the gap in $ and drafts a clarification to the buyer.', 'PO · quote · email · contract'],
  ['flame', 'red', 'Alloy & nickel surcharge', 'The monthly mill surcharge moved since the quote was issued.', 'Recalculates from the surcharge table and checks if the contract caps or fixes it.', 'Surcharge table · contract · quote'],
  ['layers', 'violet', 'Material substitution', '316L is short; dual-certified 316/316L is in stock.', 'Checks the customer spec and onboarding quality terms, then requests written approval.', 'Inventory · customer spec · QR docs'],
  ['copy', 'slate', 'Revised or duplicate PO', 'PO 45821 Rev 2 arrives with a new quantity and date.', 'Diffs it against the open order, updates lines and flags qty already shipped.', 'Open orders · PO revisions · shipments'],
  ['cycle', 'green', 'Blanket PO releases', 'Release #7 against an annual agreement.', 'Tracks consumed vs committed qty and applies tier pricing as thresholds are hit.', 'Blanket agreement · release history'],
  ['shield', 'teal', 'Compliance & certifications', 'DFARS, country of origin, EN 10204 3.1, PMI testing.', 'Matches heat numbers on MTRs to the PO and onboarding requirements before shipping.', 'MTRs · PO notes · onboarding QR'],
  ['card', 'crimson', 'Credit hold alternatives', 'Order would push the account over its limit.', 'Proposes a partial release within limit, prepayment or early-pay terms, and routes to Finance.', 'AR aging · credit policy · terms'],
  ['truck', 'orange', 'Multi-site sourcing & freight', 'Stock is split between Houston and Chicago.', 'Compares transfer vs direct ship, Incoterms and lead times; consolidates to hit free freight.', 'Stock by site · freight rates · §6.4'],
];

function SceneHead({ n, title, sub }) {
  return (
    <div className="oad-head rv">
      <h3><span className="oad-n">{n}</span>{title}</h3>
      <p>{sub}</p>
    </div>
  );
}

function Intro() {
  return (
    <div className="oad-hero">
      <img className="oad-logo rv" src="/home/img/favicon-star.png" alt="" width="96" height="96" loading="lazy" style={at(100)} />
      <span className="oad-badge rv" style={at(350)}><DemoIcon name="sparkle" />Agentic order automation</span>
      <p className="oad-big rv" style={at(550)}>From PO email to <span>an approved sales order</span></p>
      <p className="oad-lead rv" style={at(800)}>
        How the AI agent reads the PO, your order policies, customer onboarding documents and pricing rules — then
        recommends the best action, with every source cited.
      </p>
      <ul className="oad-chips">
        {[['mail', 'PO email'], ['history', 'Contracts'], ['box', 'Inventory'], ['card', 'Credit'], ['scale', 'Order policy'], ['userCheck', 'Onboarding docs'], ['percent', 'Discounts']].map(([icon, label], i) => (
          <li className="rv" style={at(1200 + i * 120)} key={label}><DemoIcon name={icon} />{label}</li>
        ))}
      </ul>
    </div>
  );
}

function Intake() {
  return (
    <>
      <SceneHead n={1} title="Customer PO arrives by email" sub="The agent reads the email body and the attached PDF, then extracts a structured order." />
      <div className="oad-mail rv" style={at(200)}>
        <div className="oad-from">
          <span className="oad-av">MR</span>
          <div><b>Mike Ross</b> &lt;purchasing@apexfab.com&gt;<span>to sales@yourco.com · Oct 15, 9:12 AM</span></div>
        </div>
        <p className="oad-subj">PO 45821 – 316L tube, need by Nov 15</p>
        <p>Hi Sarah,</p>
        <p>
          Please find attached PO 45821 for the 316L tube. Please use the{' '}
          <mark style={at(1300)}>same pricing and freight agreement as our last project</mark>. We need delivery{' '}
          <mark style={at(1700)}>before Nov 15</mark>. <mark style={at(2100)}>MTRs required with shipment.</mark>
        </p>
        <p>Thanks,<br />Mike – Apex Fabrication</p>
        <div className="oad-att">
          <span className="oad-pdf">PDF</span>
          <div><b>PO_45821.pdf</b><span>1 page · 84 KB</span></div>
          <i aria-hidden="true" />
        </div>
      </div>
      <span className="oad-ai rv" style={at(2500)}><DemoIcon name="sparkle" />AI extracts</span>
      <table className="oad-table">
        <thead className="rv" style={at(2700)}>
          <tr><th>Field</th><th>Extracted value</th><th>Source</th><th>Conf.</th></tr>
        </thead>
        <tbody>
          {EXTRACTED.map(([field, value, source, conf], i) => (
            <tr className="rv" style={at(2900 + i * 380)} key={field}>
              <td>{field}</td><td>{value}</td><td>{source}</td>
              <td><span className={`oad-conf${conf === 'lookup' ? ' warn' : ''}`}>{conf}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Context() {
  return (
    <>
      <SceneHead n={2} title="The agent gathers context from 8 sources" sub="Systems of record, documents and conversations — checked in parallel, not just the ERP." />
      <svg className="oad-links" viewBox="0 0 1280 660" aria-hidden="true">
        {LINKS.map((d, i) => {
          const order = LINK_ORDER.indexOf(i);
          return <path key={d} d={d} className="rv" style={at(900 + order * 750)} />;
        })}
      </svg>
      <div className="oad-hub rv" style={at(300)}>
        <span className="oad-orb"><DemoIcon name="sparkle" /><b>AI Agent</b></span>
        <small>Sources read</small>
        <span className="oad-dots">
          {SOURCES.map((s, i) => <i style={at(1400 + i * 750)} key={s[1]} />)}
        </span>
      </div>
      <ul className="oad-sources">
        {SOURCES.map(([icon, title, l1, l2, tone, pill, isNew], i) => (
          <li className={`oad-src rv s${i + 1}`} style={at(900 + i * 750)} key={title}>
            <span className="oad-ico"><DemoIcon name={icon} /></span>
            <b><small>0{i + 1}</small> {title}{isNew && <em>New</em>}</b>
            <span>{l1}</span>
            <span>{l2}</span>
            <Pill tone={tone}>{pill}</Pill>
          </li>
        ))}
      </ul>
    </>
  );
}

function Docs() {
  return (
    <>
      <SceneHead n={3} title="Reading policy terms & customer onboarding documents" sub="Every clause the agent relies on is extracted, cited and applied to this specific order." />
      <div className="oad-doc rv" style={at(200)}>
        <div className="oad-doc-h"><DemoIcon name="doc" /><b>Order_Policy_v4.2.pdf</b><span>Company policy · 12 pages</span></div>
        <div className="oad-doc-b">
          <i className="oad-ln" /><i className="oad-ln short" />
          {POLICY.map(([section, ref, text], i) => (
            <React.Fragment key={ref}>
              <b className="oad-sec">{section}</b>
              <p className="oad-clause rv" style={at(600 + i * CLAUSE_MS)}><span>{ref}</span>{text}</p>
              <i className="oad-ln" />
            </React.Fragment>
          ))}
          <i className="oad-scan" aria-hidden="true" />
        </div>
      </div>
      <div className="oad-doc two rv" style={at(350)}>
        <div className="oad-doc-h"><DemoIcon name="doc" /><b>Apex_Onboarding_Packet.pdf</b><span>Signed Mar 2025 · 4 documents</span></div>
        <div className="oad-doc-b">
          {PACKET.flatMap(([section, clauses]) => [
            <b className="oad-sec" key={section}>{section}</b>,
            <i className="oad-ln" key={`${section}-ln`} />,
            ...clauses.map(([ref, text, row]) => (
              <p className="oad-clause green rv" style={at(600 + row * CLAUSE_MS)} key={ref}><span>{ref}</span>{text}</p>
            )),
          ])}
          <i className="oad-scan late" aria-hidden="true" />
        </div>
      </div>
      <table className="oad-table oad-clauses">
        <thead className="rv" style={at(400)}>
          <tr><th>Extracted clause</th><th>How it applies to PO 45821</th></tr>
        </thead>
        <tbody>
          {CLAUSES.map(([ref, clause, tone, applies], i) => (
            <tr className="rv" style={at(800 + i * CLAUSE_MS)} key={ref}>
              <td><span className={`oad-ref${ref.startsWith('Policy') ? '' : ' green'}`}>{ref}</span><b>{clause}</b></td>
              <td><Status tone={tone} />{applies}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function Price() {
  return (
    <>
      <SceneHead n={4} title="Discount & price reasoning" sub="The agent compares every price the customer could be entitled to — and which ones policy allows." />
      <ul className="oad-prices">
        {PRICES.map(([label, note, price, total, width, kind], i) => (
          <li className={`oad-price rv ${kind}`} style={at(500 + i * 900)} key={label}>
            <div><b>{label}</b><span>{note}</span></div>
            <span className="oad-bar"><i style={{ '--w': width, ...at(800 + i * 900) }} />
              {kind === 'sel' && <em className="rv" style={at(1300 + i * 900)}><DemoIcon name="check" />Selected</em>}
              {kind === 'blocked' && <em className="rv" style={at(1300 + i * 900)}><DemoIcon name="x" />Blocked · Policy §3.1</em>}
            </span>
            <div className="oad-amt"><b>{price}</b><span>/ft · {total}</span></div>
          </li>
        ))}
      </ul>
      <p className="oad-why rv" style={at(4400)}>
        <DemoIcon name="sparkle" />
        <span><b>Why $14.82/ft:</b> it is the lowest price policy allows and honors the sales rep’s written promise. The 2%
        volume discount can’t be stacked (§3.1). Because it is 9.6% below list, Sales Manager approval is required (§7.1).</span>
      </p>
      <ul className="oad-totals">
        {TOTALS.map(([label, value, note, tone], i) => (
          <li className={`rv ${tone}`} style={at(1500 + i * 800)} key={label}><span>{label}</span><b>{value}</b><small>{note}</small></li>
        ))}
      </ul>
    </>
  );
}

function Decide() {
  return (
    <>
      <div className="oad-rec rv" style={at(200)}>
        <Status tone="ok" />
        <div><small>AI recommendation · PO 45821 · Apex Fabrication</small><h3>Create order <span>(with conditions)</span></h3></div>
        <span className="oad-confid">Confidence 94% · 11 sources cited</span>
      </div>
      <div className="oad-found">
        <p className="oad-label rv" style={at(500)}>What the agent found</p>
        <ul>
          {FINDINGS.map(([tone, title, note], i) => (
            <li className="rv" style={at(700 + i * 330)} key={title}><Status tone={tone} /><div><b>{title}</b><span>{note}</span></div></li>
          ))}
        </ul>
      </div>
      <div className="oad-acts">
        <p className="oad-label rv" style={at(3500)}>Recommended actions</p>
        <ol>
          {ACTIONS.map((text, i) => (
            <li className="rv" style={at(3700 + i * 520)} key={i}><span>{i + 1}</span><p>{text}</p></li>
          ))}
        </ol>
        <div className="oad-path rv" style={at(7600)}>
          <small>Approval path</small>
          {APPROVERS.map(([who, what]) => (
            <React.Fragment key={who}><span><b>{who}</b>{what}</span><DemoIcon name="arrow" /></React.Fragment>
          ))}
          <span className="oad-release"><b>Release order</b>to warehouse</span>
        </div>
      </div>
    </>
  );
}

function Scenarios() {
  return (
    <>
      <SceneHead n={6} title="More complex scenarios the agent can analyse" sub="Same pattern every time: read every source, apply policy, explain the decision, route exceptions to people." />
      <ul className="oad-cases">
        {CASES.map(([icon, tone, title, situation, does, reads], i) => (
          <li className={`oad-case rv ${tone}`} style={at(300 + i * 420)} key={title}>
            <b><span className="oad-ico"><DemoIcon name={icon} /></span>{title}</b>
            <small>Situation</small>
            <p>{situation}</p>
            <small className="does">Agent does</small>
            <p className="does">{does}</p>
            <span className="oad-reads"><small>Reads</small>{reads}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Outro() {
  return (
    <div className="oad-hero">
      <img className="oad-logo rv" src="/home/img/favicon-star.png" alt="" width="96" height="96" loading="lazy" style={at(100)} />
      <p className="oad-big rv" style={at(300)}>Every decision explained. <span>Every source cited.</span></p>
      <p className="oad-lead rv" style={at(700)}>The agent does the reading and reconciling. Your team approves the exceptions.</p>
      <ul className="oad-chips">
        {['PO intake', '8 data sources', 'Policy & onboarding docs', 'Discount logic', 'Approval routing'].map((label, i) => (
          <li className="rv" style={at(1100 + i * 120)} key={label}>{label}</li>
        ))}
      </ul>
    </div>
  );
}

const BODIES = { intro: Intro, intake: Intake, context: Context, docs: Docs, price: Price, decide: Decide, scenarios: Scenarios, outro: Outro };

export default function OrderDemo() {
  const wrapRef = useRef(null);
  const mode = useDemoStage(wrapRef, { wide: WIDE, narrow: NARROW, breakpoint: 760 });
  const clock = useDemoClock(wrapRef, { total: TOTAL, restAt: STARTS[DECIDE] + 200, derive: sceneAt });
  const scene = clock.view;
  const { seek, setPaused } = clock;
  const jump = useCallback((i) => { setPaused(true); seek(STARTS[i] + 1); }, [seek, setPaused]);

  return (
    <div className="sc-frame oad-frame">
      <div className="sc-bar">
        <i /><i /><i />
        <span>Order Automation &ndash; How the AI decides</span>
        {!clock.reduce && (
          <button
            className="sc-ctl"
            type="button"
            onClick={() => setPaused(!clock.paused)}
            aria-label={clock.paused ? 'Play the walkthrough' : 'Pause the walkthrough'}
          >
            <DemoIcon name={clock.paused ? 'play' : 'pause'} />
          </button>
        )}
      </div>
      <div className="scene-wrap oad-wrap" ref={wrapRef}>
        <div className={`oad ${mode}${clock.reduce ? ' reduce' : ''}`}>
          <div className="oad-top">
            <img src="/home/img/favicon-star.png" alt="" width="34" height="34" loading="lazy" />
            <b>Order Automation – How the AI decides</b>
            <div className="oad-tabs" role="group" aria-label="Walkthrough steps">
              {SCENES.map((s, i) => s.tab && (
                <button
                  key={s.id}
                  type="button"
                  className={scene === i ? 'on' : ''}
                  aria-pressed={scene === i}
                  aria-label={`${i} ${s.tab}`}
                  onClick={() => jump(i)}
                >
                  {i}<span> {s.tab}</span>
                </button>
              ))}
            </div>
          </div>
          {SCENES.map((s, i) => {
            const Body = BODIES[s.id];
            return (
              <div className={`oad-sc oad-sc-${s.id}${scene === i ? ' on' : ''}`} key={s.id}>
                <Body />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
