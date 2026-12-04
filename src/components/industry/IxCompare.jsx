import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Why not OCR: Star against one alternative at a time. A switch picks
// manual entry or template OCR; the table shows that column beside
// Star's, each cell marked, so it stays three columns wide on any screen.
export default function IxCompare({ s, band = false }) {
  const [alt, setAlt] = useState(0);
  const others = s.cols.slice(0, -1);
  const us = s.cols[s.cols.length - 1];

  return (
    <section className={`sec ix-cmp${band ? " is-band" : ""}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-cmp-switch" role="group" aria-label="Compare with">
          {others.map((c, i) => (
            <button key={c} type="button" aria-pressed={i === alt} onClick={() => setAlt(i)}>{c}</button>
          ))}
        </div>
        <div className="ix-cmp-table">
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col" key={alt} className="is-alt">{others[alt]}</th>
                <th scope="col" className="is-us">{us}</th>
              </tr>
            </thead>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  <td className="is-alt" key={alt}><span className="ix-cmp-x" aria-hidden="true"><Icon name="x" /></span>{r[1 + alt]}</td>
                  <td className="is-us"><span className="ix-cmp-ok" aria-hidden="true"><Icon name="check" /></span>{r[r.length - 1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
