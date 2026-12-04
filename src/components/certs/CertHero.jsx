import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Breadcrumb from '../Breadcrumb';
import './CertCrumbs.css';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

const STEP_MS = 520;

// A certificate being read: the scan line passes each row, the value lands in
// the structured output with a confidence score, then the whole certificate
// is checked against its specification. Demo values, illustrative only.
function HeroScan({ scan }) {
  const { rows } = scan;
  const done = rows.length + 1;
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.25 });
  const [step, setStep] = useState(reduce ? done + 1 : 0);

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    let n = 0;
    setStep(0);
    const timer = setInterval(() => {
      n = n > done + 6 ? 0 : n + 1;
      setStep(n);
    }, STEP_MS);
    return () => clearInterval(timer);
  }, [reduce, onScreen, done]);

  const checked = step > rows.length;
  const released = step > done;
  return (
    <div className="mh-scan" ref={ref} role="img" aria-label={scan.label}>
      <div className="mh-paper" aria-hidden="true">
        <div className="mh-paper-top">
          <div><b>{scan.issuer}</b><small>{scan.issuerSub}</small></div>
          <span>{scan.docTitle}</span>
        </div>
        <div className="mh-paper-meta">
          {scan.meta.map((m) => <span key={m}>{m}</span>)}
        </div>
        <div className="mh-paper-rows">
          {rows.map(([label, value], i) => (
            <div key={label} className={`mh-pr${step === i + 1 ? ' is-scan' : ''}${step > i + 1 ? ' is-read' : ''}`}>
              <span>{label}</span><b>{value}</b>
            </div>
          ))}
          <i className="mh-beam" style={{ '--y': Math.max(1, Math.min(step, rows.length)) }} data-on={step > 0 && step <= rows.length ? '' : undefined} />
        </div>
      </div>

      <div className="mh-out">
        <div className="mh-out-h">
          <span className="mh-bot"><i />Star AI</span>
          <b>{scan.outTitle}</b>
          <em className={checked ? 'is-done' : undefined}>{checked ? `${rows.length} fields` : 'Reading…'}</em>
        </div>
        <ul>
          {rows.map(([label, value, conf], i) => (
            <li key={label} className={step > i + 1 ? 'is-in' : undefined}>
              <span>{label}</span><b>{value}</b><i>{conf}%</i>
            </li>
          ))}
        </ul>
        <div className={`mh-verdict${checked ? ' is-in' : ''}`}>
          <span className="mh-verdict-ic"><Icon name="check" /></span>
          <div><b>{scan.verdict[0]}</b><small>{scan.verdict[1]}</small></div>
        </div>
        <div className={`mh-release${released ? ' is-in' : ''}`}>{scan.release}</div>
      </div>
    </div>
  );
}

// trail: the breadcrumb above the headline (TRAILS in Breadcrumb.jsx);
// pages without one keep the hero as it was.
export default function CertHero({ hero, bg, trail }) {
  return (
    <section className={`mh${trail ? ' mh--crumbs' : ''}`}>
      {bg}
      {trail && (
        <div className="wrap mh-crumbs">
          <Breadcrumb trail={trail} />
        </div>
      )}
      <div className="wrap mh-grid">
        <div className="mh-copy">
          <p className="oa-k"><i aria-hidden="true" />{hero.kicker}</p>
          <h1 className="mh-h">{hero.title[0]} <em>{hero.title[1]}</em></h1>
          <p className="mh-p">{hero.text}</p>
          <div className="mh-cta">
            <a className="btn btn-primary btn-lg" href="#try">Try it on a sample<Icon name="arr" /></a>
            <a className="btn btn-outline btn-lg" href="#decide">See how the AI decides</a>
          </div>
          <ul className="mh-proof">
            {hero.proof.map((p) => <li key={p}><Icon name="check" />{p}</li>)}
          </ul>
        </div>
        <HeroScan scan={hero.scan} />
      </div>
    </section>
  );
}
