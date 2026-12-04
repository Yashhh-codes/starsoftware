import React from 'react';
import { Html } from './parts';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';

// The cash application page's opening, in the product pages' one hero
// (matched to the Star team's procurement hero): the product name as the
// headline with the rest of the title as the tagline, the first line of the
// lead, the page's three figures; on the right the Star team's live
// workspace (lockbox in, EDI read, match, short pay coded, receipts posted,
// confirmations sent) as the procurement desk. The rest of the lead and the
// jump links sit right under the first screen.
const NAME = 'AI cash application software';
const ACCENT = 'cash application';
const TONE = { ok: 'ok', warn: 'warn', info: 'brand' };

export default function CaHero({ hero, trust, anim, figures }) {
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).trim() : null;
  const short = anim.steps.find((s) => s[3] === 'warn');
  const posted = anim.steps.find((s) => /posted/i.test(s[1]));
  const [pre, post] = NAME.split(ACCENT);
  return (
    <ProductHero
      className="ca-hero"
      trail={TRAILS.products('Cash Application')}
      eyebrow={hero.kicker}
      title={rest !== null ? <>{pre}<em>{ACCENT}</em>{post}</> : hero.title}
      tagline={rest}
      lead={hero.lead}
      ctas={hero.ctas}
      figures={figures}
      below={<Html className="ph-note ca-hero-part" html={hero.part} />}
      more={(
        <>
          <nav className="ph-links" aria-label={hero.pillsLabel}>
            {hero.pills.map(([t, href], i) => <a key={href} href={href}><span>{String(i + 1).padStart(2, '0')}</span>{t}</a>)}
          </nav>
          <p className="ph-fine">{hero.updated}</p>
        </>
      )}
      visual={(
        <>
          <HeroDesk
            title={anim.title}
            status={anim.tag}
            label={anim.alt}
            kpis={anim.foot.map((f) => { const [l, v] = f.split(': '); return [v, l]; })}
            rows={anim.steps.map(([time, title, sub, kind, label]) => ({ ic: time, title, sub, st: label, tone: TONE[kind] || 'ok' }))}
          />
          {short && <HeroChip at="top" tone="warn" icon="alert" title={short[1]} note={short[2]} />}
          {posted && <HeroChip at="bottom" tone="ok" icon="check" title={posted[1]} note={posted[2]} />}
        </>
      )}
      after={(
        <div className="wrap ph-trust" aria-label="Customers">
          <span>{trust.label}</span>
          <ul>{trust.names.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      )}
    />
  );
}
