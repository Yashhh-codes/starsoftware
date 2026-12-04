import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Star Software's redesigned compliance section (docs/Star Software —
// Compliance section.html, supplied by Yash Parit), rebuilt as a component.
// Pick a standard on the left; its compliance record shows on the right.
// The audit details are as supplied by Star Software; they confirm them
// before launch.
const STANDARDS = [
  {
    id: 'soc2', name: 'SOC 2 Type II', color: '#2B6FD6', accent: '#BFD0FF', logo: '/home/img/compliance/soc2.webp',
    desc: 'Independently audited security controls, reviewed every year.',
    lede: 'Our controls are tested over a full observation period, not on a single day.',
    facts: [['Scope', 'Security, availability and confidentiality'], ['Assessed by', 'Independent CPA firm'],
      ['Observation', '12-month window'], ['Renewal', 'Every year']],
    ref: 'STR-SOC2-2026',
  },
  {
    id: 'gdpr', name: 'GDPR', color: '#003399', accent: '#F2C53D', logo: '/home/img/compliance/gdpr.webp',
    desc: 'Personal data handled in line with EU data protection law.',
    lede: 'Personal data in your documents is processed lawfully, minimally and only on your instruction.',
    facts: [['Covers', 'Personal data in certificates, invoices and supplier records'], ['Data residency', 'EU hosting available'],
      ['Your rights', 'Access, export and deletion on request'], ['Agreement', 'DPA with standard contractual clauses']],
    ref: 'STR-GDPR-2026',
  },
  {
    id: 'iso', name: 'ISO 27001', color: '#1E5AA8', accent: '#C9D3E2', logo: '/home/img/compliance/iso27001.webp',
    desc: 'An information security management system to the global standard.',
    lede: 'Security is run as a managed system with owners, risk reviews and continual improvement.',
    facts: [['Scope', 'Product, engineering and support'], ['Certified by', 'Accredited certification body'],
      ['Certificate', '3-year cycle'], ['Surveillance', 'Audited every year']],
    ref: 'STR-ISO-27001',
  },
  {
    id: 'hipaa', name: 'HIPAA', color: '#3B5BA5', accent: '#D6CCFF', logo: '/home/img/compliance/hipaa.webp',
    desc: 'Safeguards for protected health information, with a BAA on request.',
    lede: 'Administrative, physical and technical safeguards protect any health information you process.',
    facts: [['Safeguards', 'Administrative, physical and technical'], ['Encryption', 'In transit and at rest'],
      ['Access', 'Logged and role-based'], ['Agreement', 'BAA available on request']],
    ref: 'STR-HIPAA-2026',
  },
];

// Guilloché background: layered interfering waves, like security print on a
// banknote. Drawn once.
const GUIL_W = 600;
const GUIL_H = 700;
const GUILLOCHE = Array.from({ length: 34 }, (_, j) => {
  let d = '';
  for (let x = 0; x <= GUIL_W; x += 4) {
    const y = 14 + j * 20 + 11 * Math.sin(x / 38 + j * 0.45) + 5 * Math.sin(x / 15 - j * 0.9);
    d += `${x ? 'L' : 'M'}${x},${y.toFixed(1)}`;
  }
  return d;
});

// Seal rosette: overlapping sine rings form the engraved edge.
const ROSETTE = Array.from({ length: 6 }, (_, i) => {
  let d = '';
  for (let k = 0; k <= 720; k++) {
    const t = (k / 720) * Math.PI * 2;
    const r = 97 + 7 * Math.sin(22 * t + i * (Math.PI / 6.5));
    d += `${k ? 'L' : 'M'}${(r * Math.cos(t)).toFixed(2)},${(r * Math.sin(t)).toFixed(2)}`;
  }
  return `${d}Z`;
});

const SWAP_MS = 180;
// Below this width the grid is one column, so the standards become an
// accordion and each record opens under the standard that was tapped.
const ONE_COLUMN = '(max-width: 900px)';

// A standard's compliance record: the seal, what it covers and its facts.
function CertRecord({ s, out = false, stamp = 0, ...props }) {
  const ring = `INDEPENDENTLY VERIFIED • ${s.name.toUpperCase()} • `.repeat(2);
  return (
    <article className="cp-cert" style={{ '--seal': s.color, '--seal-accent': s.accent }} {...props}>
      <svg className="cp-guil" viewBox={`0 0 ${GUIL_W} ${GUIL_H}`} preserveAspectRatio="none" aria-hidden="true">
        {GUILLOCHE.map((d) => <path key={d} d={d} />)}
      </svg>
      <div className={`cp-head cp-swap${out ? ' is-out' : ''}`}>
        <span><strong>Star Software</strong> · Compliance record</span>
        <span className="cp-ref">Ref. {s.ref}</span>
      </div>

      <div className="cp-seal-wrap">
        <svg key={stamp} className={`cp-seal${stamp ? ' is-stamp' : ''}`} viewBox="-110 -110 220 220" role="img" aria-label={`${s.name} seal`}>
          <g className="cp-rosette">{ROSETTE.map((d) => <path key={d} d={d} />)}</g>
          <defs><path id={`cp-ringpath-${s.id}`} d="M 0,0 m -79,0 a 79,79 0 1,1 158,0 a 79,79 0 1,1 -158,0" /></defs>
          <circle className="cp-ring" r="86" />
          <circle className="cp-ring" r="70" />
          <text className="cp-ringtext"><textPath href={`#cp-ringpath-${s.id}`} startOffset="0">{ring}</textPath></text>
          <circle className="cp-core" r="64" />
          <image href={s.logo} x="-56" y="-56" width="112" height="112" preserveAspectRatio="xMidYMid meet" />
        </svg>
      </div>

      <div className={`cp-swap${out ? ' is-out' : ''}`}>
        <h3>{s.name}</h3>
        <p className="cp-lede">{s.lede}</p>
        <dl className="cp-facts">
          {s.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </article>
  );
}

// A standard's logo, name and one-line description, as on its button.
function StdLabel({ x }) {
  return (
    <>
      <span className="cp-dot" aria-hidden="true"><img src={x.logo} alt="" loading="lazy" /></span>
      <span>
        <span className="cp-name">{x.name}</span>
        <span className="cp-desc">{x.desc}</span>
      </span>
      <svg className="cp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 6l6 6-6 6" />
      </svg>
    </>
  );
}

export default function SecurityCompliance() {
  const reduce = usePrefersReducedMotion();
  const oneColumn = useMediaQuery(ONE_COLUMN);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);
  const [stamp, setStamp] = useState(0);
  const tabsRef = useRef(null);
  const timer = useRef(null);
  // Accordion: where the tapped standard sat on screen, so it stays put when
  // a record above it closes.
  const anchor = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // A closed accordion leaves no standard picked; two columns always show one.
  useEffect(() => {
    if (!oneColumn && active < 0) setActive(shown);
  }, [oneColumn, active, shown]);

  useLayoutEffect(() => {
    const a = anchor.current;
    if (!a) return;
    anchor.current = null;
    const drift = a.el.getBoundingClientRect().top - a.top;
    if (Math.abs(drift) > 1) window.scrollBy(0, drift);
  }, [active]);

  const select = (i, focus) => {
    if (i === active) return;
    setActive(i);
    if (focus) tabsRef.current.children[i].focus();
    clearTimeout(timer.current);
    if (reduce) {
      setShown(i);
      return;
    }
    setOut(true);
    timer.current = setTimeout(() => {
      setShown(i);
      setOut(false);
      setStamp((n) => n + 1);
    }, SWAP_MS);
  };

  // Accordion: tapping a standard opens its record under it (and closes the
  // open one); tapping the open one closes it.
  const toggle = (i, event) => {
    const el = event.currentTarget;
    anchor.current = { el, top: el.getBoundingClientRect().top };
    clearTimeout(timer.current);
    setOut(false);
    if (i === active) {
      setActive(-1);
      return;
    }
    setActive(i);
    setShown(i);
    if (!reduce) setStamp((n) => n + 1);
  };

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    let next = null;
    if (step) next = (active + step + STANDARDS.length) % STANDARDS.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = STANDARDS.length - 1;
    if (next !== null) {
      event.preventDefault();
      select(next, true);
    }
  };

  const s = STANDARDS[shown];
  return (
    <section className="sec cp" id="compliance" aria-labelledby="cp-title">
      <div className="wrap cp-grid">
        <div>
          <p className="cp-kicker">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" />
            </svg>
            Enterprise security
          </p>
          <h2 className="cp-h" id="cp-title">Compliance you can show your auditors.</h2>
          <p className="cp-intro">
            Certificates, invoices and supplier records carry sensitive data. Star is built and audited to the
            standards your security and compliance teams expect.
          </p>

          {oneColumn ? (
            <div className="cp-acc">
              {STANDARDS.map((x, i) => (
                <div className={`cp-item${i === active ? ' is-open' : ''}`} key={x.id}>
                  <button
                    type="button"
                    id={`cp-std-${x.id}`}
                    className="cp-std"
                    aria-expanded={i === active}
                    aria-controls={`cp-rec-${x.id}`}
                    style={{ '--c': x.color }}
                    onClick={(event) => toggle(i, event)}
                  >
                    <StdLabel x={x} />
                  </button>
                  {i === active && (
                    <CertRecord s={x} stamp={stamp} id={`cp-rec-${x.id}`} role="region" aria-labelledby={`cp-std-${x.id}`} />
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="cp-tabs" role="tablist" aria-label="Compliance standards" aria-orientation="vertical" ref={tabsRef} onKeyDown={onKeyDown}>
              {STANDARDS.map((x, i) => (
                <button
                  key={x.id}
                  type="button"
                  role="tab"
                  id={`cp-tab-${x.id}`}
                  className="cp-std"
                  aria-selected={i === active}
                  aria-controls="cp-panel"
                  tabIndex={i === active ? 0 : -1}
                  style={{ '--c': x.color }}
                  onClick={() => select(i)}
                >
                  <StdLabel x={x} />
                </button>
              ))}
            </div>
          )}
        </div>

        {!oneColumn && (
          <CertRecord
            s={s}
            out={out}
            stamp={stamp}
            role="tabpanel"
            id="cp-panel"
            aria-labelledby={`cp-tab-${s.id}`}
            aria-live="polite"
          />
        )}
      </div>
    </section>
  );
}
