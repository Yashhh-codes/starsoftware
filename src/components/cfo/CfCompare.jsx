import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Manual vs generic AP tool vs Star as a table with clear marks: a cross
// where the Star team marked a weakness, a tick where they marked a
// strength, a dash otherwise; Star's column raised as a card. On a phone
// it shows Star beside one alternative at a time, picked with the switch.
const MARK = { bad: ['x', 'is-bad', 'Weak: '], good: ['check', 'is-good', 'Strong: '], '': [null, 'is-mid', ''] };

function Cell({ cell, col }) {
  const [text, kind] = cell;
  const [icon, cls, sr] = MARK[kind] || MARK[''];
  return (
    <td className={`${cls} cf-col${col}`}>
      <span className="cf-cmp-mark" aria-hidden="true">{icon ? <Icon name={icon} /> : <i />}</span>
      {sr && <span className="sr-only">{sr}</span>}
      {text}
    </td>
  );
}

export default function CfCompare({ compare }) {
  const [alt, setAlt] = useState(0);
  return (
    <section className="sec cf-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} />
        <div className="cf-cmp-switch" role="group" aria-label="Compare Star with">
          {compare.cols.slice(0, 2).map((c, i) => (
            <button key={c} type="button" aria-pressed={i === alt} onClick={() => setAlt(i)}>{c}</button>
          ))}
        </div>
        <div className={`cf-cmp-wrap show-${alt}`}>
          <table>
            <thead>
              <tr>
                <td />
                {compare.cols.map((c, i) => <th key={c} scope="col" className={`cf-col${i}`}>{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, i) => <Cell key={compare.cols[i]} cell={cell} col={i} />)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
