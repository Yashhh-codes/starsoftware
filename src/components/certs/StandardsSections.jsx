import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The MTR page's compliance sections (Website 2026 deck, slides 15 to 18):
// the opening question with a live check and EN 10204 as a ladder of
// inspection-document types. The standards section is in CertStandards.jsx.

const Ext = () => (
  <svg className="sd-ext" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 3.5H3.5v9h9V10M9 3h4v4M13 3L7.5 8.5" />
  </svg>
);

// Plays steps 0..n while on screen, holds, then starts again.
function useLoop(ref, steps, { step = 650, hold = 2600 } = {}) {
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [n, setN] = useState(reduce ? steps : 0);
  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const timer = setTimeout(() => setN((v) => (v >= steps ? 0 : v + 1)), n >= steps ? hold : n === 0 ? 400 : step);
    return () => clearTimeout(timer);
  }, [n, steps, step, hold, reduce, onScreen]);
  return n;
}

/* ---------- the opening question, with a live check ---------- */
const CHECKS = [
  ['ASTM A6/A6M', 'Grade, chemistry and marking', 'ok'],
  ['ASTM A370', 'Yield, tensile, elongation present', 'ok'],
  ['Customer PO', 'Impact test at −46 °C', 'warn'],
  ['ISO 9001 8.5.2', 'Heat traced to receipt', 'ok'],
  ['EN 10204', 'Type 3.1 supplied, 3.2 ordered', 'warn'],
];

function ComplianceCheck() {
  const ref = useRef(null);
  const n = useLoop(ref, CHECKS.length + 1);
  const flagged = CHECKS.slice(0, Math.min(n, CHECKS.length)).filter((c) => c[2] === 'warn').length;
  return (
    <div className="ci-art" ref={ref} role="img" aria-label="An MTR checked against ASTM A6, ASTM A370, the customer PO, ISO 9001 and EN 10204, with two items flagged for review">
      <ul className="ci-checks" aria-hidden="true">
        {CHECKS.map(([code, text, kind], i) => (
          <li key={code} className={`is-${kind}${n > i ? ' is-in' : ''}`}>
            <span className="ci-ic"><Icon name={kind === 'ok' ? 'check' : 'alert'} /></span>
            <div><b>{code}</b><small>{text}</small></div>
          </li>
        ))}
      </ul>
      <p className={`ci-result${n > CHECKS.length ? ' is-in' : ''}`} aria-hidden="true">
        <Icon name="alert" />{flagged} items flagged before the material moves
      </p>
    </div>
  );
}

export function ComplianceIntro({ intro }) {
  const [lead, rest] = intro.question.split('. ');
  const [before, after] = rest.split('prove');
  return (
    <section className="sec ci-sec" id="compliance">
      <div className="wrap">
        <p className="oa-k ci-k"><i aria-hidden="true" />{intro.heading}</p>
        <h2 className="ci-big">
          {lead}. <span>{before}<em>prove</em>{after}</span>
        </h2>
        <div className="ci-grid">
          <p className="ci-p">{intro.text}</p>
          <ComplianceCheck />
        </div>
      </div>
    </section>
  );
}

/* ---------- EN 10204: a ladder of inspection documents ---------- */
const RUNG_NAMES = ['Declaration of compliance', 'Test report', 'Inspection certificate', 'Inspection certificate, third party'];

export function En10204Section({ en }) {
  const ref = useRef(null);
  const n = useLoop(ref, 7, { step: 520, hold: 3400 });
  return (
    <section className="sec en-sec" id="en10204">
      <div className="wrap">
        <div className="en-head">
          <p className="oa-k"><i aria-hidden="true" />{en.kicker}</p>
          <h2 className="en-h">{en.heading}</h2>
          <p className="en-lead">{en.lead}</p>
        </div>

        <div className="en-ladder" ref={ref}>
          {en.types.map(([t, d], i) => (
            <div className={`en-rung${n > i ? ' is-in' : ''}${t === '3.2' ? ' is-ordered' : ''}${t === '3.1' ? ' is-supplied' : ''}`} key={t} style={{ '--i': i }}>
              {t === '3.2' && <span className={`en-tag is-po${n > 4 ? ' is-in' : ''}`}><Icon name="doc" />PO requires</span>}
              {t === '3.1' && <span className={`en-tag is-sup${n > 5 ? ' is-in' : ''}`}><Icon name="upload" />Supplier sent</span>}
              <b className="en-t">{t}</b>
              <p className="en-name">{RUNG_NAMES[i]}</p>
              <p className="en-d">{d}</p>
              <span className="en-bar" aria-hidden="true"><i style={{ width: `${(i + 1) * 25}%` }} /></span>
            </div>
          ))}
          <div className={`en-flag${n > 6 ? ' is-in' : ''}`} role="status">
            <span><Icon name="alert" /></span>
            <div><b>Certificate type mismatch</b><small>3.1 supplied where the order needs 3.2. Correct chemistry doesn&rsquo;t fix the wrong document. Held for QA.</small></div>
          </div>
          <p className="en-axis" aria-hidden="true"><span>Less independent assurance</span><span>More independent assurance</span></p>
        </div>

        <div className="en-foot">
          <div><h4>How Star helps</h4><p>{en.how}</p></div>
          <div><h4>Why this matters</h4><p>{en.why}</p></div>
          <div>
            <p className="sd-note">{en.note}</p>
            <a className="sd-verify" href={en.link[1]} target="_blank" rel="noopener noreferrer">Source: {en.link[0]}<Ext /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
