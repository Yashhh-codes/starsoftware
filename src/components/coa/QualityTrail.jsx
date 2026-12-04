import React, { useRef } from 'react';
import useLoop from './useLoop';

// "Make every COA part of your quality data": a photo of the quality team
// at their systems, with the trail a COA follows (extraction to
// traceability) running along its foot and the certificate travelling
// along it, then the systems the validated data lands in.

export default function QualityTrail({ integrations }) {
  const ref = useRef(null);
  const steps = integrations.flow;
  const [n] = useLoop(ref, steps.length - 1, { gap: 900, hold: 2600 });
  return (
    <section className="sec cz-trail-sec" id="integrations">
      <div className="wrap">
        <h2 className="statement">{integrations.heading[0]} <span>{integrations.heading[1]}</span></h2>
        <div className="cz-ph is-trail">
          <img src="/home/img/cert/coa-gen-systems.webp" alt="Quality and operations staff review batch data across connected systems" loading="lazy" />
          <div className="cz-trail" ref={ref} style={{ '--n': steps.length, '--at': n }}>
            <div className="cz-trail-line" aria-hidden="true"><i /></div>
            <span className="cz-trail-coa" aria-hidden="true">COA</span>
            <ol>{steps.map((s, i) => <li key={s} className={i <= n ? 'is-in' : undefined}><span /><b>{s}</b></li>)}</ol>
          </div>
        </div>
        <div className="cz-dest">
          {integrations.logos.map(([name, src]) => <span key={name} className="cz-dest-logo"><img src={src} alt={name} loading="lazy" /></span>)}
          {integrations.more.map((m) => <span key={m} className="cz-dest-chip">{m}</span>)}
        </div>
      </div>
    </section>
  );
}
