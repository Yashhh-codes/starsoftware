import React, { useRef } from 'react';
import { Head, Html } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Thin margins, slow pay, and a lot of paper." The eyebrow calls it "the
// construction math", so the three figures are set as the lines of a worked
// sheet: each line has its figure, its words and a chart drawn only from its
// own numbers (nothing added), in the theme's purple and teal:
// - 37.9% hit rate, "most estimating hours go into bids you lose": one bar
//   split into bids won (37.9%) and bids lost (62.1%).
// - steel mill prices up 23.4% while bid prices rose only 3.5%: the two rises
//   as columns on one scale, with the 19.9-point gap between them measured.
// - 66% wrote off change-order revenue: a hundred squares, 66 filled.
// The charts run once when the sheet is on screen; the build writes them
// finished. The [1] [2] [3] source markers are left off (the sources stay
// listed at the foot of the page).

const NOTE = /<sup>.*?<\/sup>/g;
const num = (s) => parseFloat(String(s).replace(/[^\d.]/g, ''));
const pct = (v) => `${+v.toFixed(1)}%`;

function Split({ won }) {
  const lost = 100 - won;
  return (
    <figure className="cx-m-split" aria-hidden="true">
      <div className="cx-m-seg">
        <span className="is-won" style={{ flexBasis: `calc((100% - 2px) * ${won / 100})` }}><b>{pct(won)}</b></span>
        <span className="is-lost" style={{ flexBasis: `calc((100% - 2px) * ${lost / 100})` }}><b>{pct(lost)}</b></span>
      </div>
      <figcaption className="cx-m-key">
        <span><i className="is-won" />Bids won</span>
        <span><i className="is-lost" />Bids lost</span>
      </figcaption>
    </figure>
  );
}

function Columns({ steel, bids }) {
  const top = Math.max(steel, bids);
  const gap = +(steel - bids).toFixed(1);
  return (
    <figure className="cx-m-colchart" aria-hidden="true" style={{ '--hs': steel / top, '--hb': bids / top }}>
      <div className="cx-m-plot">
        <span className="cx-m-ref" />
        <span className="cx-m-col is-steel"><b>+{pct(steel)}</b><i /></span>
        <span className="cx-m-col is-bids"><b>+{pct(bids)}</b><i /></span>
        <span className="cx-m-gap"><i /><em>{gap}-pt gap</em></span>
      </div>
      <figcaption className="cx-m-axis">
        <span>Steel mill prices</span>
        <span>Bid prices</span>
      </figcaption>
    </figure>
  );
}

function Units({ share }) {
  const n = Math.round(share);
  return (
    <figure className="cx-m-units" aria-hidden="true">
      <div className="cx-m-grid">
        {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < n ? 'is-on' : undefined} style={i < n ? { '--i': i } : undefined} />)}
      </div>
      <figcaption className="cx-m-key">
        <span><i className="is-won" />Wrote off change-order revenue</span>
        <span><i className="is-lost" />Did not</span>
      </figcaption>
    </figure>
  );
}

export default function CxMath({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const [a, b, c] = s.items;
  const bids = num((/only ([\d.]+)%/.exec(b.text) || [])[1]);

  const rows = [
    [a, <Split key="a" won={num(a.n)} />],
    [b, <Columns key="b" steel={num(b.n)} bids={bids} />],
    [c, <Units key="c" share={num(c.n)} />],
  ];

  return (
    <section className={`sec cx-math${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`cx-ws${on ? ' is-on' : ''}`} ref={ref}>
          {rows.map(([x, chart], i) => (
            <div key={x.n} className="cx-m-row">
              <span className="cx-m-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <p className="cx-m-n">{x.n}</p>
              <Html className="cx-m-t" html={x.text.replace(NOTE, '')} />
              <div className="cx-m-draw">{chart}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
