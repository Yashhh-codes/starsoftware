import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChecks, HeroChip, HeroWindow } from '../product-hero/ProductHero';
import { keepIds } from '../../utils/keepIds';

// The supplier onboarding page's opening, in the product pages' one hero
// (matched to the Star team's procurement hero): the promise on the left,
// with what the agent checks as a ✓ list under the buttons; on the right the Star team's context graph
// plays their seven frames (their words): the supplier's documents on the
// left, the checks on the right, each lighting up as the agent reaches it,
// until the vendor record is created.

const ACCENT = 'Supplier Onboarding';

// Node states so far: every frame up to `at` sets some nodes' states.
function statesAt(frames, at) {
  const out = {};
  for (let i = 0; i <= at; i += 1) Object.assign(out, frames[i].nodes);
  return out;
}

const STATE_LABEL = { a: 'reading', q: 'queued', ok: 'done', w: 'needs attention' };

export default function ObHero({ hero, trust }) {
  const ref = useRef(null);
  const { frames } = hero;
  const [n, setN] = useLoop(ref, frames.length, { gap: 3600, hold: 5200 });
  const at = Math.min(Math.max(n, 1), frames.length) - 1;
  const f = frames[at];
  const states = statesAt(frames, at);
  const docs = hero.nodes.filter((x) => x.kind === 'mail' || x.kind === 'doc');
  const checks = hero.nodes.filter((x) => !(x.kind === 'mail' || x.kind === 'doc'));
  const [before, after] = hero.title.includes(ACCENT) ? hero.title.split(ACCENT) : [hero.title, null];

  const node = (x) => {
    const st = states[x.id];
    return (
      <li key={x.id} className={`ob-node k-${x.kind}${st ? ` s-${st}` : ''}`}>
        <span className="ob-node-b">{st === 'ok' ? <Icon name="check" /> : st === 'w' ? <Icon name="alert" /> : x.badge}</span>
        <span className="ob-node-t"><b>{x.name}</b><small>{x.sub}</small></span>
        {st && <span className="sr-only">{STATE_LABEL[st]}</span>}
      </li>
    );
  };

  const last = frames[frames.length - 1];
  const warn = frames.find((x) => x.stage === 3);

  return (
    <ProductHero
      className="ob-hero"
      trail={TRAILS.products('Supplier Onboarding Automation')}
      title={after === null ? before : <>{before}<em>{ACCENT}</em>{after}</>}
      tagline={hero.subtitle}
      lead={hero.text}
      ctas={hero.ctas}
      below={<HeroChecks items={hero.tags} label={hero.tagsLabel} />}
      visual={(
        <div ref={ref}>
          <HeroWindow className="ob-graph" label={hero.label} title={keepIds(hero.graphTitle)} status={f.time} done={f.stage === 4}>
            <ol className="ob-graph-steps">
              {hero.steps.map((s, i) => (
                <li key={s} className={f.stage > i ? 'is-done' : f.stage === i ? 'is-now' : undefined}>
                  <button type="button" onClick={() => setN(frames.findIndex((x) => x.stage === i) + 1)}>{s}</button>
                </li>
              ))}
            </ol>
            <div className="ob-graph-cols">
              <ul aria-label="Documents">{docs.map(node)}</ul>
              <ul aria-label="Checks">{checks.map(node)}</ul>
            </div>
            <div className="ob-graph-now" key={at} aria-live="polite">
              <p className="ob-graph-file"><Icon name="doc" />{f.file}</p>
              <p className="ob-graph-h"><span>{f.no}</span>{f.title}</p>
              <p className="ob-graph-p">{f.text}</p>
              <p className={`ob-graph-st${f.stage === 3 ? ' is-warn' : ''}`}><i />{f.status}</p>
            </div>
            <p className="ob-graph-cap">{hero.caption}</p>
          </HeroWindow>
          {warn && <HeroChip at="top" tone="warn" icon="alert" title={warn.title} note={warn.status} />}
          <HeroChip at="bottom" tone="ok" icon="check" title={last.status} note={last.time} />
        </div>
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
