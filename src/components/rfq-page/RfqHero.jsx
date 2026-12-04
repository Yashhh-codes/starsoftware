import React from 'react';
import { FlowSteps } from '../certs/RfqSections';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroDesk } from '../product-hero/ProductHero';

// The RFQ page's opening, in the product pages' one hero (matched to the
// Star team's procurement hero): the promise on the left with three of the
// page's ROI figures (the RFQ-to-quote steps sit under the first screen);
// on the right the RFQ package as the procurement desk (the investigation section's own
// figures): what arrived across the top, then the intake agent and the four
// specialist agents, one at a time, their findings in the panel.
const ACCENT = 'production-ready quotes';
const initials = (s) => s.split(' ').filter((w) => !/agent/i.test(w)).map((w) => w[0]).join('').toUpperCase().slice(0, 3);

export default function RfqHero({ hero, investigation, figures }) {
  const [intake, summary, detail] = investigation.intake;
  const [bad] = investigation.risks;
  const history = investigation.agents.find(([name]) => /historical/i.test(name));
  const rows = [
    { ic: initials(intake), title: intake, sub: summary, st: summary.split(' · ')[0], tone: 'ok', checks: [...summary.split(' · '), ...detail.split(' · ')].map((t) => [t, 'ok']) },
    ...investigation.agents.map(([name, found, , c]) => ({
      ic: initials(name), c, title: name, sub: found.slice(1).join(' · '), st: found[0], tone: 'ok', checks: found.map((t) => [t, 'ok']),
    })),
  ];

  return (
    <ProductHero
      className="rp-hero"
      trail={TRAILS.products('RFQ to Quote')}
      eyebrow={hero.kicker}
      title={hero.title[0].includes(ACCENT) ? <>{hero.title[0].split(ACCENT)[0]}<em>{ACCENT}</em>{hero.title[0].split(ACCENT)[1]}</> : hero.title[0]}
      tagline={hero.title[1]}
      lead={hero.text}
      ctas={[['Book a demo', '#contact'], ['See how it works', '#investigation']]}
      figures={figures}
      more={<FlowSteps />}
      visual={(
        <>
          <HeroDesk
            title="RFQ-2291 · Northline Fabrication"
            label={investigation.heading[1]}
            kpis={investigation.inputs.slice(0, 3).map(([big, name]) => [big, name])}
            rows={rows}
            gap={2000}
          />
          <HeroChip at="top" tone="warn" icon="alert" title={bad[0]} note={bad[2]} />
          {history && <HeroChip at="bottom" tone="ok" icon="check" title={history[1][0]} note={history[1][history[1].length - 1]} />}
        </>
      )}
    />
  );
}
