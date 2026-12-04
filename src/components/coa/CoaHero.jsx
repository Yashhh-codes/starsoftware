import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from './useLoop';
import CoaHeroBg from './CoaHeroBg';
import { keepIds } from '../../utils/keepIds';

// The COA page's opening: each test result drawn in its specification
// window. The approved range is a band, the result a marker that settles
// into it, and each test ticks in turn until the batch conforms.

// [test, result, specification, band [from, to] and result position, 0..1]
const TESTS = [
  ['Assay (HPLC)', '99.8%', '98.0 to 101.0%', [0.2, 0.8], 0.56],
  ['Water (KF)', '0.21%', 'max 0.5%', [0, 0.8], 0.34],
  ['Total impurities', '0.08%', 'max 0.5%', [0, 0.8], 0.13],
  ['E. coli', 'Absent', 'Absent in 1 g', null, 0],
];
const SUMMARY = `USP 2025 · ${TESTS.length} of ${TESTS.length} tests within limits`;

export default function CoaHero({ hero }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, TESTS.length + 1, { gap: 650, hold: 3600, threshold: 0.3 });
  const done = n > TESTS.length;
  return (
    <section className="cz-hero">
      <CoaHeroBg />
      <div className="wrap cz-hero-grid">
        <div className="cz-hero-copy">
          <p className="oa-k"><i aria-hidden="true" />{hero.kicker}</p>
          <h1>{hero.title[0]} <em>{hero.title[1]}</em></h1>
          <p className="cz-hero-p">{hero.text}</p>
          <div className="cz-hero-cta">
            <a className="btn btn-primary btn-lg" href="#try">Try it on a sample<Icon name="arr" /></a>
            <a className="btn btn-outline btn-lg" href="#decide">See how the AI decides</a>
          </div>
        </div>

        <div className="cz-spec" ref={ref} role="img" aria-label={hero.scan.label}>
          <div className="cz-spec-top">
            <div><b>{hero.scan.issuer}</b><small>{keepIds(hero.scan.meta.join(' · '))}</small></div>
            <span className="mh-bot"><i />Star AI</span>
          </div>
          <ul aria-hidden="true">
            {TESTS.map(([test, result, spec, band, at], i) => (
              <li key={test} className={n > i ? 'is-in' : undefined}>
                <div className="cz-spec-row">
                  <b>{test}</b>
                  <span>{result}</span>
                  <i className="cz-tick"><Icon name="check" /></i>
                </div>
                {band ? (
                  <div className="cz-bar">
                    <span className="cz-band" style={{ left: `${band[0] * 100}%`, width: `${(band[1] - band[0]) * 100}%` }} />
                    <span className="cz-mark" style={{ left: `${(n > i ? at : 0) * 100}%` }} />
                  </div>
                ) : (
                  <div className="cz-absent">Absent</div>
                )}
                <small>{spec}</small>
              </li>
            ))}
          </ul>
          <div className={`cz-spec-out${done ? ' is-in' : ''}`}>
            <span><Icon name="check" /></span>
            <div><b>{hero.scan.verdict[0]}</b><small>{keepIds(SUMMARY)} · {keepIds(hero.scan.release)}</small></div>
          </div>
        </div>
      </div>
    </section>
  );
}
