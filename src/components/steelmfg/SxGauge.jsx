import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Html } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Reading is step one. Deciding is the point." The four levels as one
// depth gauge: a bar in four quarters, Read, Verify, Remember, Decide. An
// amber marker stands at the end of the first quarter, where most OCR tools
// stop; Star's fill and needle sweep on through all four. Each level hangs
// under its quarter: its example (the page's own words) as a tag, its title
// and its words. The needle moves a quarter at a time while on screen; the
// build writes it at the end, every level lit.

const TAG_ICON = { read: 'doc', warn: 'alert', hist: 'clock', dec: 'shield' };

// words with a hyphen ("A500-C", "re-cert") never break at the hyphen
function keepWhole(text) {
  return text.split(/(\s+)/).map((w, i) => (w.includes('-') ? <span key={i} className="sx-nb">{w}</span> : w));
}

export default function SxGauge({ s, band = false }) {
  const ref = useRef(null);
  const count = s.levels.length;
  const stop = s.levels.find((x) => x.stop)?.stop;
  // n quarters filled: 0, then one at a time up to all four
  const [n] = useFinalLoop(ref, count, { gaps: [1500, 1200, 1200], hold: 4200, threshold: 0.3 });

  return (
    <section className={`sec sx-depth-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`sx-depth at-${n}`} ref={ref} style={{ '--n': n }}>
          <div className="sx-gauge">
            {stop && <span className="sx-gauge-ocr"><b>{stop}</b></span>}
            <div className="sx-gauge-track" aria-hidden="true">
              <i className="sx-gauge-fill" />
              <i className="sx-gauge-cuts" />
              <span className="sx-gauge-star">STAR AI BOTS</span>
              <span className="sx-gauge-run"><i className="sx-gauge-head" /></span>
            </div>
            <div className="sx-gauge-scale" aria-hidden="true" />
          </div>

          <ol className="sx-depth-cols">
            {s.levels.map((x, i) => (
              <li key={x.title} className={i < n ? 'is-on' : undefined} style={{ '--i': i }}>
                <h3>
                  <span className="sx-depth-meter" aria-hidden="true">{s.levels.map((y, j) => <i key={y.n} className={j <= i ? 'is-in' : undefined} />)}</span>
                  <span className="sx-depth-n">{x.n}</span>{' '}
                  {x.title}
                </h3>
                <p className={`sx-depth-tag k-${x.exKind}`}><Icon name={TAG_ICON[x.exKind] || 'check'} /><span>{keepWhole(x.ex)}</span></p>
                <p className="sx-depth-txt">{keepWhole(x.text)}</p>
              </li>
            ))}
          </ol>

          <div className="sx-depth-ctrl">
            <span className="sx-depth-ctrl-ic" aria-hidden="true"><Icon name="shield" /></span>
            <Html html={s.ctrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
