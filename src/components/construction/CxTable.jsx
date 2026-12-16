import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Why basic OCR doesn't help on bid day": the Star team's table, kept a
// real table and set like a bid tab, the sheet a contractor compares bids
// on: a navy header bar, the items numbered as line items, striped rows,
// manual entry marked with a clock, template OCR with a cross, and the
// STAR AI BOTS column raised over the sheet like the selected bid, each of
// its answers ticked. The ticks stamp in one by one when the table comes
// into view (the build writes them in). On phones each item becomes a
// block: STAR's answer first, then the two old ways, each labelled.

const MARK = ['clock', 'x', 'check'];

export default function CxTable({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const last = s.cols.length - 1;

  return (
    <section className={`sec cx-tab${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede || undefined} />
        <div className={`cx-tb${on ? ' is-on' : ''}`} ref={ref}>
          <table className="cx-tb-table">
            <caption className="sr-only">{s.heading}</caption>
            <thead>
              <tr>
                <th scope="col" className="c-item"><span className="sr-only">{s.eyebrow}</span></th>
                {s.cols.map((c, j) => (
                  <th key={c} scope="col" className={`c-${j}${j === last ? ' is-star' : ''}`}>
                    <span className="cx-tb-h"><span className="cx-tb-ic" aria-hidden="true"><Icon name={MARK[j] || 'check'} /></span>{c}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.rows.map(([item, ...cells], i) => (
                <tr key={item} style={{ '--i': i }}>
                  <th scope="row" className="c-item">
                    <span className="cx-tb-c">
                      <span className="cx-tb-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      <span className="cx-tb-item">{item}</span>
                    </span>
                  </th>
                  {cells.map((v, j) => (
                    <td key={j} className={`c-${j}${j === last ? ' is-star' : ''}`} data-col={s.cols[j]}>
                      <span className="cx-tb-c">
                        <span className="cx-tb-mark" aria-hidden="true"><Icon name={MARK[j] || 'check'} /></span>
                        <span className="cx-tb-v">{v}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
