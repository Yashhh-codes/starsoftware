import React from 'react';
import Icon from '../home/Icon';
import { Head, useTabs } from './parts';

// The quick answer, and beside it a mill certificate drawn as the bot sees
// it. The four takeaways are the controls: each one shows its own moment
// on the certificate (fields read, a value failing, the heat traced, the
// approval kept for the auditor).

const ROWS = [
  ['C', '0.21', '≤ 0.30'],
  ['Mn', '0.92', '0.29–1.06'],
  ['Yield', '34.1 ksi', '≥ 36'],
  ['Tensile', '62 ksi', '58–80'],
  ['Elong.', '27%', '≥ 22'],
];

function Cert({ on }) {
  return (
    <div className={`qc-cert is-s${on}`} aria-hidden="true">
      <div className="qc-cert-sheet">
        <p className="qc-cert-h"><b>MILL TEST REPORT</b><span>Heat K71542 · A36</span></p>
        <ul>
          {ROWS.map(([k, v, lim], i) => (
            <li key={k} className={i === 2 ? 'is-fail' : undefined} style={{ '--i': i }}>
              <span>{k}</span><b>{v}</b><em>{lim}</em>
              <i>{i === 2 ? <Icon name="x" /> : <Icon name="check" />}</i>
            </li>
          ))}
        </ul>
        <p className="qc-cert-count"><b>100+</b> fields</p>
        <span className="qc-cert-stamp">ON HOLD</span>
        <p className="qc-cert-audit"><Icon name="user" />Approved · QA · 09:42</p>
      </div>
      <ul className="qc-cert-trace">
        <li>Receipt RCV 55190</li>
        <li>3 bins</li>
        <li>SO 44812 · 44830 · 44877</li>
      </ul>
    </div>
  );
}

export default function QcWhat({ what }) {
  const t = useTabs(what.takeaways.length, 'qc-what');
  return (
    <section className="sec qc-what" id="what">
      <div className="wrap qc-what-grid">
        <div>
          <Head kicker={what.kicker} heading={what.heading} lede={what.text} />
          <p className="qc-answer"><b>{what.answerLabel}</b> {what.answer}</p>
        </div>
        <div className="qc-what-vis">
          <div className="qc-what-panel" {...t.panel} tabIndex={-1}>
            <Cert on={t.on} />
            <p className="sr-only">{what.takeaways[t.on]}</p>
          </div>
          <div className="qc-take" role="tablist" aria-label="Takeaways" aria-orientation="vertical">
            {what.takeaways.map((x, i) => (
              <button key={x} {...t.tab(i)}><i>{i + 1}</i>{x}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
