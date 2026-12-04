import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import PrHeroBg from './PrHeroBg';

// The procurement page's opening: the promise beside a buyer at her desk,
// over a violet supplier network. On the photo, the Star team's supplier
// onboarding example plays step by step (their seven frames, their words):
// file, status and what happens at each step. The workflow tags read as a
// quiet line and the deep-dive link sits under the buttons, so the photo
// carries one card only.
export default function PrHero({ hero, trust }) {
  const ref = useRef(null);
  const frames = hero.frames;
  const [n, setN] = useLoop(ref, frames.length, { gap: 3600, hold: 4800 });
  const at = Math.min(Math.max(n, 1), frames.length) - 1;
  const f = frames[at];

  return (
    <section className="pr-hero">
      <PrHeroBg />
      <div className="wrap pr-hero-grid">
        <div className="pr-hero-copy">
          <p className="pr-kicker">{hero.kicker}</p>
          <h1>{hero.title}</h1>
          <p className="pr-hero-sub">{hero.subtitle}</p>
          <p className="pr-hero-p">{hero.text}</p>
          <div className="pr-hero-cta">
            <a className="btn btn-primary btn-lg" href={hero.ctas[0][1]}>{hero.ctas[0][0]}<Icon name="arr" /></a>
            <a className="btn btn-outline btn-lg" href={hero.ctas[1][1]}>{hero.ctas[1][0]}</a>
          </div>
          <ul className="pr-tags" aria-label="Procurement workflows covered">{hero.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <Link className="pr-deep" to={hero.deepDive[2]}><b>{hero.deepDive[0]}</b><span>{hero.deepDive[1]}</span><Icon name="arr" /></Link>
        </div>

        <div className="pr-hero-media" ref={ref}>
          <img src="/procurement/img/pr-hero.webp" alt="A procurement buyer comparing supplier quotes at her desk" width="1088" height="608" fetchpriority="high" />
          <figure className="pr-onb" aria-label={hero.label}>
            <ol className="pr-onb-steps">
              {hero.steps.map((s, i) => (
                <li key={s} className={f.stage > i ? 'is-done' : f.stage === i ? 'is-now' : undefined}>
                  <button type="button" onClick={() => setN(frames.findIndex((x) => x.stage === i) + 1)}>{s}</button>
                </li>
              ))}
            </ol>
            <div className="pr-onb-body" key={at}>
              <p className="pr-onb-file"><Icon name="doc" />{f.file}</p>
              <p className="pr-onb-h"><span>{f.no}</span>{f.title}</p>
              <p className="pr-onb-p">{f.text}</p>
              <p className="pr-onb-st"><i />{f.status}<em>{f.time}</em></p>
            </div>
            <figcaption>{hero.caption}</figcaption>
          </figure>
        </div>
      </div>

      <div className="wrap pr-trust" aria-label="Customers">
        <span>{trust.label}</span>
        <ul>{trust.names.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  );
}
