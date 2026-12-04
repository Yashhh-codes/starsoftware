import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// The Star team's comparison: manual entry, EDI, template OCR and Star AI
// Bots, six rows, each cell with a mark (falls short, partly, does it). On
// a phone the Star column stays and a switch picks which one to set it
// against, so the table never scrolls sideways.

const MARK = { ok: 'check', mid: 'alert', bad: 'x' };
const MARK_LABEL = { ok: 'Yes', mid: 'Partly', bad: 'No' };

export default function SoCompare({ compare }) {
  const [col, setCol] = useState(1);
  const others = compare.head.slice(1, -1);

  return (
    <section className="sec so-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.eyebrow} heading={compare.heading} />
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
                  <th key={i} scope="col" className={i === compare.head.length - 1 ? 'is-star' : i ? `so-c${i}` : undefined}>{h || <span className="sr-only">Capability</span>}</th>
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
      </div>
    </section>
  );
}
