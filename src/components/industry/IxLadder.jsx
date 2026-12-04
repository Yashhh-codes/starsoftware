import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useInView } from '../../hooks/useHomeMotion';
import { Head, Html, onTabKeys, useCycle } from './parts';

// How the bots think, as a ladder of four rungs: read, verify, remember,
// decide. The rungs are steps to click through (they climb by themselves
// until someone picks one). The chosen rung's words sit beside a drawn
// document that changes with it: lines read, then checked, then compared
// with the past, then stamped with the decision. A marker after the first
// rung shows where most OCR tools stop.

const KINDS = ['read', 'warn', 'hist', 'dec'];

function Sheet({ level, ex }) {
  return (
    <div className={`ix-lad-sheet l-${level}`} aria-hidden="true">
      <div className="ix-lad-paper">
        <i className="w1" /><i className="w2" /><i className="w3" /><i className="w4" /><i className="w5" />
        <span className="ix-lad-scan" />
        <span className="ix-lad-ticks"><b><Icon name="check" /></b><b><Icon name="check" /></b><b className="is-w"><Icon name="alert" /></b><b><Icon name="check" /></b></span>
      </div>
      <div className="ix-lad-past"><i /><i /><i /></div>
      <div className="ix-lad-stamp"><Icon name="checkSquare" /></div>
      <p className={`ix-lad-ex x-${ex.kind}`} key={ex.text}>{ex.text}</p>
    </div>
  );
}

export default function IxLadder({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.35 });
  const [at, pick] = useCycle(s.levels.length, 4200, onScreen);
  const lv = s.levels[at];
  const level = Math.max(0, KINDS.indexOf(lv.exKind));

  return (
    <section className={`sec ix-lad${band ? " is-band" : ""}`} ref={ref}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-lad-rungs" role="tablist" aria-label={s.eyebrow} style={{ '--at': at }}>
          {s.levels.map((x, i) => (
            <React.Fragment key={x.title}>
              <button
                type="button"
                role="tab"
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={i < at ? 'is-past' : undefined}
                onClick={() => pick(i)}
                onKeyDown={(e) => onTabKeys(e, s.levels.length, at, pick)}
              >
                <span>{x.n}</span>{x.title}
              </button>
              {x.stop && <span className="ix-lad-stop">{x.stop}</span>}
            </React.Fragment>
          ))}
        </div>
        <div className="ix-lad-panel" role="tabpanel" key={at}>
          <div className="ix-lad-copy">
            <h3><span>{lv.n}</span>{lv.title}</h3>
            <p>{lv.text}</p>
          </div>
          <Sheet level={level} ex={{ text: lv.ex, kind: lv.exKind }} />
        </div>
        <Html className="ix-lad-ctrl" html={s.ctrl} />
      </div>
    </section>
  );
}
