import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Extraction isn't verification": the Star team's table, kept a real table
// and set like the results table of a lab report: a ruled header, numbered
// rows (one per criterion) with alternate rows tinted, manual entry marked
// with a clock (amber), template OCR with a cross (red), and STAR AI BOTS
// as a raised column outlined in indigo, each of its answers with a tick.
// When the table comes into view a check beam passes down the STAR column
// once and turns each tick green as it goes (the build writes them green).
// On phones each row becomes a block: the criterion, STAR's answer, then
// the two old ways side by side, each labelled with its column.

const MARK = ['clock', 'x', 'check'];

export default function PxTable({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const last = s.cols.length - 1;

  return (
    <section className={`sec px-tb${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede || undefined} />
        <div className={`px-tb-wrap${on ? ' is-on' : ''}`} ref={ref} style={{ '--rows': s.rows.length }}>
          <table className="px-tb-table">
            <caption className="sr-only">{s.heading}</caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">{s.eyebrow}</span></th>
                {s.cols.map((c, j) => (
                  <th key={c} scope="col" className={`c-${j}${j === last ? ' is-star' : ''}`}>
                    <span className="px-tb-ic" aria-hidden="true"><Icon name={MARK[j] || 'check'} /></span>{c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.rows.map(([crit, ...cells], i) => (
                <tr key={crit} style={{ '--i': i }}>
                  <th scope="row">
                    <span className="px-tb-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                    <span className="px-tb-crit">{crit}</span>
                  </th>
                  {cells.map((v, j) => (
                    <td key={j} className={`c-${j}${j === last ? ' is-star' : ''}`} data-col={s.cols[j]}>
                      <span className="px-tb-mark" aria-hidden="true"><Icon name={MARK[j] || 'check'} /></span>
                      <span className="px-tb-v">{v}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <span className="px-tb-beam" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
