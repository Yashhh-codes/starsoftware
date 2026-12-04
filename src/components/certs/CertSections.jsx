import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Sections shared by the MTR and COA pages. Each takes its content from the
// page's data file (src/data/mtrPage.jsx, src/data/coaPage.jsx).

// Heading in the homepage's "statement" style: [bold lead, softer follow-on].
export function Statement({ text, small }) {
  return (
    <h2 className={`statement${small ? ' st-sm' : ''}`}>
      {text[0]}{text[1] && <> <span>{text[1]}</span></>}
    </h2>
  );
}

/* ---------- the problem ---------- */
export function CertProblem({ problem }) {
  return (
    <section className="sec">
      <div className="wrap">
        <Statement text={problem.heading} />
        <div className="mp-grid">
          {problem.items.map(([icon, title, text, photo]) => (
            <div className="mp-card" key={title}>
              {photo && <div className="mp-photo"><img src={photo} alt="" loading="lazy" /></div>}
              <div className="mp-body">
                <span className="ico"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- photo band ---------- */
// A wide photo with the message on it and three status chips, as Star would
// report them for material on that floor.
export function CertPhotoBand({ band }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3, once: true });
  return (
    <section className="sec sec-tight pb-sec">
      <div className="wrap">
        <div className={`pb${onScreen ? ' is-in' : ''}`} ref={ref}>
          <img src={band.photo} alt="" loading="lazy" />
          <div className="pb-copy">
            <p className="pb-k">{band.kicker}</p>
            <h2>{band.heading}</h2>
            <p>{band.text}</p>
          </div>
          <ul className="pb-chips">
            {band.chips.map(([icon, kind, text], i) => (
              <li key={text} className={`is-${kind}`} style={{ transitionDelay: `${0.3 + i * 0.35}s` }}>
                <span><Icon name={icon} /></span>{text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- the workflow ---------- */
export function CertWorkflow({ workflow, children }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.4 });
  const [active, setActive] = useState(0);
  const { steps } = workflow;

  useEffect(() => {
    if (reduce || !onScreen) return undefined;
    const timer = setInterval(() => setActive((a) => (a + 1) % steps.length), 1500);
    return () => clearInterval(timer);
  }, [reduce, onScreen, steps.length]);

  return (
    <section className="sec sec-soft" id="workflow">
      <div className="wrap">
        <Statement text={workflow.heading} />
        <ol className="mw-steps" ref={ref}>
          {steps.map(([icon, title, text], i) => (
            <li key={title} className={!reduce && i === active ? 'is-on' : undefined}>
              <span className="mw-ic"><Icon name={icon} /></span>
              <b>{title}</b>
              <small>{text}</small>
            </li>
          ))}
        </ol>
        {children && <div className="mw-show">{children}</div>}
      </div>
    </section>
  );
}

/* ---------- pre-built agents ---------- */
export function CertAgents({ agents }) {
  return (
    <section className="sec" id="agents">
      <div className="wrap">
        <Statement text={agents.heading} />
        <div className={`ma-grid ma-${agents.items.length}`}>
          {agents.items.map((a) => (
            <div className="ma-card" key={a.title} style={{ '--c': a.c }}>
              <div className="ma-top">
                <span className="ma-ic"><svg viewBox="0 0 24 24" aria-hidden="true">{a.icon}</svg></span>
                {a.tag && <span className="ma-tag">{a.tag}</span>}
              </div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- industries ---------- */
// Tabs over a panel with a photo, the copy and the typical workflow.
export function CertIndustries({ industries }) {
  const [active, setActive] = useState(0);
  const tabsRef = useRef(null);
  const { items, flow } = industries;
  const ind = items[active];
  const onKeyDown = (event, i) => {
    const next = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!next) return;
    event.preventDefault();
    const to = (i + next + items.length) % items.length;
    setActive(to);
    tabsRef.current.children[to].focus();
  };
  return (
    <section className="sec sec-soft" id="industries">
      <div className="wrap">
        <Statement text={industries.heading} />
        <div className="mi-tabs" role="tablist" aria-label="Industries" ref={tabsRef}>
          {items.map((x, i) => (
            <button
              key={x.name}
              type="button"
              role="tab"
              id={`cert-ind-${i}`}
              aria-selected={i === active}
              aria-controls="cert-ind-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              {x.icon && <svg viewBox="0 0 24 24" aria-hidden="true">{x.icon}</svg>}
              {x.name}
            </button>
          ))}
        </div>
        <div className="mi-panel" id="cert-ind-panel" role="tabpanel" aria-labelledby={`cert-ind-${active}`} key={ind.name}>
          <div className="mi-photo">
            <img src={ind.photo} alt="" loading="lazy" />
            <span>{ind.name}</span>
          </div>
          <div className="mi-copy">
            <h3>{ind.title}</h3>
            <p>{ind.text}</p>
            <ul className="mi-wins">{ind.wins.map((w) => <li key={w}><Icon name="check" />{w}</li>)}</ul>
            {ind.link && <a className="link" href={ind.link[1]}>{ind.link[0]}<Icon name="arr" /></a>}
          </div>
          <div className="mi-flow">
            <p>Typical workflow</p>
            <ol>{flow.map(([icon, label]) => <li key={label}><Icon name={icon} />{label}</li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- integrations, with a proof card beside them ---------- */
export function CertIntegrations({ integrations, children }) {
  return (
    <section className="sec" id="integrations">
      <div className="wrap mx-grid">
        <div>
          <Statement text={integrations.heading} small />
          <ul className="mx-logos">
            {integrations.logos.map(([name, src]) => <li key={name}><img src={src} alt={name} loading="lazy" /></li>)}
            {integrations.more.map((name) => <li key={name} className="mx-text">{name}</li>)}
          </ul>
        </div>
        <div className="mx-proof">{children}</div>
      </div>
    </section>
  );
}

/* ---------- resources ---------- */
export function CertResources({ resources }) {
  return (
    <section className="sec sec-soft" id="resources">
      <div className="wrap">
        <Statement text={resources.heading} />
        <div className="mr-grid">
          {resources.items.map((r) => (
            <a className="mr-card" key={r.title} href={r.href} style={{ '--c': r.c }} {...(r.href.endsWith('.pdf') ? { download: '' } : {})}>
              <div className={`mr-art${r.cover ? ' is-cover' : ''}`} aria-hidden="true">
                <img src={r.cover || r.photo} alt="" loading="lazy" />
              </div>
              <div className="mr-body">
                <span className="mr-kind">{r.kind}</span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <span className="link">{r.cta}<Icon name="arr" /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
