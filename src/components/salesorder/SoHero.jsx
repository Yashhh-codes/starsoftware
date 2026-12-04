import React from 'react';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';
import { DEMO_PATH, SAMPLE_URL } from '../../data/demo';

// The sales order page's opening, in the site's one product hero (matched
// to the Star team's procurement hero): the product name as the headline
// with the rest of the title as the tagline, the lead and three of the
// page's figures; on the right the Star team's live order desk (their
// example orders) as the procurement desk, each order's steps (ingested,
// extracted, checked, created, held or answered) in the panel under it,
// with two of its outcomes as chips.

export const ctaHref = (k) => (k === 'demo' ? DEMO_PATH : SAMPLE_URL);

const NAME = 'Sales order automation';
const ACCENT = 'Sales order';
const strip = (s) => s.replace(/^✓\s*/, '');
const last = (steps) => strip(steps[steps.length - 1][0]);

export default function SoHero({ hero, figures }) {
  const { feed } = hero;
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).trim() : null;
  const [created, held] = feed.items;

  return (
    <ProductHero
      className="so-ph"
      trail={TRAILS.products('Sales Order Automation')}
      eyebrow={hero.eyebrow}
      title={rest !== null ? <><em>{ACCENT}</em>{NAME.slice(ACCENT.length)}</> : hero.title}
      tagline={rest}
      lead={hero.lead}
      ctas={hero.ctas.map(([label, k]) => [label.replace(/\s*→$/, ''), ctaHref(k)])}
      figures={figures}
      below={<p className="ph-note">{feed.caption}</p>}
      visual={(
        <>
          <HeroDesk
            title={feed.bar}
            status={feed.live}
            label={`Animation: ${feed.label}`}
            kpis={feed.sum.map(([l, v, k]) => [v, l, k || undefined])}
            rows={feed.items.map((it) => {
              const end = it.steps[it.steps.length - 1];
              return {
                ic: it.time,
                title: it.title,
                sub: it.sub,
                st: strip(end[0]),
                tone: end[1] === 'warn' ? 'warn' : 'ok',
                checks: it.steps.map(([t, kind]) => [strip(t), kind === 'warn' ? 'warn' : 'ok']),
              };
            })}
            gap={2000}
          />
          <HeroChip at="top" tone="ok" icon="check" title={last(created.steps)} note={created.title} />
          <HeroChip at="bottom" tone="warn" icon="clock" title={last(held.steps)} note={held.title} />
        </>
      )}
    />
  );
}
