import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// "Data lands where your team already works." One validated record (the
// page's own mill-cert example, from the cert bot above) and the ERPs it
// lands in, set out in a row under it with the "API / SFTP / email" tile at
// the end. A marker runs along the line from the record to each ERP in turn;
// that ERP's tile is marked posted and the record's status names it: the
// same record, whatever ERP the team works in. Its source PDF is filed with
// it (the lede: "files the source PDF against the record"). The marker moves
// by transform and the status keeps its room, so nothing moves on the page.

const LOGOS = {
  SAP: ['/home/img/systems/sap.svg', 512, 254],
  'Oracle NetSuite': ['/home/img/systems/netsuite.png', 219, 80],
  'Oracle Fusion': ['/home/img/systems/oracle.svg', 512, 67],
  'Microsoft Dynamics 365': ['/home/img/systems/dynamics365.svg', 1017, 355],
  Acumatica: ['/home/img/systems/acumatica.svg', 546, 132],
  Sage: ['/home/img/systems/sage.svg', 57, 32],
  'SAP Business One': ['/home/img/systems/sap.svg', 512, 254],
};
const STEP_MS = 2600;

export default function CxErp({ s, sample, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3 });
  const names = s.names || [];
  const [at, setAt] = useState(0);
  const tiles = names.length + (s.more ? 1 : 0);

  useEffect(() => {
    if (reduce || !seen || !names.length) return undefined;
    const t = setInterval(() => setAt((a) => (a + 1) % names.length), STEP_MS);
    return () => clearInterval(t);
  }, [reduce, seen, names.length]);

  // the record: the cert bot's own example, and the job it was tagged to
  const doc = sample?.doc;
  const job = (/job\s+([\w-]+)/i.exec((sample?.out?.rows || []).map((r) => r.v).join(' ')) || [])[1];
  const fields = doc ? [...doc.lines, ...(job ? [['Job', job]] : [])] : [];

  return (
    <section className={`sec cx-erp${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="cx-er" ref={ref} style={{ '--n': tiles, '--at': at }}>
          {doc && (
            <div className="cx-er-rec" aria-hidden="true">
              <div className="cx-er-rec-h">
                <span className="cx-er-rec-ic"><Icon name="doc" /></span>
                <b>{doc.title}</b>
                <span className="cx-er-ok"><Icon name="check" />Validated</span>
              </div>
              <dl>
                {fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
              </dl>
              <div className="cx-er-rec-f">
                <span className="cx-er-pdf"><Icon name="doc" />Source PDF filed against the record</span>
                <span className="cx-er-to">
                  {names.map((n, i) => <em key={n} className={i === at ? 'is-on' : undefined}>Posted to {n}</em>)}
                </span>
              </div>
            </div>
          )}

          <div className="cx-er-bus" aria-hidden="true">
            <span className="cx-er-stem" />
            <span className="cx-er-line" />
            <span className="cx-er-run"><i /></span>
          </div>

          <ul className="cx-er-tiles">
            {names.map((n, i) => {
              const logo = LOGOS[n];
              return (
                <li key={n} className={`cx-er-tile${i === at ? ' is-on' : ''}`}>
                  <div className="cx-er-box">
                    <span className="cx-er-logo">
                      {logo ? <img src={logo[0]} width={logo[1]} height={logo[2]} alt="" loading="lazy" decoding="async" /> : <b>{n}</b>}
                    </span>
                    <span className="cx-er-name">{n}</span>
                    <span className="cx-er-post" aria-hidden="true"><Icon name="check" /></span>
                  </div>
                </li>
              );
            })}
            {s.more && <li className="cx-er-tile is-more"><div className="cx-er-box"><span className="cx-er-name">{s.more}</span></div></li>}
          </ul>
        </div>
      </div>
    </section>
  );
}
