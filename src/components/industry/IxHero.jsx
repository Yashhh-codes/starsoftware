import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Breadcrumb, { TRAILS } from '../Breadcrumb';
import { useInView } from '../../hooks/useHomeMotion';
import IxHeroBg from './IxHeroBg';
import DocFlow from './DocFlow';
import { ctaHref, onTabKeys, useCycle } from './parts';

// The industry page's opening, in the one hero pattern every page shares
// (client, Nov 20), measured from the Star team's procurement hero: light
// lavender ground with a faint grid and the industry's motif drawn softly
// behind; breadcrumb, eyebrow pill, headline, lead, a purple button and a
// text link, then three of the industry's figures (from its stats section,
// which keeps the full lines and sources) and the trust line. Beside it,
// the Star team's five use cases: pick one (or let them turn) and its
// document is read and reviewed by the bot, while the end of the headline
// changes to match, as on their page.
//
// The headline's turning words sit on their own line(s) in a stack sized
// to the longest of them, and every use case's window is stacked in one
// cell, so neither column moves while they turn.

export default function IxHero({ hero, theme, crumb }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.2 });
  const [at, pick] = useCycle(hero.cases.length, 6400, onScreen);
  const [primary, secondary] = hero.ctas;

  return (
    <section className="ix-hero" ref={ref}>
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

        <div className="ix-hero-vis">
          <div className="ix-cases" role="tablist" aria-label="Use cases">
            {hero.cases.map((x, i) => (
              <button
                key={x.label}
                type="button"
                role="tab"
                id={`ix-case-${i}`}
                aria-selected={i === at}
                aria-controls={`ix-case-panel-${i}`}
                tabIndex={i === at ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={(e) => onTabKeys(e, hero.cases.length, at, pick)}
              >
                {x.label}
              </button>
            ))}
          </div>
          <div className="ix-case-stack">
            {hero.cases.map((x, i) => (
              <div
                key={x.label}
                className={`ix-case${i === at ? ' is-on' : ''}`}
                id={`ix-case-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`ix-case-${i}`}
                aria-hidden={i !== at}
                inert={i !== at}
              >
                <DocFlow flow={x.flow} play={i === at ? at : -1} className="is-hero" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
