import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Compare approaches: the Star team's table with clear marks (a cross where
// an approach can't, a check where Star can). The Star column is a teal
// lane. On phones only one other approach is shown beside Star, picked
// with the switch above the table.

const Mark = ({ tone }) => (tone === 'good' ? <Icon name="check" /> : tone === 'bad' ? <Icon name="x" /> : <span className="op-cmp-dash" />);

export default function OpCompare({ compare }) {
  const [col, setCol] = useState(1);
  const [cap, ...cols] = compare.head;
  const star = cols.length;
  return (
    <section className="sec op-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} />
        <div className="op-cmp-pick" role="group" aria-label={compare.kicker}>
          {cols.slice(0, -1).map((c, i) => (
            <button key={c} type="button" aria-pressed={col === i + 1} onClick={() => setCol(i + 1)}>{c}</button>
          ))}
        </div>
        <div className="op-cmp-wrap" data-col={col}>
          <table className="op-cmp-t">
            <thead>
              <tr>
                <th scope="col">{cap}</th>
                {cols.map((c, i) => <th key={c} scope="col" className={`c${i + 1}${i + 1 === star ? ' is-star' : ''}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map(([tone, text], i) => (
                    <td key={cols[i]} className={`c${i + 1} t-${tone || 'mid'}${i + 1 === star ? ' is-star' : ''}`}>
                      <span className="op-cmp-m" aria-hidden="true"><Mark tone={tone} /></span>
                      <span>{text}</span>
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
