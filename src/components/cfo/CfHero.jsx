import React, { useEffect, useState } from 'react';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The CFO page's opening, in the site's one hero (matched to the Star
// team's procurement hero): the short headline, the rest of the title and
// the rotating line of what the agents do as the tagline, the lead and the
// first three of the page's figures on the left; on the right the Star
// team's "Finance agent activity" feed as the procurement desk (their six
// events, the day's totals across the top). Two chips repeat two of the
// feed's own events. The jobs and the trust line sit under the first
// screen.
const NAME = 'Finance automation for CFOs';
const ACCENT = 'Finance automation';
const TONE = { ok: 'ok', hold: 'warn', rev: 'brand' };

// The rotating line: inline spans only; with reduced motion the first
// phrase stays.
function Wheel({ lead, words }) {
  const reduce = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <>
      <span>{lead}</span>{' '}
      <span className="cf-wheel-w" aria-hidden="true"><span key={i}>{words[i]}</span></span>
      <span className="sr-only">{words.join(', ')}</span>
    </>
  );
}

const noArrow = (label) => label.replace(/\s*→\s*$/, '');

export default function CfHero({ hero, figures }) {
  const { feed } = hero;
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).replace(/^:\s*/, '') : null;
  const blocked = feed.rows.find((r) => r.tag === 'DUP');
  const cash = feed.rows.find((r) => r.tag === 'CASH');

  return (
    <ProductHero
      className="cf-ph"
      trail={TRAILS.team('CFO & Finance')}
      eyebrow={hero.eyebrow}
      title={rest !== null ? <><em>{ACCENT}</em>{NAME.slice(ACCENT.length)}</> : hero.title}
      tagline={(
        <>
          {rest}
          <span className="ph-sub-2"><Wheel lead={hero.wheelLead} words={hero.wheel} /></span>
        </>
      )}
      lead={hero.lead}
      ctas={hero.ctas.map(([label, href]) => [noArrow(label), href])}
      figures={figures}
      more={(
        <ul className="ph-links cf-ph-jobs" aria-label={hero.jobsLabel}>
          {hero.jobs.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
        </ul>
      )}
      visual={(
        <>
          <HeroDesk
            title={`${feed.title} · ${feed.when}`}
            status={feed.live}
            label={feed.label}
            kpis={feed.sums}
            rows={feed.rows.map((r) => ({ ic: r.tag, title: r.text, sub: r.sub, st: r.st, tone: TONE[r.kind] || 'ok' }))}
          />
          {blocked && <HeroChip at="top" tone="warn" icon="x" title={blocked.sub.split(' · ').pop()} note={blocked.text} />}
          {cash && <HeroChip at="bottom" tone="ok" icon="check" title={cash.sub.split(' · ')[0]} note={cash.text} />}
        </>
      )}
      after={<div className="wrap"><p className="cf-ph-trust">{hero.trust}</p></div>}
    />
  );
}
