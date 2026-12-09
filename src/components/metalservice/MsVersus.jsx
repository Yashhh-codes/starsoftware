import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Generic OCR can read an email. It can't read metals." A premium
// comparison table (a real table): the column names on a dark navy bar that
// stays pinned while the rows scroll past; the STAR AI BOTS column raised
// as a floating indigo card that runs above and below the table, its
// answers in white with checks that pop in row by row; rows highlight on
// hover across all four columns. On phones each row becomes a block: the
// criterion, the two old ways on grey, STAR on indigo (each cell carrying
// its column's name). Every cell is the Star team's.

export default function MsVersus({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.2, once: true });
  const on = SERVER || reduce || seen;
  const [c0, c1, c2] = s.cols;

  return (
    <section className={`sec ms-vs-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <div className="ms-vs-head">
          <p className="ix-kicker">{s.eyebrow}</p>
          <h2>{s.heading}</h2>
          {s.lede && <p className="ix-lede">{s.lede}</p>}
        </div>
        <div className={`ms-vs${on ? ' is-on' : ''}`} ref={ref}>
          <span className="ms-vs-raise" aria-hidden="true" />
          <table className="ms-vs-table">
            <colgroup><col className="c-k" /><col /><col /><col className="c-s" /></colgroup>
            <thead>
              <tr>
                <td className="ms-vs-corner" />
                <th scope="col"><span><Icon name="user" />{c0}</span></th>
                <th scope="col"><span><Icon name="x" />{c1}</span></th>
                <th scope="col" className="is-star"><span><i aria-hidden="true"><Icon name="check" /></i>{c2}</span></th>
              </tr>
            </thead>
            <tbody>
              {s.rows.map(([crit, a, b, c], r) => (
                <tr key={crit} style={{ '--r': r }}>
                  <th scope="row">{crit}</th>
                  <td className="v-0" data-col={c0}><span className="ms-vs-cell"><i aria-hidden="true"><Icon name="user" /></i>{a}</span></td>
                  <td className="v-1" data-col={c1}><span className="ms-vs-cell"><i aria-hidden="true"><Icon name="x" /></i>{b}</span></td>
                  <td className="v-2 is-star" data-col={c2}><span className="ms-vs-cell"><i aria-hidden="true"><Icon name="check" /></i>{c}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
