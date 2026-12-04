import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The opening compliance question, told as the shipment and its proof: the
// steel on the dock, with the certificate's checks running over it, one
// standard at a time, until two items are flagged before the material
// moves. Loops while on screen.

const CHECKS = [
  ['ASTM A6/A6M', 'Grade, chemistry and marking', 'ok'],
  ['ASTM A370', 'Yield, tensile, elongation present', 'ok'],
  ['Customer PO', 'Impact test at −46 °C', 'warn'],
  ['ISO 9001 8.5.2', 'Heat traced to receipt', 'ok'],
  ['EN 10204', 'Type 3.1 supplied, 3.2 ordered', 'warn'],
];

function useLoop(ref, steps) {
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [n, setN] = useState(reduce ? steps : 0);
  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const timer = setTimeout(() => setN((v) => (v >= steps ? 0 : v + 1)), n >= steps ? 3200 : n === 0 ? 500 : 700);
    return () => clearTimeout(timer);
  }, [n, steps, reduce, onScreen]);
  return n;
}

export default function ShipmentProof({ intro }) {
  const ref = useRef(null);
  const n = useLoop(ref, CHECKS.length + 1);
  const flagged = CHECKS.slice(0, Math.min(n, CHECKS.length)).filter((c) => c[2] === 'warn').length;
  const [lead, rest] = intro.question.split('. ');
  const [before, after] = rest.split('prove');

  return (
    <section className="sec mx-ship" id="compliance">
      <div className="wrap">
        <p className="oa-k ci-k"><i aria-hidden="true" />{intro.heading}</p>
        <h2 className="ci-big">{lead}. <span>{before}<em>prove</em>{after}</span></h2>
        <div className="mx-ship-grid">
          <p className="ci-p">{intro.text}</p>
          <figure className="mx-dock" ref={ref}>
            <img src="/home/img/cert/mtr-dock.webp" alt="Steel plate arriving on a receiving dock" loading="lazy" />
            <figcaption className="mx-tag-heat"><Icon name="trace" />Heat 24A8871 · PO 44-1180</figcaption>
            <div className="mx-glass" role="img" aria-label="The certificate for this shipment checked against ASTM A6, ASTM A370, the customer PO, ISO 9001 and EN 10204, with two items flagged for review">
              <p className="mx-glass-h"><span className="mh-bot"><i />Star AI</span>Checking the MTR</p>
              <ul aria-hidden="true">
                {CHECKS.map(([code, text, kind], i) => (
                  <li key={code} className={`is-${kind}${n > i ? ' is-in' : ''}`}>
                    <span><Icon name={kind === 'ok' ? 'check' : 'alert'} /></span>
                    <div><b>{code}</b><small>{text}</small></div>
                  </li>
                ))}
              </ul>
              <p className={`mx-glass-res${n > CHECKS.length ? ' is-in' : ''}`} aria-hidden="true">
                <Icon name="alert" />{flagged} items flagged before the material moves
              </p>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
