import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// The Star team's comparison: manual entry, EDI, template OCR and Star AI
// Bots, six rows, each cell with a mark (falls short, partly, does it).
// Each column's heading carries a coverage meter, one segment per row in
// the colour of its mark, with the count, so the result reads before the
// rows do. Under the table, the bottom line on where EDI still fits. On a
// phone the Star column stays and a switch picks which one to set it
// against, so the table never scrolls sideways.

const MARK = { ok: 'check', mid: 'alert', bad: 'x' };
const MARK_LABEL = { ok: 'Yes', mid: 'Partly', bad: 'No' };

function Meter({ marks, meter }) {
  const ok = marks.filter((m) => m === 'ok').length;
  const mid = marks.filter((m) => m === 'mid').length;
  const text = ok ? `${ok} ${meter[0]}` : mid ? `${mid} ${meter[1]}` : `0 ${meter[0]}`;
  return (
    <>
      <span className="so-cmp-meter" aria-hidden="true">
        {marks.map((m, i) => <i key={i} className={m === 'ok' || m === 'mid' ? `is-${m}` : undefined} />)}
      </span>
      <small>{text}</small>
    </>
  );
}

export default function SoCompare({ compare }) {
  const [col, setCol] = useState(1);
  const others = compare.head.slice(1, -1);
  const column = (ci) => compare.marks.map((row) => row[ci]);

  return (
    <section className="sec so-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.eyebrow} heading={compare.heading} lede={compare.lede} />
        <div className="so-cmp-pick" role="group" aria-label="Compare Star AI Bots with">
          {others.map((h, i) => (
            <button key={h} type="button" aria-pressed={col === i + 1} onClick={() => setCol(i + 1)}>{h}</button>
          ))}
        </div>
        <div className="so-cmp-wrap" data-col={col}>
          <table className="so-cmp-t">
            <thead>
              <tr>
                {compare.head.map((h, i) => (
                  <th key={i} scope="col" className={i === compare.head.length - 1 ? 'is-star' : i ? `so-c${i}` : undefined}>
                    {i === 0 ? <span className="sr-only">Capability</span> : (
                      <span className="so-cmp-h"><b>{h}</b><Meter marks={column(i - 1)} meter={compare.meter} /></span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compare.rows.map((r, ri) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c, ci) => {
                    const m = compare.marks[ri][ci];
                    const star = ci === r.length - 2;
                    return (
                      <td key={ci} className={star ? 'is-star' : `so-c${ci + 1}`}>
                        {MARK[m] && <span className={`so-mk is-${m}`}><Icon name={MARK[m]} /><span className="sr-only">{MARK_LABEL[m]}: </span></span>}
                        <span>{c}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="so-cmp-bottom">
          <Icon name="route" />
          <p><b>{compare.bottomTitle}</b>{compare.bottom}</p>
        </div>
      </div>
    </section>
  );
}
