import React, { useRef } from 'react';
import { Head } from './parts';
import { useFinalLoop } from '../salesorder/ssr';

// Deductions, in two full-width blocks. First a short-pay case file: the
// Star team's example walked through in four linked panes (invoice against
// payment on one true-scale bar with its tolerance, the evidence read, the
// code given, where it was routed), lighting up in turn. Then the deduction
// code book: every industry and the deductions Star codes for it, all on
// show as a table.
export default function CaDeductions({ deductions, anim }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 4, { gaps: [1300, 1300, 1300], hold: 4200 });
  const [invoiced, paid, tolerance] = anim.bars;
  const [variance, evidence, coded, routed] = anim.steps;
  const share = (w) => parseFloat(w);
  const gap = 100 - share(paid[1]);
  const [industryHead, codesHead] = deductions.head;

  const pane = (i, cls, children) => (
    <li className={`ca-cf-pane ${cls}${n > i ? ' is-on' : ''}`}>
      <span className="ca-cf-no" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
      {children}
    </li>
  );

  return (
    <section className="sec ca-ded" id="deductions">
      <div className="wrap">
        <Head kicker={deductions.kicker} heading={deductions.heading} lede={deductions.lede} />

        <figure className="ca-cf" ref={ref} aria-label={anim.alt}>
          <div className="ca-cf-head" aria-hidden="true">
            <b>{anim.title}</b>
            <span className={`ca-chip ${n >= 4 ? 'is-ok' : 'is-work'}`}>{n >= 4 ? anim.foot[0] : 'Working'}</span>
          </div>
          <ol className="ca-cf-panes" aria-hidden="true">
            {pane(0, 'is-measure', (
              <>
                <small>{anim.barsTitle}</small>
                <div className="ca-cf-bar">
                  <i className="ca-cf-paid" style={{ width: `${share(paid[1])}%` }} />
                  <i className="ca-cf-gap" style={{ width: `${gap}%` }} />
                  <i className="ca-cf-tol" style={{ width: `${share(tolerance[1])}%` }} />
                </div>
                <dl className="ca-cf-figs">
                  <div><dt>{invoiced[0]}</dt><dd>{invoiced[2]}</dd></div>
                  <div><dt>{paid[0]}</dt><dd>{paid[2]}</dd></div>
                  <div><dt>{tolerance[0]}</dt><dd>{tolerance[2]}</dd></div>
                </dl>
                <p className="ca-cf-note is-warn"><b>{variance[1]}</b>{variance[2]}</p>
              </>
            ))}
            {pane(1, 'is-evidence', (
              <>
                <small>{evidence[4]}</small>
                <div className="ca-cf-ticket">
                  <span>{evidence[1]}</span>
                  <b>{evidence[2]}</b>
                </div>
              </>
            ))}
            {pane(2, 'is-code', (
              <>
                <small>{coded[4]}</small>
                <div className="ca-cf-stamp">
                  <b>{coded[1].replace(/^Coded /, '')}</b>
                  <span>{coded[2]}</span>
                </div>
              </>
            ))}
            {pane(3, 'is-route', (
              <>
                <small>{routed[4]}</small>
                <p className="ca-cf-route"><b>{routed[1]}</b>{routed[2]}</p>
              </>
            ))}
          </ol>
          <div className="ca-cf-foot" aria-hidden="true">
            <span>{anim.foot[0]}</span><span>{anim.foot[1]}</span>
          </div>
        </figure>

        <div className="ca-cb">
          <table>
            <thead>
              <tr><th scope="col">{industryHead}</th><th scope="col">{codesHead}</th></tr>
            </thead>
            <tbody>
              {deductions.rows.map(([ind, list]) => (
                <tr key={ind}>
                  <th scope="row">{ind}</th>
                  <td>
                    <span className="sr-only">{list}</span>
                    <span className="ca-cb-codes" aria-hidden="true">
                      {list.split(', ').map((d) => <span key={d}>{d}</span>)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
