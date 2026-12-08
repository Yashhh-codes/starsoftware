import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Breadcrumb, { TRAILS } from '../Breadcrumb';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import IxHeroBg from '../industry/IxHeroBg';
import { ctaHref, onTabKeys, useCycle } from '../industry/parts';

// The metal fabrication page's opening. The copy column is the Star team's,
// word for word, in the industry pages' hero (breadcrumb, eyebrow, headline
// whose end turns with the use case, lead, buttons, figures, trust line).
// Beside it, in the product pages' language (the sales order hero's): the
// five use cases as tabs, then the document as it arrived, a file card read
// line by line, and under it Star's window, where the bot's review fills in
// check by check and ends in a decision, then the case's footer. Every case
// is stacked in one cell, so nothing changes height as the cases turn. No
// words are added: every label is the Star team's.

const SERVER = Boolean(import.meta.env.SSR);
const STEP = 420;
const MARK = {
  ok: ['check', 'passed'],
  warn: ['alert', 'flagged'],
  hist: ['clock', 'from past records'],
};

// How far a case has got: lines read, then review rows filled, then done.
function useRun(total, key, active) {
  const reduce = usePrefersReducedMotion();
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
  }, [key, total, reduce, active]);
  return n;
}

const steps = (c) => c.flow.doc.lines.length + c.flow.out.rows.length + 1;

// One use case: the document as it arrived (a file card, each line lit as
// it is read), and under it Star's window with the bot's review filling in
// check by check, the decision last, then the case's footer.
function Case({ c, on, run }) {
  const { doc, bot, out } = c.flow;
  const lines = doc.lines.length;
  const total = steps(c);
  const n = on ? run : total;
  const read = Math.min(n, lines);
  const shown = Math.max(0, n - lines);
  const done = n >= total;
  return (
    <>
      <div className="mf-src">
        <p className="mf-src-top">
          <span className="mf-src-ic" aria-hidden="true"><Icon name="doc" /></span>
          <b>{doc.title}</b>
          <small>{doc.tag}</small>
        </p>
        <ol className="mf-src-lines">
          {doc.lines.map(([k, v], i) => (
            <li key={k} className={i < read ? 'is-read' : i === read && on && !done ? 'is-now' : undefined}>
              <span>{k}</span>
              <em>{v}</em>
              <i aria-hidden="true">{i < read && <Icon name="check" />}</i>
            </li>
          ))}
        </ol>
      </div>
      <div className="mf-win">
        <p className="mf-win-bar">
          <span className="mf-dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="mf-bot">{bot}</span>
          <b>{out.title}</b>
          <em className={done ? 'is-done' : undefined}><i aria-hidden="true" />{out.tag}</em>
        </p>
        <div className="mf-win-body">
          <ul className="mf-rows">
            {out.rows.map((r, i) => (
              <li key={r.k + i} className={`${r.dec ? 'is-dec' : ''}${i < shown ? ' is-in' : ''}`.trim() || undefined}>
                {r.dec ? (
                  <i className="m-dec" aria-hidden="true"><Icon name="arr" /></i>
                ) : r.mark ? (
                  <i className={`m-${r.mark}`}><Icon name={MARK[r.mark][0]} /><span className="sr-only">{MARK[r.mark][1]}</span></i>
                ) : <i aria-hidden="true" />}
                <span className="mf-rows-k">{r.k}</span>
                <span className="mf-rows-v">{r.v}</span>
              </li>
            ))}
          </ul>
          <p className={`mf-foot${done ? ' is-done' : ''}`}>
            <Icon name="check" />
            {out.foot.map((f) => <span key={f}>{f}</span>)}
          </p>
        </div>
      </div>
    </>
  );
}

function Desk({ cases, at, pick, onScreen }) {
  const run = useRun(steps(cases[at]), at, onScreen);
  return (
    <div className="mf-vis">
      <div className="mf-tabs" role="tablist" aria-label="Use cases">
        {cases.map((x, i) => (
          <button
            key={x.label}
            type="button"
            role="tab"
            id={`mf-case-${i}`}
            aria-selected={i === at}
            aria-controls={`mf-case-panel-${i}`}
            tabIndex={i === at ? 0 : -1}
            onClick={() => pick(i)}
            onKeyDown={(e) => onTabKeys(e, cases.length, at, pick)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="mf-stack">
        {cases.map((x, i) => (
          <div
            key={x.label}
            className={`mf-case${i === at ? ' is-on' : ''}`}
            id={`mf-case-panel-${i}`}
            role="tabpanel"
            aria-labelledby={`mf-case-${i}`}
            aria-hidden={i !== at}
            inert={i !== at}
          >
            <Case c={x} on={i === at} run={i === at ? run : 0} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MfHero({ hero, theme, crumb }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.2 });
  const [at, pick] = useCycle(hero.cases.length, 7600, onScreen);
  const [primary, secondary] = hero.ctas;

  return (
    <section className="ix-hero mf-hero" ref={ref}>
      <IxHeroBg theme={theme} />
      <div className="wrap ix-hero-grid">
        <div className="ix-hero-copy">
          <Breadcrumb trail={TRAILS.industry(crumb)} className="ix-crumbs" />
          <p className="ix-hero-eyebrow"><Icon name="layers" />{hero.eyebrow}</p>
          <h1>
            {hero.h1.split(' ').map((w, i) => (
              <React.Fragment key={i}>{i > 0 && ' '}{w.includes('-') ? <span className="ix-nobr">{w}</span> : w}</React.Fragment>
            ))}{' '}
            <span className="ix-rot">
              <em key={at}>{hero.words[at]}</em>
              {hero.words.map((w) => <i key={w} aria-hidden="true" data-t={w} />)}
            </span>
          </h1>
          <p className="ix-hero-lead">{hero.lead}</p>
          <div className="ix-hero-cta">
            {primary && (
              <a className="btn btn-primary" href={ctaHref(primary[0], primary[1])}>
                {primary[0]}<Icon name="arr" />
              </a>
            )}
            {secondary && (
              <a className="ix-hero-more" href={ctaHref(secondary[0], secondary[1])}>
                {secondary[0]}<Icon name="arr" />
              </a>
            )}
          </div>
          {hero.figures && (
            <dl className="ix-proof">
              {hero.figures.map((f) => (
                <div key={f.n}><dt>{f.n}</dt><dd>{f.label}</dd></div>
              ))}
            </dl>
          )}
          <div className="ix-trust">
            {hero.trust.label && <span className="ix-trust-l">{hero.trust.label}</span>}
            {hero.trust.names.map((n) => <b key={n}>{n}</b>)}
            <span className="ix-g2"><span aria-hidden="true">★★★★★</span><span className="sr-only">Five stars,</span> {hero.trust.g2}</span>
          </div>
        </div>

        <div className="ix-hero-vis mf-hero-vis">
          <Desk cases={hero.cases} at={at} pick={pick} onScreen={onScreen} />
        </div>
      </div>
    </section>
  );
}
