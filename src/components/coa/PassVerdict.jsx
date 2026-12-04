import React, { useEffect, useRef, useState } from 'react';
import useLoop from './useLoop';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// "A COA can say Pass and still fail your requirements", told by an
// illustration: the supplier's certificate gets its PASS stamp, Star's
// scanner sweeps it, each finding is flagged on the line it concerns and
// numbered beside the page, then
// PASS is struck and HOLD lands. QA's real questions turn over beside it.

// Where each finding sits on the certificate (viewBox y), in passFail.findings
// order: the missing EG test, the cited revision, the site, then DEG.
const FLAG_Y = [404, 128, 148, 356];
const H = 540;

function Questions({ questions }) {
  const reduce = usePrefersReducedMotion();
  const [q, setQ] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const timer = setTimeout(() => setQ((v) => (v + 1) % questions.length), 3400);
    return () => clearTimeout(timer);
  }, [q, reduce, questions.length]);
  return (
    <div className="pv-q">
      <p key={q} aria-live="polite">{questions[q]}</p>
      <div className="pv-q-dots" role="tablist" aria-label="Questions">
        {questions.map((x, i) => (
          <button key={x} type="button" role="tab" aria-selected={i === q} aria-label={`Question ${i + 1}`} onClick={() => setQ(i)} />
        ))}
      </div>
    </div>
  );
}

// The supplier's certificate, drawn. Text inside is illustration only.
function Certificate({ supplier, flags, held }) {
  const row = (y, test, limit, result, cls = '') => (
    <g className={cls}>
      <text x="34" y={y} className="pv-t">{test}</text>
      <text x="196" y={y} className="pv-t is-mute">{limit}</text>
      <text x="366" y={y} className="pv-t is-val" textAnchor="end">{result}</text>
      <line x1="34" x2="366" y1={y + 10} y2={y + 10} className="pv-rule" />
    </g>
  );
  return (
    <svg viewBox={`0 0 400 ${H}`} className="pv-cert" aria-hidden="true">
      <rect x="0" y="0" width="400" height={H} rx="8" className="pv-paper" />
      {/* letterhead */}
      <circle cx="46" cy="44" r="14" className="pv-logo" />
      <path d="M40 44l4-7h8l4 7-4 7h-8z" className="pv-logo-mark" />
      <text x="70" y="41" className="pv-t is-strong">{supplier.name}</text>
      <rect x="70" y="49" width="120" height="4" rx="2" className="pv-bar" />
      <text x="200" y="90" textAnchor="middle" className="pv-title">CERTIFICATE OF ANALYSIS</text>
      {/* product details */}
      {[['Product', supplier.material, 108], ['Specification', 'PG-USP-004 Rev. 11', 128], ['Manufacturing site', 'Site B', 148], ['Lot', supplier.lot, 168]].map(([k, v, y]) => (
        <g key={k}>
          <text x="34" y={y} className="pv-t is-mute">{k}</text>
          <text x="150" y={y} className="pv-t">{v}</text>
        </g>
      ))}
      {/* results table */}
      <rect x="26" y="196" width="348" height="24" rx="4" className="pv-th" />
      <text x="34" y="212" className="pv-t is-th">TEST</text>
      <text x="196" y="212" className="pv-t is-th">LIMIT</text>
      <text x="366" y="212" className="pv-t is-th" textAnchor="end">RESULT</text>
      {row(244, 'Appearance', 'Clear, colorless', 'Conforms')}
      {row(272, 'Identification (IR)', 'Conforms', 'Conforms')}
      {row(300, 'Assay (GC)', 'min 99.5%', '99.8%')}
      {row(328, 'Water (KF)', 'max 0.10%', '0.020%')}
      {row(356, 'Diethylene glycol', 'max 0.10%', '0.07%')}
      {row(384, 'Residue on ignition', 'max 0.007%', '0.002%')}
      {/* the test that should be here */}
      <g className={`pv-ghost${flags > 0 ? ' is-in' : ''}`}>
        <rect x="26" y="392" width="348" height="22" rx="4" />
        <text x="34" y="407" className="pv-t">Ethylene glycol (EG)</text>
        <text x="366" y="407" textAnchor="end" className="pv-t">not tested</text>
      </g>
      {/* sign-off */}
      <path d="M40 470c14-16 22 4 34-6s14-12 22 0 18 2 26-8" className="pv-sign" />
      <rect x="34" y="484" width="92" height="4" rx="2" className="pv-bar" />
      <text x="34" y="504" className="pv-t is-mute">Quality assurance</text>

      {/* flags pinned on the lines they concern */}
      {FLAG_Y.map((y, i) => (
        <g key={y} className={`pv-flag is-${i === 3 ? 'warn' : 'bad'}${flags > i ? ' is-in' : ''}`}>
          <rect x="22" y={y - 14} width="356" height="20" rx="5" />
          <circle cx="392" cy={y - 4} r="11" />
          <text x="392" y={y} textAnchor="middle">{i + 1}</text>
        </g>
      ))}

      {/* stamps */}
      <g className={`pv-stamp-pass${held ? ' is-struck' : ''}`}><g transform="rotate(-14 300 470)">
        <circle cx="300" cy="470" r="44" />
        <circle cx="300" cy="470" r="37" className="is-inner" />
        <text x="300" y="478" textAnchor="middle">PASS</text>
        <line x1="248" y1="470" x2="352" y2="470" className="pv-strike" />
      </g></g>
    </svg>
  );
}

export default function PassVerdict({ passFail }) {
  const ref = useRef(null);
  const { supplier, findings } = passFail;
  // 1 PASS lands, 2 Star scans, 3.. each finding, last: HOLD
  const total = 2 + findings.length + 1;
  const [n] = useLoop(ref, total, { gaps: [1100, 1900, ...findings.map(() => 750), 5200], hold: 5200, threshold: 0.3 });
  const flags = Math.max(0, Math.min(findings.length, n - 2));
  const held = n >= total;

  return (
    <section className="sec pv-sec" id="pass-fail">
      <div className="wrap pv">
        <div className="pv-copy">
          <h2 className="statement">{passFail.heading[0]} <span>{passFail.heading[1]}</span></h2>
          <p className="pv-intro">{passFail.intro}</p>
          <Questions questions={passFail.questions} />
        </div>

        <div className="pv-stage" ref={ref}>
          <div className={`pv-doc${n >= 1 ? ' is-passed' : ''}${n === 2 ? ' is-scanning' : ''}`}>
            <div className="pv-sheet">
              <span className="pv-doc-back" aria-hidden="true" />
              <Certificate supplier={supplier} flags={flags} held={held} />
              <span className="pv-scan" aria-hidden="true" />
              <span className={`pv-hold${held ? ' is-in' : ''}`} role="status">Hold for QA review</span>
            </div>
            <ol className="pv-notes">
              {findings.map(([kind, label, text], i) => (
                <li key={label} className={`is-${kind}${flags > i ? ' is-in' : ''}`}>
                  <span>{i + 1}</span>
                  <div><b>{label}</b><small>{text}</small></div>
                </li>
              ))}
            </ol>
          </div>
          <p className={`pv-close${held ? ' is-in' : ''}`}>{passFail.close}</p>
        </div>
      </div>
    </section>
  );
}
