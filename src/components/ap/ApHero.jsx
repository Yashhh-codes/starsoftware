import React from 'react';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';
import { film } from '../../data/apFilm';
import { stats } from '../../data/apPage';
import ApFilm from './ApFilm';

// The AP page's opening, in the product pages' one hero (matched to the
// Star team's procurement hero): the promise on the left with three of the
// page's figures; on the right the AP agent working one invoice
// (INV-48213) through its nine steps as the procurement desk, in the
// walkthrough's own words (data/apFilm). Below the hero, the Star team's
// walkthrough itself (their GIF, rebuilt in HTML as ApFilm) and the
// customer names.
const ACCENT = 'AP automation';
const STEPS = film.steps;

export default function ApHero({ hero, logos }) {
  const [, after] = hero.title.split(ACCENT);
  const [caption, touches] = hero.video.caption;

  return (
    <>
      <ProductHero
        className="ax-hero"
        trail={TRAILS.products('AP Automation')}
        title={hero.title.startsWith(ACCENT) ? <><em>{ACCENT}</em>{after}</> : hero.title}
        lead={hero.text}
        ctas={hero.ctas}
        figures={stats.items.slice(0, 3)}
        below={<p className="ph-note">{hero.note}</p>}
        visual={(
          <>
            <HeroDesk
              dense
              className="ax-desk"
              title={`${caption.split(' · ')[0]} · INV-48213`}
              status={touches}
              label={caption}
              gap={1500}
              rows={STEPS.map(([tab, file, working, ok, , title, text], i) => ({
                ic: String(i + 1).padStart(2, '0'),
                title,
                sub: ok || file,
                st: tab,
                tone: 'ok',
                checks: [[working, 'ok'], [text, 'ok']],
              }))}
            />
            <HeroChip at="top" tone="ok" icon="check" title={STEPS[6][3]} note={STEPS[6][1]} />
            <HeroChip at="bottom" tone="brand" icon="pulse" title={touches} note={STEPS[8][3]} />
          </>
        )}
      />

      <div className="ax-film-band">
        <div className="wrap">
          <ApFilm caption={hero.video.caption} />

          <div className="ax-logos" aria-label="Customers">
            <p>{logos.text}</p>
            <ul>{logos.names.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </div>
    </>
  );
}
