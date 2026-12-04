import React from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Manual vs. Star: the two columns are headed by what each looks like at
// the desk (a pile of printouts, a clear screen); each step reads across,
// the manual way muted, Star's way marked.
export default function CaCompare({ compare }) {
  const [step, manual, star] = compare.head;
  return (
    <section className="sec ca-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} className="is-center" />
        <table className="ca-cmp-table">
          <thead>
            <tr>
              <th scope="col" className="ca-cmp-step"><span>{step}</span></th>
              <th scope="col" className="ca-cmp-h is-manual">
                <img src="/cashapp/img/ca-manual.webp" alt="" width="1088" height="608" loading="lazy" />
                <span>{manual}</span>
              </th>
              <th scope="col" className="ca-cmp-h is-star">
                <img src="/cashapp/img/ca-star.webp" alt="" width="1088" height="608" loading="lazy" />
                <span>{star}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {compare.rows.map(([s, m, a]) => (
              <tr key={s}>
                <th scope="row">{s}</th>
                <td className="is-manual" data-label={manual}><Icon name="x" />{m}</td>
                <td className="is-star" data-label={star}><Icon name="check" />{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
