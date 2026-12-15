import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Data lands where your team already works." What the lede says happens,
// both halves of it: "Star posts validated data into your ERP and document
// system, and files the source PDF against the record." On the left the
// validated record with its source PDF linked to it; the path forks: up to
// the ERPs the page names (their own logos and names, and the other ways
// in), down to the document system, where the PDF is filed against the
// record. The record lands in each ERP in turn (a tick stays on each) and
// the PDF drops into the folder each time. The build writes every ERP
// ticked.

const LOGO = {
  SAP: ['/home/img/systems/sap.svg', 512, 254],
  'Oracle NetSuite': ['/home/img/systems/netsuite.png', 219, 80],
  'Oracle Fusion': ['/home/img/systems/oracle.svg', 512, 67],
  'Microsoft Dynamics 365': ['/home/img/systems/dynamics365.svg', 1017, 355],
  Acumatica: ['/home/img/systems/acumatica.svg', 546, 132],
  Sage: ['/home/img/systems/sage.svg', 57, 32],
  'SAP Business One': ['/home/img/systems/sap.svg', 512, 254],
};

export default function PxLand({ s, band = false }) {
  const ref = useRef(null);
  const count = s.names.length;
  // 0 nothing yet, 1..count landed in turn
  const [n] = useFinalLoop(ref, count, { gap: 1500, hold: 3600, threshold: 0.3 });

  return (
    <section className={`sec px-ld${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-ld-card" ref={ref}>
          <div className="px-ld-rec" aria-hidden="true">
            <p className="px-ld-rec-h"><span className="px-ld-ok"><Icon name="check" />Validated</span><i /></p>
            <ul>{[72, 58, 80, 46].map((w) => <li key={w}><Icon name="check" /><i style={{ width: `${w}%` }} /></li>)}</ul>
            <div className="px-ld-pdf">
              <p className="px-ld-pdf-h"><span className="px-ld-pdf-ic"><Icon name="doc" /><b>PDF</b></span><Glyph emoji="🔗" className="px-ld-link" /></p>
              <span className="px-ld-sheet">{[90, 70, 84, 60, 76, 50].map((w) => <i key={w} style={{ width: `${w}%` }} />)}</span>
            </div>
          </div>

          <div className="px-ld-fork" aria-hidden="true">
            <svg viewBox="0 0 60 200" preserveAspectRatio="none">
              <path d="M0 100 C 30 100, 30 40, 60 40" />
              <path d="M0 100 C 30 100, 30 160, 60 160" />
              {n > 0 && (
                <g className="px-ld-run" key={n}>
                  <path d="M0 100 C 30 100, 30 40, 60 40" />
                  <path d="M0 100 C 30 100, 30 160, 60 160" />
                </g>
              )}
            </svg>
          </div>

          <div className="px-ld-dest">
            <div className="px-ld-erp">
              <p className="px-ld-lab">ERP</p>
              <ul className="px-ld-logos">
                {s.names.map((name, i) => {
                  const lg = LOGO[name];
                  return (
                    <li key={name} className={`${n > i ? 'is-in' : ''}${n === i + 1 ? ' is-now' : ''}`}>
                      <span className="px-ld-logo">
                        {lg ? <img src={lg[0]} width={lg[1]} height={lg[2]} alt="" loading="lazy" decoding="async" /> : null}
                      </span>
                      <span className="px-ld-name">{name}</span>
                      <span className="px-ld-tick" aria-hidden="true"><Icon name="check" /></span>
                    </li>
                  );
                })}
                <li className="px-ld-more"><span>{s.more}</span></li>
              </ul>
            </div>
            <div className="px-ld-docs" aria-hidden="true">
              <p className="px-ld-lab">Document system</p>
              <div className="px-ld-folder">
                <span className="px-ld-tab" />
                <span className={`px-ld-drop${n ? ' is-on' : ''}`} key={n}><Icon name="doc" /><b>PDF</b><Glyph emoji="🔗" className="px-ld-link" /></span>
                <span className="px-ld-filed">{Array.from({ length: count }, (_, i) => <i key={i} className={n > i ? 'is-in' : undefined} />)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
