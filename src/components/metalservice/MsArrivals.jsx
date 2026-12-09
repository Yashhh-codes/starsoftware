import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Data lands where your team already works." The ERPs as an arrivals
// board: each row a destination with its real logo and name, its status
// flipping letter by letter to POSTED (split-flap), row after row, with the
// source PDF filed against it (both from the lede: "Star posts validated
// data ... and files the source PDF against the record"). The last row is
// the Star team's "+ API / SFTP / email". The rows flip once as the board
// comes into view; the build writes them posted.

const LOGO = {
  SAP: ['/home/img/systems/sap.svg', 512, 254],
  'Oracle NetSuite': ['/home/img/systems/netsuite.png', 219, 80],
  'Oracle Fusion': ['/home/img/systems/oracle.svg', 512, 67],
  'Microsoft Dynamics 365': ['/home/img/systems/dynamics365.svg', 1017, 355],
  // from each company's own site (acumatica.com and sage.com headers)
  Acumatica: ['/home/img/systems/acumatica.svg', 546, 132],
  Sage: ['/home/img/systems/sage.svg', 57, 32],
  'SAP Business One': ['/home/img/systems/sap.svg', 512, 254],
};
const STATUS = 'POSTED';

export default function MsArrivals({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;

  return (
    <section className={`sec ms-arr-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`ms-arr${on ? ' is-on' : ''}`} ref={ref}>
          <ul className="ms-arr-rows">
            {s.names.map((n, r) => {
              const l = LOGO[n];
              return (
                <li key={n} className="ms-arr-row" style={{ '--r': r }}>
                  <span className="ms-arr-logo" aria-hidden="true">
                    {l ? <img src={l[0]} width={l[1]} height={l[2]} alt="" loading="lazy" decoding="async" /> : <Icon name="layers" />}
                  </span>
                  <span className="ms-arr-name">{n}</span>
                  <span className="ms-arr-flap" aria-hidden="true">
                    {STATUS.split('').map((c, i) => <i key={i} style={{ '--c': i }}>{c}</i>)}
                  </span>
                  <span className="ms-arr-pdf" aria-hidden="true"><Icon name="check" />PDF</span>
                </li>
              );
            })}
            <li className="ms-arr-row is-more" style={{ '--r': s.names.length }}>
              <span className="ms-arr-logo" aria-hidden="true"><Icon name="route" /></span>
              <span className="ms-arr-name">{s.more}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
