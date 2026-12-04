import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView } from '../../hooks/useHomeMotion';
import { Statement } from './CertSections';
import { keepIds } from '../../utils/keepIds';

/* ---------- "A COA can say Pass and still fail" ---------- */
// The supplier's certificate, stamped as passing, and what Star finds when it
// checks the same COA against your own specification.
export function CoaPassFail({ passFail }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3, once: true });
  const { supplier, findings } = passFail;
  return (
    <section className="sec" id="pass-fail">
      <div className="wrap pf-grid">
        <div>
          <Statement text={passFail.heading} />
          <p className="pf-intro">{passFail.intro}</p>
          <ul className="pf-qs">
            {passFail.questions.map((q) => <li key={q}><Icon name="chat" />{q}</li>)}
          </ul>
          <p className="pf-close">{passFail.close}</p>
        </div>

        <div className={`pf-art${onScreen ? ' is-in' : ''}`} ref={ref}>
          <div className="pf-coa">
            <p className="pf-k">Supplier COA</p>
            <b>{supplier.material}</b>
            <small>{supplier.name} · Lot {keepIds(supplier.lot)}</small>
            <div className="pf-lines" aria-hidden="true">{[88, 72, 80, 64, 76].map((w) => <i key={w} style={{ width: `${w}%` }} />)}</div>
            <span className="pf-stamp"><Icon name="check" />Pass</span>
          </div>
          <div className="pf-star">
            <p className="pf-k"><span className="mh-bot"><i />Star AI</span>Checked against your spec</p>
            <ul>
              {findings.map(([kind, label, text], i) => (
                <li key={label} className={`is-${kind}`} style={{ transitionDelay: `${0.5 + i * 0.25}s` }}>
                  <span><Icon name={kind === 'x' ? 'x' : 'alert'} /></span>
                  <div><b>{label}</b><small>{text}</small></div>
                </li>
              ))}
            </ul>
            <p className="pf-result" style={{ transitionDelay: `${0.6 + findings.length * 0.25}s` }}>
              <Icon name="alert" />Hold for QA review
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- compliance by industry ---------- */
// The regulations behind one industry tab (slides 31 to 33): what's
// required, how Star helps, why it matters, and the official source.
function RegList({ reg }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="rg">
      <div className="rg-intro">
        <h4>{reg.headline}</h4>
        <p>{reg.lead}</p>
      </div>
      <div className="rg-list">
        {reg.regs.map((r, i) => (
          <div className={`rg-item${open === i ? ' is-open' : ''}`} key={r.code + r.title}>
            <button type="button" className="rg-head" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span className="sd-code">{r.code}</span>
              <span className="rg-title">{r.title}</span>
              {r.tag && <em className="rg-tag">{r.tag}</em>}
              <Icon name="plus" />
            </button>
            {open === i && (
              <div className="rg-body">
                <dl>
                  <div><dt>What is required</dt><dd>{r.what}</dd></div>
                  <div className="is-star"><dt><span className="mh-bot"><i />Star</span>How Star helps</dt><dd>{r.how}</dd></div>
                  <div><dt>Why it matters</dt><dd>{r.why}</dd></div>
                </dl>
                <a className="sd-verify" href={r.link[1]} target="_blank" rel="noopener noreferrer">
                  {r.link[0]}
                  <svg className="sd-ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3.5H3.5v9h9V10M9 3h4v4M13 3L7.5 8.5" /></svg>
                  <small>{r.link[2]}</small>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
      {reg.note && <p className="sd-note">{reg.note}</p>}
    </div>
  );
}

// `regs` (optional): regulation detail per tab, matched by tab name.
export function CoaCompliance({ compliance, regs = [] }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef(null);
  const { items } = compliance;
  const ind = items[active];
  const onKeyDown = (event, i) => {
    const next = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!next) return;
    event.preventDefault();
    const to = (i + next + items.length) % items.length;
    setActive(to);
    tabsRef.current.children[to].focus();
  };
  return (
    <section className="sec sec-soft" id="industries">
      <div className="wrap">
        <Statement text={compliance.heading} />
        <div className="mi-tabs" role="tablist" aria-label="Industries" ref={tabsRef}>
          {items.map((x, i) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              id={`coa-ind-${i}`}
              aria-selected={i === active}
              aria-controls="coa-ind-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              {x.icon && <svg viewBox="0 0 24 24" aria-hidden="true">{x.icon}</svg>}
              {x.name}
            </button>
          ))}
        </div>

        <div className={`cc-panel${ind.refs ? '' : ' no-refs'}`} id="coa-ind-panel" role="tabpanel" aria-labelledby={`coa-ind-${active}`} key={ind.name}>
          <div className="cc-copy">
            {ind.photo && <div className="cc-photo"><img src={ind.photo} alt="" loading="lazy" /><span>{ind.name}</span></div>}
            <h3>{ind.title}</h3>
            <p>{ind.text}</p>
          </div>
          <div className="cc-coa">
            <div className="cc-coa-h">
              <b>Certificate of analysis</b>
              <span><Icon name="check" />Verified</span>
            </div>
            <dl>
              <div><dt>Product</dt><dd>{ind.coa.product}</dd></div>
              <div><dt>Batch</dt><dd>{ind.coa.batch}</dd></div>
              <div><dt>Supplier</dt><dd>{ind.coa.supplier}</dd></div>
            </dl>
            <div className="cc-table" role="table" aria-label={`${ind.coa.product} test results`}>
              <div className="cc-tr cc-th" role="row">
                <span role="columnheader">Test</span><span role="columnheader">Specification</span><span role="columnheader">Result</span><span role="columnheader">Status</span>
              </div>
              {ind.coa.rows.map(([test, spec, result]) => (
                <div className="cc-tr" role="row" key={test}>
                  <span role="cell">{test}</span><span role="cell">{spec}</span><b role="cell">{result}</b><em role="cell">Pass</em>
                </div>
              ))}
            </div>
          </div>
          {ind.refs && (
            <div className="cc-refs">
              <p><Icon name="book" />Key compliance references</p>
              <ul>{ind.refs.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
          )}
          {regs.find((r) => r.name === ind.name) && <RegList reg={regs.find((r) => r.name === ind.name)} key={ind.name} />}
        </div>

        <ol className="cc-steps">
          {compliance.steps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}
        </ol>

        <div className="cc-helps">
          {compliance.helps.map(([icon, title, text]) => (
            <div key={title}>
              <span className="ico"><Icon name={icon} /></span>
              <b>{title}</b>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <div className="cc-risk">
          <p><Icon name="alert" />{compliance.risk[0]} <b>{compliance.risk[1]}</b></p>
          <small>{compliance.disclaimer}</small>
        </div>
      </div>
    </section>
  );
}
