import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// "What sales teams are asking us to solve": one request at a time, large,
// with who asked above it and what Star did below; arrows and numbered
// dots move between the six.
export default function EsProof({ proof }) {
  const [at, setAt] = useState(0);
  const n = proof.items.length;
  const p = proof.items[at];
  const go = (i) => setAt((i + n) % n);

  return (
    <section className="sec es-proof" id="proof">
      <div className="wrap">
        <Head kicker={proof.kicker} heading={proof.heading} lede={proof.lede} />
        <div className="es-proof-card">
          <div className="es-proof-body" key={at} aria-live="polite">
            <p className="es-proof-who">{p.who}</p>
            <blockquote>{p.quote}</blockquote>
            <p className="es-proof-p">{p.text}</p>
          </div>
          <div className="es-proof-nav">
            <button type="button" className="es-round" onClick={() => go(at - 1)} aria-label="Previous request"><Icon name="left" /></button>
            <div className="es-proof-dots">
              {proof.items.map((x, i) => (
                <button key={x.who} type="button" aria-label={x.who} aria-current={i === at ? 'true' : undefined} onClick={() => setAt(i)}>
                  {String(i + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
            <button type="button" className="es-round" onClick={() => go(at + 1)} aria-label="Next request"><Icon name="right" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
