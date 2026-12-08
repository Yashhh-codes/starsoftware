import React from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';

// "Why template OCR breaks in a fab shop": the Star team's table with all
// three columns on the page at once. Manual entry marked as slow (a clock),
// template OCR as failing (a cross), STAR AI BOTS as the featured column (a
// purple band, a check on every row). On a phone each row becomes a card
// with the three answers under its name, each labelled with its column.

const MARK = [
  ['m-slow', 'clock'],
  ['m-no', 'x'],
  ['m-yes', 'check'],
];

export default function MfCompare({ s, band = false }) {
  const n = s.cols.length;
  return (
    <section className={`sec mf-cmp${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede || undefined} />
        <div className="mf-cmp-wrap">
        <table className="mf-cmp-table">
          <thead>
            <tr>
              <td />
              {s.cols.map((c, i) => (
                <th key={c} scope="col" className={i === n - 1 ? 'is-us' : undefined}>
                  {i === n - 1 && <svg className="mf-cmp-star" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.2l2.3 4.9 5.3.7-3.9 3.7 1 5.3L10 14.2l-4.7 2.6 1-5.3-3.9-3.7 5.3-.7z" fill="currentColor" /></svg>}
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.rows.map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                {r.slice(1).map((v, i) => {
                  const k = i === n - 1 ? 2 : Math.min(i, 1);
                  return (
                    <td key={s.cols[i]} className={i === n - 1 ? 'is-us' : undefined} data-col={s.cols[i]}>
                      <span className={`mf-cmp-m ${MARK[k][0]}`} aria-hidden="true"><Icon name={MARK[k][1]} /></span>
                      <span className="mf-cmp-v">{v}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </section>
  );
}
