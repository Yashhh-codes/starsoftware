import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Html } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Reading is step one. Deciding is the point." drawn as a COA under
// review, the way the lede puts it ("the way your best QC reviewer
// would"). The four levels are listed on the left with all their words;
// beside them one COA gathers a layer per level: its rows are read (and
// the read count shows), then checked, with the out-of-spec LOD flagged,
// then held against the supplier's past lots, where the widened limit
// stands out, and last the decision is written across its foot. A marker
// after Read shows where most OCR tools stop. Every figure on the sheet is
// the page's own example; the other rows are placeholder bars. The levels
// light in turn while on screen; the build writes them all lit.

// The examples carry their figures: "LOD 6.2% vs your 5.0% max",
// "Limit widened 3,000 → 5,000 ppm".
const LOD = /^(\S+)\s+(\S+)\s+vs\s+(.+)$/;
const WIDENED = /([\d,.]+)\s*→\s*([\d,.]+)\s*(\S*)$/;

function Coa({ n, ex }) {
  const lod = LOD.exec(ex.warn || '') || [];
  const wide = WIDENED.exec(ex.hist || '') || [];
  const row = (extra = '') => `px-coa-row${n >= 1 ? ' is-read' : ''}${extra}`;
  const ok = n >= 2;
  return (
    <figure className={`px-coa${n >= 4 ? ' is-held' : ''}`}>
      <div className="px-coa-h">
        <span className="px-coa-ic" aria-hidden="true"><Icon name="doc" /></span>
        <span className="px-coa-t" aria-hidden="true">COA<i /></span>
        <span className={`px-coa-read${n >= 1 ? ' is-on' : ''}`}><Icon name="check" />{ex.read}</span>
      </div>
      <span className={`px-coa-beam${n === 1 ? ' is-on' : ''}`} aria-hidden="true" />

      <div className={row()}><span className="px-coa-k"><i style={{ width: '58%' }} /></span><span className="px-coa-v"><i style={{ width: '70%' }} /></span><b className={ok ? 'is-ok' : ''}><Icon name="check" /></b></div>
      <div className={row(ok ? ' is-warn' : '')}>
        <span className="px-coa-k" aria-hidden="true">{lod[1]}</span>
        <span className="px-coa-v" aria-hidden="true"><strong>{lod[2]}</strong></span>
        <b className={ok ? 'is-warn' : ''}><Icon name="alert" /></b>
        <p className={`px-coa-note n-warn${ok ? ' is-on' : ''}`}>{ex.warn}</p>
      </div>
      <div className={row()}><span className="px-coa-k"><i style={{ width: '44%' }} /></span><span className="px-coa-v"><i style={{ width: '52%' }} /></span><b className={ok ? 'is-ok' : ''}><Icon name="check" /></b></div>
      <div className={row(n >= 3 ? ' is-hist' : '')}>
        <span className="px-coa-k"><i style={{ width: '66%' }} /></span>
        <span className="px-coa-v" aria-hidden="true"><s className={n >= 3 ? 'is-on' : ''}>{wide[1]}</s><strong>{wide[2]} {wide[3]}</strong></span>
        <b className={ok ? (n >= 3 ? 'is-hist' : 'is-ok') : ''}><Icon name={n >= 3 ? 'clock' : 'check'} /></b>
        <p className={`px-coa-note n-hist${n >= 3 ? ' is-on' : ''}`}>
          <span className="px-coa-lots" aria-hidden="true"><i /><i /><i /><i className="is-new" /></span>{ex.hist}
        </p>
      </div>
      <div className={row()}><span className="px-coa-k"><i style={{ width: '50%' }} /></span><span className="px-coa-v"><i style={{ width: '40%' }} /></span><b className={ok ? 'is-ok' : ''}><Icon name="check" /></b></div>

      <div className={`px-coa-dec${n >= 4 ? ' is-on' : ''}`}>
        <span className="px-coa-dec-ic" aria-hidden="true"><Icon name="alert" /></span>
        <b>{ex.dec}</b>
      </div>
    </figure>
  );
}

export default function PxReview({ s, band = false }) {
  const ref = useRef(null);
  // 0 nothing yet, 1..4 the levels reached in turn
  const [n] = useFinalLoop(ref, s.levels.length, { gap: 1700, hold: 4600, threshold: 0.3 });
  const ex = Object.fromEntries(s.levels.map((lv) => [lv.exKind, lv.ex]));

  return (
    <section className={`sec px-rev${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-rev-body" ref={ref}>
          <ol className="px-rev-steps">
            {s.levels.map((lv, i) => (
              <li key={lv.title} className={`px-step${n > i ? ' is-on' : ''}${n === i + 1 ? ' is-now' : ''}`}>
                <span className="px-step-n" aria-hidden="true"><b>{lv.n}</b><Icon name="check" /></span>
                <div>
                  <h3><span className="sr-only">{lv.n} </span>{lv.title}</h3>
                  <p>{lv.text}</p>
                </div>
                {lv.stop && <p className="px-step-stop"><span>{lv.stop}</span></p>}
              </li>
            ))}
          </ol>
          <Coa n={n} ex={ex} />
        </div>
        <div className="px-rev-ctrl">
          <span className="px-rev-ctrl-ic" aria-hidden="true"><Icon name="user" /></span>
          <Html html={s.ctrl} />
        </div>
      </div>
    </section>
  );
}
