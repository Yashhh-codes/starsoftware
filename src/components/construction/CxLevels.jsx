import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Html } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Reading is step one. Deciding is the point." The lede says the bots go
// "through four levels", so the section is a building section drawing with
// four levels, built from the ground up: Read on the ground floor, then
// Verify, Remember and Decide above it. Each floor carries its level's
// words and its example; as a level is reached its steel columns rise, its
// slab is poured and its example is set on the floor. Where most OCR tools
// stop is marked as a datum line on top of the ground floor. Every word is
// on the page from the start (the drawing's unbuilt parts are blueprint
// dashes); the levels build in turn while on screen, and the build writes
// the finished building.

const ICONS = { read: 'doc', warn: 'alert', hist: 'clock', dec: 'route' };

export default function CxLevels({ s, band = false }) {
  const ref = useRef(null);
  // 0 nothing built yet, 1..4 the levels reached in turn
  const [n] = useFinalLoop(ref, s.levels.length, { gap: 1500, hold: 4600, threshold: 0.3 });

  return (
    <section className={`sec cx-lad${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="cx-bldg" ref={ref}>
          <div className={`cx-roof${n >= s.levels.length ? ' is-on' : ''}`} aria-hidden="true" />
          <ol className="cx-floors">
            {s.levels.map((lv, i) => (
              <li key={lv.title} className={`cx-fl${n > i ? ' is-on' : ''}${n === i + 1 ? ' is-now' : ''}`}>
                {lv.stop && <p className="cx-fl-stop"><span>{lv.stop}</span></p>}
                <div className="cx-fl-mk">
                  <span className="cx-datum" aria-hidden="true" />
                  <span className="cx-fl-lv" aria-hidden="true">Level {lv.n}</span>
                  <h3><span className="sr-only">{lv.n} </span>{lv.title}</h3>
                </div>
                <div className="cx-fl-bay">
                  <i className="cx-col is-l" aria-hidden="true" />
                  <i className="cx-col is-r" aria-hidden="true" />
                  <i className="cx-slab" aria-hidden="true" />
                  <p>{lv.text}</p>
                  <span className={`cx-fl-ex k-${lv.exKind}`}><Icon name={ICONS[lv.exKind] || 'check'} />{lv.ex}</span>
                </div>
              </li>
            ))}
          </ol>
          <div className="cx-ground" aria-hidden="true" />
        </div>
        <div className="cx-lad-ctrl">
          <span className="cx-lad-ctrl-ic" aria-hidden="true"><Icon name="user" /></span>
          <Html html={s.ctrl} />
        </div>
      </div>
    </section>
  );
}
