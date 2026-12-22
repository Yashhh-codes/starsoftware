import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// Manual vs. Star, as the site's premium comparison table (the one chosen
// on the metal service centers page): the column names on a navy bar that
// stays pinned while the rows scroll past, the Star column raised as a
// floating indigo card that runs above and below the table with its
// answers in white and checks that pop in row by row, rows highlighting on
// hover. On phones each row becomes a block, the column names moving into
// the cells. Every cell is the Star team's.
export default function CaCompare({ compare }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.2, once: true });
  const on = SERVER || reduce || seen;
  const [step, manual, star] = compare.head;
  return (
    <section className="sec ca-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} lede={compare.lede} />
        <div className={`ca-vs${on ? ' is-on' : ''}`} ref={ref}>
          <span className="ca-vs-raise" aria-hidden="true" />
          <table className="ca-vs-table">
            <colgroup><col className="c-k" /><col /><col className="c-s" /></colgroup>
            <thead>
              <tr>
                <th scope="col" className="ca-vs-corner">{step}</th>
                <th scope="col"><span><Icon name="x" />{manual}</span></th>
                <th scope="col" className="is-star"><span><i aria-hidden="true"><Icon name="check" /></i>{star}</span></th>
              </tr>
            </thead>
            <tbody>
              {compare.rows.map(([s, m, a], r) => (
                <tr key={s} style={{ '--r': r }}>
                  <th scope="row">{s}</th>
                  <td className="v-0" data-col={manual}><span className="ca-vs-cell"><i aria-hidden="true"><Icon name="x" /></i>{m}</span></td>
                  <td className="is-star" data-col={star}><span className="ca-vs-cell"><i aria-hidden="true"><Icon name="check" /></i>{a}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
