import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Html } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Reading is step one. Deciding is the point." drawn as what it says: a
// staircase of four steps rising left to right (read, verify, remember,
// decide), each with its example sitting on its tread and its words under
// it. A dashed barrier after the first step marks where most OCR tools
// stop. The bot climbs: each step lights in turn, the last one holds, then
// the climb starts again. Every level is on the page at once (no tabs), and
// the build writes the finished climb into the HTML. All words are the Star
// team's, unchanged.

const ICON = { read: 'doc', warn: 'alert', hist: 'clock', dec: 'route' };

export default function MfLadder({ s, band = false }) {
  const ref = useRef(null);
  const steps = s.levels.length;
  const [n] = useFinalLoop(ref, steps, { gap: 1300, hold: 4200, threshold: 0.3 });

  return (
    <section className={`sec mf-lad${band ? ' is-band' : ''}`} ref={ref}>
      <div className="wrap">
        <div className="mf-lad-head">
          <div>
            <p className="ix-kicker">{s.eyebrow}</p>
            <h2>{s.heading}</h2>
          </div>
          <p className="ix-lede">{s.lede}</p>
        </div>

        <ol className="mf-stairs">
          {s.levels.map((x, i) => {
            const state = i === n - 1 ? 'is-now' : i < n ? 'is-done' : 'is-ahead';
            return (
              <li key={x.title} className={`mf-step ${state}${i === 0 ? ' is-ocr' : ''}`} style={{ '--i': i }}>
                <div className="mf-step-rise">
                  {x.stop && <p className="mf-stop"><span>{x.stop}</span></p>}
                  <p className={`mf-step-ex x-${x.exKind}`}>
                    <Icon name={ICON[x.exKind] || 'check'} />{x.ex}
                  </p>
                  <div className="mf-step-block">
                    <h3><span>{x.n}</span>{x.title}</h3>
                  </div>
                </div>
                <p className="mf-step-txt">{x.text}</p>
              </li>
            );
          })}
        </ol>

        <div className="mf-lad-ctrl">
          <span aria-hidden="true"><Icon name="shield" /></span>
          <Html html={s.ctrl} />
        </div>
      </div>
    </section>
  );
}
