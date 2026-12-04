import React, { useEffect, useState } from 'react';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// The Quality page's opening, in the site's one hero (matched to the Star
// team's procurement hero): the short headline, the rest of the title and
// the words that turn over ("AI agents that ...") as the tagline, the lead
// and the first three of the page's figures on the left; on the right the
// quality agents' activity for the day as the procurement desk. The six
// jobs and who uses it sit under the first screen.
const NAME = 'Quality and compliance automation';
const ACCENT = 'Quality and compliance';
const TONE = { ok: 'ok', hold: 'warn', rev: 'brand' };
const sentence = (s) => s.charAt(0) + s.slice(1).toLowerCase();

// Inline only: it sits inside ProductHero's <p className="ph-sub">.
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
      <span className="qc-wheel-w" aria-hidden="true"><span key={i}>{words[i]}</span></span>
      <span className="sr-only">{words.join(', ')}</span>
    </>
  );
}

export default function QcHero({ hero, figures }) {
  const { feed } = hero;
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).replace(/^,\s*/, '') : null;
  const ctas = hero.ctas.map(([label, href]) => [label.replace(/\s*→$/, ''), href]);
  const [ok] = feed.rows;
  const hold = feed.rows.find((r) => r.tone === 'hold');
  return (
    <ProductHero
      className="qc-ph"
      trail={TRAILS.team('Quality & Compliance')}
      eyebrow={hero.eyebrow}
      title={rest !== null ? <><em>{ACCENT}</em>{NAME.slice(ACCENT.length)}</> : hero.title}
      tagline={(
        <>
          {rest}
          <span className="ph-sub-2"><Wheel lead={hero.wheelLead} words={hero.wheel} /></span>
        </>
      )}
      lead={hero.lead}
      ctas={ctas}
      figures={figures}
      more={(
        <div className="ph-links" aria-label={hero.jobsLabel} role="group">
          {hero.jobs.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
        </div>
      )}
      visual={(
        <>
          <HeroDesk
            title={`${feed.title} · ${feed.when}`}
            status={feed.live}
            label={feed.label}
            kpis={feed.sum}
            rows={feed.rows.map((r) => ({ ic: r.tag, title: r.text, sub: r.small, st: r.status, tone: TONE[r.tone] || 'ok' }))}
          />
          <HeroChip at="top" tone="ok" icon="check" title={sentence(ok.status)} note={ok.text} />
          {hold && <HeroChip at="bottom" tone="warn" icon="alert" title={sentence(hold.status)} note={hold.text} />}
        </>
      )}
      after={<div className="wrap"><p className="qc-trust">{hero.trust}</p></div>}
    />
  );
}
