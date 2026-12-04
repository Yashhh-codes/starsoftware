import React from 'react';
import { Head, useTabs } from './parts';

// Remittance formats: the eight formats as a picker. The chosen one shows
// a large drawn specimen of the format itself (an email, a PDF page, a
// spreadsheet, EDI segments, an ACH addenda record, a cheque, a bank
// statement, a portal download) with its description.
function Specimen({ i }) {
  switch (i) {
    case 0: return (
      <div className="sp sp-mail"><i className="sp-bar w40" /><i className="sp-bar w70" /><i className="sp-gap" /><i className="sp-bar w90" /><i className="sp-bar w80" /><i className="sp-bar w50" /></div>
    );
    case 1: return (
      <div className="sp sp-pdf"><span className="sp-page"><i className="sp-bar w60" /><i className="sp-bar w90" /><i className="sp-bar w80" /><i className="sp-img" /></span><span className="sp-page sp-photo" /></div>
    );
    case 2: return (
      <div className="sp sp-grid">{Array.from({ length: 15 }, (_, k) => <i key={k} className={k < 3 ? 'is-h' : k % 3 === 2 ? 'is-n' : undefined} />)}</div>
    );
    case 3: return (
      <div className="sp sp-edi">{[5, 3, 4, 6, 3].map((n, r) => <p key={r}>{Array.from({ length: n }, (_, k) => <i key={k} style={{ width: 10 + ((r * 7 + k * 5) % 4) * 6 }} />)}</p>)}</div>
    );
    case 4: return (
      <div className="sp sp-ach"><span className="sp-bank" /><span className="sp-flow"><i /><i /><i /></span><span className="sp-addenda"><i className="sp-bar w90" /><i className="sp-bar w60" /></span></div>
    );
    case 5: return (
      <div className="sp sp-cheque"><i className="sp-bar w40" /><i className="sp-amt" /><i className="sp-line" /><i className="sp-sign" /></div>
    );
    case 6: return (
      <div className="sp sp-stmt">{[0, 1, 2, 3].map((r) => <p key={r}><i className="sp-bar w50" /><i className={`sp-num${r === 1 ? ' is-in' : ''}`} /></p>)}</div>
    );
    default: return (
      <div className="sp sp-portal"><span className="sp-chrome"><i /><i /><i /></span><i className="sp-bar w70" /><i className="sp-bar w50" /><span className="sp-dl" /></div>
    );
  }
}

export default function CaFormats({ formats }) {
  const t = useTabs(formats.items.length, 'ca-fmt');
  const [title, text] = formats.items[t.on];
  return (
    <section className="sec ca-formats" id="formats">
      <div className="wrap">
        <Head kicker={formats.kicker} heading={formats.heading} lede={formats.lede} className="is-center" />
        <div className="ca-fmt">
          <div className="ca-fmt-list" role="tablist" aria-label={formats.kicker}>
            {formats.items.map(([x], i) => <button key={x} {...t.tab(i)}>{x}</button>)}
          </div>
          <div className="ca-fmt-panel" {...t.panel} key={t.on}>
            <div className="ca-spec" aria-hidden="true"><Specimen i={t.on} /></div>
            <div className="ca-fmt-copy">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
