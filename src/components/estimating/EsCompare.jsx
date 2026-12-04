import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// "Manual quoting vs. Star AI Bots": the time per quote first, as two bars
// (the point of the table), then the steps as a table with a cross for the
// manual way and a tick for Star's. The first four steps show; the rest
// open on request.
const FIRST = 4;

export default function EsCompare({ compare }) {
  const [all, setAll] = useState(false);
  const rows = all ? compare.rows : compare.rows.slice(0, FIRST);
  const [, manual, star] = compare.cols;
  const [timeLabel, timeManual, timeStar] = compare.time;

  return (
    <section className="sec es-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} />

        <div className="es-cmp-time">
          <p className="es-cmp-time-h">{timeLabel}</p>
          <div className="es-cmp-bar is-manual"><span>{manual}</span><i /><b>{timeManual}</b></div>
          <div className="es-cmp-bar is-star"><span>{star}</span><i /><b>{timeStar}</b></div>
        </div>

        <div className="es-cmp-table">
          <table>
            <thead>
              <tr>{compare.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map(([step, a, b]) => (
                <tr key={step}>
                  <th scope="row">{step}</th>
                  <td className="is-manual"><span className="es-mark" aria-hidden="true"><Icon name="x" /></span><span className="es-cmp-lbl">{manual}: </span>{a}</td>
                  <td className="is-star"><span className="es-mark" aria-hidden="true"><Icon name="check" /></span><span className="es-cmp-lbl">{star}: </span>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {compare.rows.length > FIRST && (
            <button type="button" className="es-more" aria-expanded={all} onClick={() => setAll((v) => !v)}>
              <Icon name={all ? 'close' : 'plus'} />
              <span>{all ? 'Show fewer steps' : `Show all ${compare.rows.length} steps`}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
