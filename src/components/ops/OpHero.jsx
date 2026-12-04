import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';
import { Counter, openUseCase } from './parts';

// The operations page's opening, in the site's one hero (matched to the
// Star team's procurement hero): the short headline, the rest of the title
// and the rotating list of jobs as the tagline, the lead and the first three
// of the page's figures on the left; on the right the agents' activity feed
// (the Star team's seven events, the day's totals across the top) as the
// procurement desk. Under the first screen the jobs, the trust line and the
// other three figures.
const NAME = 'Operations and manufacturing automation';
const ACCENT = 'Operations and manufacturing';

// "AI agents that <job>": inline spans only (it sits inside the hero's
// <p>); the job rotates unless reduced motion is on.
function Wheel({ lead, words }) {
  const reduce = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <>
      {lead}{' '}
      <span className="op-wheel-w" aria-hidden="true">
        {words.map((w, k) => <span key={w} className={k === i ? 'is-on' : undefined}>{w}</span>)}
      </span>
      <span className="sr-only">{words.join(', ')}</span>
    </>
  );
}

export default function OpHero({ hero, stats }) {
  const { feed } = hero;
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).trim() : null;
  const [received, entered, exceptions] = feed.sum;
  const check = feed.rows.find((r) => r.tone === 'rev');
  const order = feed.rows.find((r) => r.tag === 'SO');

  return (
    <ProductHero
      className="op-ph"
      trail={TRAILS.team('Operations & Manufacturing')}
      eyebrow={hero.eyebrow}
      title={rest !== null ? <><em>{ACCENT}</em>{NAME.slice(ACCENT.length)}</> : hero.title}
      tagline={(
        <>
          {rest}
          <span className="ph-sub-2"><Wheel lead={hero.wheelLead} words={hero.wheel} /></span>
        </>
      )}
      lead={hero.text}
      ctas={hero.ctas}
      figures={stats.items.slice(0, 3)}
      more={(
        <ul className="ph-links" aria-label={hero.jobsLabel}>
          {hero.jobs.map(([label, area]) => (
            <li key={label}><a href={`#uc-${area}`} onClick={(e) => openUseCase(e, area)}>{label}</a></li>
          ))}
        </ul>
      )}
      visual={(
        <>
          <HeroDesk
            title={`${feed.title}${feed.meta}`}
            status={feed.live}
            label={feed.label}
            kpis={[[received[0], received[1], 'ok'], entered, [exceptions[0], exceptions[1], 'warn']]}
            rows={feed.rows.map((r) => ({ ic: r.tag, title: r.main, sub: r.sub, st: r.st, tone: r.tone === 'rev' ? 'warn' : 'ok' }))}
            gap={1700}
          />
          {check && <HeroChip at="top" tone="warn" icon="alert" title={check.main} note={check.sub} />}
          {order && <HeroChip at="bottom" tone="ok" icon="check" title={order.main} note={order.sub} />}
        </>
      )}
      after={(
        <div className="wrap op-ph-after">
          <p className="op-trust">{hero.trust}</p>
          <ul className="op-stats" aria-label="Results">
            {stats.items.slice(3).map(([v, l]) => (
              <li key={l}><Counter value={v} /><span>{l}</span></li>
            ))}
          </ul>
          <p className="op-stats-note">{stats.note} <a href="#sources">{stats.noteLink}</a>.</p>
        </div>
      )}
    />
  );
}
