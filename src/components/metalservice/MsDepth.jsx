import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Html } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Reading is step one. Deciding is the point." The four levels as depth:
// stacked bands that darken from Read (white) to Decide (deep indigo), with
// a rail down the left that the document follows level by level. Under Read
// a dashed line crosses the card where most OCR tools stop; the rail runs on
// through it. Each level keeps all its words on the page; beside them, its
// example (the page's own words) with a small drawing of that example's own
// figures: six lines read, a price 5.2% over contract, 14 of 14 orders, a
// hold stamp. The levels light up in turn while on screen; the build writes
// them all lit.

function Example({ kind, text }) {
  let draw = null;
  if (kind === 'read') {
    draw = (
      <span className="ms-ex-read">
        <span className="ms-ex-doc"><Icon name="doc" /></span>
        <span className="ms-ex-lines">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ '--i': i }} />)}</span>
      </span>
    );
  } else if (kind === 'warn') {
    draw = (
      <span className="ms-ex-warn">
        <i className="b-contract" />
        <i className="b-po" />
      </span>
    );
  } else if (kind === 'hist') {
    draw = <span className="ms-ex-hist">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ '--i': i }} />)}</span>;
  } else if (kind === 'dec') {
    draw = <span className="ms-ex-dec"><b>Hold</b></span>;
  }
  return (
    <div className={`ms-ex k-${kind}`}>
      <span className="ms-ex-draw" aria-hidden="true">{draw}</span>
      <p className="ms-ex-txt">{text}</p>
    </div>
  );
}

export default function MsDepth({ s, band = false }) {
  const ref = useRef(null);
  // 0 nothing yet, 1..4 the levels reached in turn
  const [n] = useFinalLoop(ref, s.levels.length, { gap: 1500, hold: 4400, threshold: 0.3 });

  return (
    <section className={`sec ms-depth${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ms-depth-card" ref={ref}>
          <ol className="ms-levels">
            {s.levels.map((lv, i) => {
              const on = n > i;
              return (
                <li key={lv.title} className={`ms-lv d-${i + 1}${on ? ' is-on' : ''}${n === i + 1 ? ' is-now' : ''}${lv.stop ? ' has-stop' : ''}`}>
                  <span className="ms-lv-rail" aria-hidden="true"><b>{lv.n}</b></span>
                  <h3 className="ms-lv-title"><span className="sr-only">{lv.n}. </span>{lv.title}</h3>
                  <p className="ms-lv-text">{lv.text}</p>
                  <Example kind={lv.exKind} text={lv.ex} />
                  {lv.stop && (
                    <p className="ms-lv-stop"><span>{lv.stop}</span></p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <div className="ms-depth-ctrl">
          <span className="ms-depth-ctrl-ic" aria-hidden="true"><Icon name="shield" /></span>
          <Html html={s.ctrl} />
        </div>
      </div>
    </section>
  );
}
