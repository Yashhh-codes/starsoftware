import React from 'react';
import Icon from '../home/Icon';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';

// The AR page's opening, in the product pages' one hero (matched to the
// Star team's procurement hero): the product name as the headline with the
// rest of the title as the tagline, the lead, three of the page's figures
// and the ERPs it posts to; on the right the Star team's hero example as
// the procurement desk — one remittance read, matched to six invoices, a
// short pay coded, the receipt posted and a payment request sent. The jump
// links to the five capabilities sit right under the first screen.
const NAME = 'Accounts receivable automation';
const ACCENT = 'Accounts receivable';
const TONE = { ok: 'ok', warn: 'warn', info: 'brand' };

// "Last updated 30 October 2026 · Star Software", with the date as a <time>.
function Updated({ text, iso }) {
  const [before, date, after] = text.split(/(\d{1,2} \w+ \d{4})/);
  return <p className="ph-fine"><Icon name="clock" />{before}<time dateTime={iso}>{date}</time>{after}</p>;
}

export default function ArHero({ hero, trust, anim, figures }) {
  const rest = hero.title.startsWith(NAME) ? hero.title.slice(NAME.length).trim() : null;
  const short = anim.steps.find((s) => s[3] === 'warn');
  const posted = anim.steps.find((s) => /posted/i.test(s[1]));
  return (
    <ProductHero
      className="ar-hero"
      id="top"
      trail={TRAILS.products('AR Automation')}
      eyebrow={hero.kicker}
      title={rest === null ? hero.title : <><em>{ACCENT}</em>{NAME.slice(ACCENT.length)}</>}
      tagline={rest}
      lead={hero.lede}
      ctas={hero.ctas}
      figures={figures}
      below={<p className="ph-note">{hero.erps}</p>}
      more={(
        <>
          <nav className="ph-links" aria-label={hero.pillsLabel}>
            {hero.pills.map(([label, href], i) => (
              <a key={href} href={href}><span>{String(i + 1).padStart(2, '0')}</span>{label}</a>
            ))}
          </nav>
          <Updated text={hero.updated} iso={hero.updatedIso} />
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
          {short && <HeroChip at="top" tone="warn" icon="alert" title={short[1]} note={short[4]} />}
          {posted && <HeroChip at="bottom" tone="ok" icon="check" title={posted[1]} note={posted[4]} />}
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
