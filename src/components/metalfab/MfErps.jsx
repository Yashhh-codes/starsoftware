import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, useCycle } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Data lands where your team already works.": the Star team's words and
// the ERPs they name (as pills, the other ways in last), beside one record
// landing in the ERP: its fields filled and checked one by one, then the
// source PDF filed against it. The window takes each ERP's name in turn
// (the pill lit with it), or the one picked. The build writes the record
// finished. The only words in the window are the lede's own ("source PDF").

// The ERPs' own logos, from the site's logo set (/home/img/systems, the
// same files the home and COA pages use). Names without a logo file show as
// a name-only tile.
// The fourth value: the logo spells out the whole name, so the name under
// it is kept for readers and search but not shown twice.
const LOGO = {
  SAP: ['/home/img/systems/sap.svg', 512, 254, true],
  'Oracle NetSuite': ['/home/img/systems/netsuite.png', 219, 80, true],
  'Oracle Fusion': ['/home/img/systems/oracle.svg', 512, 67, false],
  'Microsoft Dynamics 365': ['/home/img/systems/dynamics365.svg', 1017, 355, true],
  // from each company's own site (acumatica.com and sage.com headers)
  Acumatica: ['/home/img/systems/acumatica.svg', 546, 132, true],
  Sage: ['/home/img/systems/sage.svg', 57, 32, true],
  'SAP Business One': ['/home/img/systems/sap.svg', 512, 254, false],
};
const whole = (name) => Boolean(LOGO[name] && LOGO[name][3]);

function Logo({ name, className = '' }) {
  const l = LOGO[name];
  if (!l) return null;
  return <img className={className} src={l[0]} width={l[1]} height={l[2]} alt="" loading="lazy" decoding="async" />;
}

// The record's fields: example values the page already uses elsewhere
// (the job, customer, material and due date from its use cases).
const RECORD = [['Job', '26-114'], ['Customer', 'Apex Conveyor'], ['Material', '86.4 tons'], ['Due', 'Fri 3 PM']];
const FIELDS = RECORD.length;
const STEP = 420;

function useFill(key, active) {
  const reduce = usePrefersReducedMotion();
  const total = FIELDS + 1;
  const [n, setN] = useState(SERVER || reduce ? total : 0);
  useEffect(() => {
    if (reduce || !active) { setN(total); return undefined; }
    setN(0);
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= total) clearInterval(t);
    }, STEP);
    return () => clearInterval(t);
  }, [key, active, reduce, total]);
  return n;
}

export default function MfErps({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const [at, pick] = useCycle(s.names.length, 3800, onScreen);
  const n = useFill(at, onScreen);

  return (
    <section className={`sec mf-erps${band ? ' is-band' : ''}`} ref={ref}>
      <div className="wrap mf-erps-grid">
        <div className="mf-erps-copy">
          <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
          <ul className="mf-erp-tiles">
            {s.names.map((x, i) => (
              <li key={x}>
                <button type="button" aria-pressed={i === at} onClick={() => pick(i)} className={LOGO[x] ? undefined : 'is-word'}>
                  <span className="mf-erp-logo">{LOGO[x] ? <Logo name={x} /> : <b>{x}</b>}</span>
                  <span className={whole(x) ? 'sr-only' : 'mf-erp-name'}>{x}</span>
                </button>
              </li>
            ))}
            {s.more && <li className="is-more"><span>{s.more}</span></li>}
          </ul>
        </div>

        <div className="mf-record" aria-hidden="true">
          <div className="mf-record-bar">
            <span className="mf-dots"><i /><i /><i /></span>
            <b key={at} className={LOGO[s.names[at]] ? 'has-logo' : undefined}>
              {LOGO[s.names[at]] && <Logo name={s.names[at]} className="mf-record-logo" />}
              <span className={whole(s.names[at]) ? 'sr-only' : undefined}>{s.names[at]}</span>
            </b>
            <em className={n > FIELDS ? 'is-done' : undefined}><Icon name="check" /></em>
          </div>
          <div className="mf-record-body">
            <span className="mf-record-from"><span className="mf-star"><svg viewBox="0 0 20 20"><path d="M10 2.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L10 14.2l-4.7 2.6 1-5.3-3.9-3.7 5.3-.7z" fill="currentColor" /></svg></span><i /><Icon name="arr" /></span>
            <ul className="mf-record-fields">
              {RECORD.map(([k, v], i) => (
                <li key={k} className={i < n ? 'is-in' : undefined}>
                  <span className="mf-rf-k">{k}</span><span className="mf-rf-v">{v}</span><i><Icon name="check" /></i>
                </li>
              ))}
            </ul>
            <p className={`mf-record-pdf${n > FIELDS ? ' is-in' : ''}`}>
              <span className="mf-pdf-ic">PDF</span>
              <b>source PDF</b>
              <Icon name="check" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
