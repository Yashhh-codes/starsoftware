import React from 'react';
import Icon from '../home/Icon';
import { Head, useTabs } from './parts';

// Is Star right for you: the Star team's one-paragraph answer, then the
// comparison one alternative at a time (spreadsheets, generic OCR or a
// full eQMS) against Star, with a clear mark on every cell.

function Cell({ text, tone, label }) {
  const icon = tone === 'good' ? 'check' : tone === 'bad' ? 'x' : null;
  return (
    <td className={tone ? `is-${tone}` : 'is-mid'} data-label={label}>
      <span className="qc-cmp-mark" aria-hidden="true">{icon ? <Icon name={icon} /> : <i />}</span>
      {text}
    </td>
  );
}

export default function QcCompare({ compare }) {
  const alts = compare.cols.slice(1, 4);
  const t = useTabs(alts.length, 'qc-cmp');
  const col = t.on + 1;
  return (
    <section className="sec qc-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} />
        {/* the Star team's own bold phrases, from our data file */}
        <p className="qc-answer is-wide" dangerouslySetInnerHTML={{ __html: compare.answerHtml }} />
        <div className="qc-seg qc-cmp-tabs" role="tablist" aria-label={compare.heading}>
          {alts.map((a, i) => <button key={a} {...t.tab(i)}>{a}</button>)}
        </div>
        <div className="qc-cmp-panel" {...t.panel} key={t.on}>
          <table className="qc-cmp-table">
            <thead>
              <tr>
                <th scope="col">{compare.cols[0]}</th>
                <th scope="col">{compare.cols[col]}</th>
                <th scope="col" className="is-star">{compare.cols[4]}</th>
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((r) => (
                <tr key={r[0][0]}>
                  <th scope="row">{r[0][0]}</th>
                  <Cell text={r[col][0]} tone={r[col][1]} label={compare.cols[col]} />
                  <Cell text={r[4][0]} tone={r[4][1]} label={compare.cols[4]} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="qc-note">{compare.note}</p>
      </div>
    </section>
  );
}
