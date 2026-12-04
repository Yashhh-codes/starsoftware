import React, { useRef } from 'react';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChecks, HeroChip, HeroWindow } from '../product-hero/ProductHero';
import useLoop from '../coa/useLoop';

// The sales & estimating page's opening, in the one shared hero (matched to
// the Star team's procurement hero): the first half of the promise as the
// headline and the rest as the tagline, the lead and the first three of
// their figures (with their sources); on the right the Star team's console
// as a white app window: their RFQ email is read, each line is matched and
// priced in turn, the total and margin land, and the quote goes out. Under
// the first screen, the roles it is built for and their other three
// figures as one white strip.
const SPLIT = ', and answer every RFQ first';
const ACCENT = 'Quote in minutes';

// The clock beside the total, at each step of the run (it ends on the
// team's 01:48).
const CLOCK = ['00:00', '00:21', '00:46', '01:09', '01:27', '01:40', '01:48'];

const noArrow = (label) => label.replace(/\s*→\s*$/, '');

export default function EsHero({ hero, stats }) {
  const ref = useRef(null);
  const c = hero.console;
  const steps = c.lines.length + 2; // the lines, then the total, then sent
  const [n] = useLoop(ref, steps, { gap: 950, hold: 4200, threshold: 0.2 });
  const [head, tail] = hero.title.includes(SPLIT) ? [hero.title.slice(0, hero.title.indexOf(SPLIT) + 1), SPLIT.slice(2)] : [hero.title, null];
  const shown = stats.slice(0, 3);
  const sources = [...new Set(shown.map((s) => s.source))].join(' · ');
  const sent = n >= steps;
  const totalIn = n >= c.lines.length + 1;

  return (
    <ProductHero
      className="es-ph"
      trail={TRAILS.team('Sales & Estimating')}
      eyebrow={hero.eyebrow}
      title={head.startsWith(ACCENT) ? <><em>{ACCENT}</em>{head.slice(ACCENT.length)}</> : head}
      tagline={tail}
      lead={hero.text}
      ctas={hero.ctas.map(([label, href]) => [noArrow(label), href])}
      figures={shown.map((s) => [s.value, s.label])}
      below={<p className="ph-fine">{sources}</p>}
      more={<HeroChecks items={hero.roles} label={hero.rolesLabel} />}
      visual={(
        <div ref={ref}>
          <HeroWindow className="es-console" title={c.top} status={c.live} done={sent} label={c.label}>
            <div className="es-mail">
              <p className="es-mail-from">{c.from}</p>
              <p className="es-mail-sub">{c.subject}</p>
              <pre>{c.body}</pre>
            </div>
            <ol className="es-cl">
              {c.lines.map((l, i) => (
                <li key={l.raw} className={i < n ? 'is-in' : undefined}>
                  <span className="es-cl-raw">{l.raw}</span>
                  <span className="es-cl-match">
                    <b>{l.item}</b>
                    <small>{l.sub}</small>
                    <em className={`es-tag t-${l.tone}`}>{l.tag}</em>
                  </span>
                  <span className="es-cl-price">{l.price}</span>
                </li>
              ))}
            </ol>
            <div className={`es-console-foot${totalIn ? ' is-in' : ''}`}>
              <span><span className="es-timer">{CLOCK[Math.min(n, CLOCK.length - 1)]}</span> · {c.margin}</span>
              <b>{c.total}</b>
            </div>
            <p className="sr-only">{c.created}. {c.sent}</p>
          </HeroWindow>
          <HeroChip at="top" tone="brand" icon="check" title={c.lines[0].tag} note={c.lines[0].item} />
          <HeroChip at="bottom" tone="ok" icon="check" title={c.sent.replace(/\s*✓$/, '')} note={c.created} />
        </div>
      )}
      after={(
        <div className="wrap es-ph-after">
          <ul className="es-stats">
            {stats.slice(3).map((s) => (
              <li key={s.value}>
                <b>{s.value}</b>
                <span>{s.label}</span>
                <em>{s.source}</em>
              </li>
            ))}
          </ul>
          <p className="es-trust">{hero.trust}</p>
        </div>
      )}
    />
  );
}
