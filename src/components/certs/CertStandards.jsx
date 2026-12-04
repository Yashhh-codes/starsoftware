import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import './CertStandards.css';

// The standards section of the MTR page and the regulations section of the
// COA page, in one calm layout shared by the live pages and their previews
// (client request, Nov 17): industry tabs with the name only, the selected
// industry's standards as plain chips, a certificate with three or four key
// fields marked, and a short panel beside it.

// The first sentence of a longer text, for the one-line panel rows.
const firstSentence = (text) => {
  const m = text.match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : text;
};

// "ISO 9001:2015 · 8.4", "ISO 13485:2016 · 7.4.1 to 7.4.3": the clauses tell
// apart several items under one code.
const regLabel = (r) => {
  const m = r.title.match(/^Clauses? ([\d.]+(?: (?:to|and) [\d.]+)?)/);
  return m ? `${r.code} · ${m[1]}` : r.code;
};

function useTabs(count, id) {
  const [pick, setPick] = useState(0);
  const listRef = useRef(null);
  const onKeyDown = (event, i) => {
    const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: count - 1 };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const to = (keys[event.key] + count) % count;
    setPick(to);
    const tab = listRef.current.children[to];
    tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  const tabProps = (i) => ({
    type: 'button',
    role: 'tab',
    id: `${id}-tab-${i}`,
    'aria-controls': `${id}-panel`,
    'aria-selected': i === pick,
    tabIndex: i === pick ? 0 : -1,
    onClick: () => setPick(i),
    onKeyDown: (event) => onKeyDown(event, i),
  });
  const panelProps = { role: 'tabpanel', id: `${id}-panel`, 'aria-labelledby': `${id}-tab-${pick}` };
  return { pick, listRef, tabProps, panelProps };
}

function Chips({ label, items }) {
  if (!items.length) return null;
  return (
    <ul className="cst-chips" aria-label={label}>
      {items.map((x) => <li key={x}>{x}</li>)}
    </ul>
  );
}

// A certificate field. `mark` is 'ok' or 'flag' for the few highlighted ones.
function Field({ label, mark, markLabel, children }) {
  return (
    <div className={`cst-f${mark ? ` is-${mark}` : ''}`}>
      <span className="cst-fl">{label}</span>
      <div className="cst-fv">{children}</div>
      {mark && (
        <span className="cst-mark">
          <Icon name={mark === 'flag' ? 'alert' : 'check'} />
          <span className="cst-sr">{markLabel}</span>
        </span>
      )}
    </div>
  );
}

/* ---------- MTR: standards on a mill certificate ---------- */
const CHEM = [['C', '0.21'], ['Mn', '1.05'], ['P', '0.010'], ['S', '0.003'], ['Si', '0.28']];
const MECH = [['Yield', '47.5 ksi'], ['Tensile', '79.0 ksi'], ['Elong.', '24%']];

function MillCert() {
  return (
    <div className="cst-cert" role="group" aria-label="Sample mill test report: grade, heat number and mechanical values checked; supplementary requirements flagged">
      <div className="cst-cert-top">
        <div><b>Northfield Steel Mill</b><small>Plate mill · Unit 2</small></div>
        <span className="cst-type">Inspection certificate<br /><em>EN 10204 · 3.1</em></span>
      </div>
      <Field label="Specification"><b>ASTM A6/A6M · ASTM A516/A516M</b></Field>
      <Field label="Grade and marking" mark="ok" markLabel="Checked"><b>A516 Gr. 70 · stencil NSM 24A8871</b></Field>
      <Field label="Heat and traceability" mark="ok" markLabel="Checked"><b>Heat 24A8871 · PO 44-1180 · Lot 3</b></Field>
      <Field label="Chemical composition (%)">
        <div className="cst-grid">{CHEM.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
      </Field>
      <Field label="Mechanical properties" mark="ok" markLabel="Checked">
        <div className="cst-grid is-3">{MECH.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}</div>
      </Field>
      <Field label="Supplementary requirements" mark="flag" markLabel="Flagged">
        <b>Charpy at −46 °C: <s>not reported</s></b>
      </Field>
    </div>
  );
}

export function MtrStandards({ sectors, segments }) {
  const { pick, listRef, tabProps, panelProps } = useTabs(sectors.length, 'cst-mtr');
  const sector = sectors[pick];
  const seg = segments[sector.segment];
  const points = sector.helps.split(', ');

  return (
    <section className="sec sec-soft cst-sec" id="standards">
      <div className="wrap">
        <h2 className="statement">The standards your customers actually care about.</h2>
        <div className="cst-tabs" role="tablist" aria-label="Industry" ref={listRef}>
          {sectors.map((r, i) => <button key={r.sector} {...tabProps(i)}>{r.sector}</button>)}
        </div>
        <div className="cst-body" key={pick} {...panelProps}>
          <MillCert />
          <div className="cst-side">
            <Chips label="Standards" items={sector.standards.split(', ')} />
            <h3>{seg.headline}</h3>
            <ul className="cst-points">
              {points.map((x) => <li key={x}><Icon name="check" />{x.charAt(0).toUpperCase() + x.slice(1)}</li>)}
            </ul>
            {sector.page && <a className="link cst-link" href={sector.page[1]}>{sector.page[0]}<Icon name="arr" /></a>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- COA: regulations on a certificate of analysis ---------- */
// The certificate shows supplier, batch and four results; up to two
// regulations that govern those fields are called out on it.
const CALLOUT_FIELDS = ['supplier', 'product', 'results'];

function AnalysisCert({ coa, callouts, active, onSelect }) {
  const callout = (field) => {
    const i = callouts.findIndex((r) => r.pin === field);
    if (i < 0) return null;
    const r = callouts[i];
    return (
      <button type="button" className={`cst-call${i === active ? ' is-on' : ''}`} aria-pressed={i === active} onClick={() => onSelect(i)}>
        {regLabel(r)}
      </button>
    );
  };
  const marked = (field) => (callouts.some((r) => r.pin === field) ? ' is-ok' : '');
  return (
    <div className="cst-cert" role="group" aria-label={`Sample certificate of analysis from ${coa.supplier}`}>
      <div className="cst-cert-top">
        <div><b>Certificate of analysis</b><small>Supplier quality release</small></div>
      </div>
      <div className={`cst-f${marked('supplier')}`}>
        <span className="cst-fl">Supplier</span>
        <div className="cst-fv"><b>{coa.supplier}</b></div>
        {callout('supplier')}
      </div>
      <div className={`cst-f${marked('product')}`}>
        <span className="cst-fl">Product and batch</span>
        <div className="cst-fv"><b>{coa.product} · Batch {coa.batch}</b></div>
        {callout('product')}
      </div>
      <div className={`cst-f${marked('results')}`}>
        <span className="cst-fl">Test results</span>
        <table className="cst-results">
          <thead><tr><th scope="col">Test</th><th scope="col">Specification</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {coa.rows.slice(0, 4).map(([test, spec, result]) => (
              <tr key={test}><th scope="row">{test}</th><td>{spec}</td><td>{result}</td></tr>
            ))}
          </tbody>
        </table>
        {callout('results')}
      </div>
    </div>
  );
}

function CoaStage({ ind, reg }) {
  const callouts = reg ? reg.regs.filter((r) => CALLOUT_FIELDS.includes(r.pin)).slice(0, 2) : [];
  const [active, setActive] = useState(0);
  const r = callouts[active];
  return (
    <>
      <AnalysisCert coa={ind.coa} callouts={callouts} active={active} onSelect={setActive} />
      <div className="cst-side">
        <Chips label="Regulations" items={reg ? reg.regs.map(regLabel) : []} />
        <h3>{reg ? reg.headline : ind.title}</h3>
        {r ? (
          <dl className="cst-reg">
            <div><dt>Regulation</dt><dd><b>{regLabel(r)}</b> · {r.title}</dd></div>
            <div><dt>What is required</dt><dd>{firstSentence(r.what)}</dd></div>
            <div><dt>How Star helps</dt><dd>{firstSentence(r.how)}</dd></div>
          </dl>
        ) : (
          <ul className="cst-points"><li><Icon name="check" />{ind.text}</li></ul>
        )}
        {reg && reg.note && <p className="cst-note">{reg.note}</p>}
        <div className="cst-links">
          {r && (
            <a className="cst-src" href={r.link[1]} target="_blank" rel="noopener noreferrer">
              {r.link[0]}<span className="cst-sr"> (opens {r.link[2]} in a new tab)</span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3.5H3.5v9h9V10M9 3h4v4M13 3L7.5 8.5" /></svg>
            </a>
          )}
          {ind.page && <a className="link cst-link" href={ind.page[1]}>{ind.page[0]}<Icon name="arr" /></a>}
        </div>
      </div>
    </>
  );
}

export function CoaRegulations({ intro, industries, regs, children }) {
  const { pick, listRef, tabProps, panelProps } = useTabs(industries.length, 'cst-coa');
  const ind = industries[pick];
  const reg = regs.find((r) => r.name === ind.name);
  return (
    <section className="sec sec-soft cst-sec" id="regulations">
      <div className="wrap">
        <p className="cst-k">{intro.heading}</p>
        <h2 className="statement">{firstSentence(intro.text[0])}</h2>
        <div className="cst-tabs" role="tablist" aria-label="Industry" ref={listRef}>
          {industries.map((x, i) => <button key={x.name} {...tabProps(i)}>{x.name}</button>)}
        </div>
        <div className="cst-body" key={pick} {...panelProps}>
          <CoaStage ind={ind} reg={reg} />
        </div>
        {children}
      </div>
    </section>
  );
}
