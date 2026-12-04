import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { AppWindow, Head, rich } from './parts';

// Payment terms: the invoice's terms line is read, the window and due date
// are derived, the payment lands on day 9 and the saving shows. Plays
// while on screen.
export default function ApTerms({ terms }) {
  const ref = useRef(null);
  const { app } = terms;
  const [n] = useLoop(ref, 4, { gaps: [1200, 1200, 1300], hold: 4600 });

  return (
    <section className="sec ax-terms" id="payment-terms">
      <div className="wrap ax-two is-flip">
        <div ref={ref}>
          <AppWindow label={app.label} on={1} className="ax-terms-app">
            <div className="ax-app-hd"><div><b>{app.file}</b><small>{app.sub}</small></div><span className="ax-chip">{app.chip}</span></div>
            <div className="ax-terms-grid">
              <ul className="ax-fields">
                {app.fields.map(([k, v, c, hl], i) => {
                  const derived = c === 'derived';
                  const cls = [hl && n >= 1 ? 'is-hl' : '', derived ? (n >= 2 ? 'is-in' : 'is-wait') : ''].join(' ').trim();
                  return <li key={k} className={cls || undefined}><span>{k}</span><b>{v}</b><em>{c}</em></li>;
                })}
              </ul>
              <div className="ax-sched">
                <p className="ax-sched-t">{app.schedule}</p>
                <div className={`ax-tl${n >= 3 ? ' is-paid' : ''}${n >= 2 ? ' is-win' : ''}`}>
                  <div className="ax-tl-bar"><i className="win" /><i className="mark" /></div>
                  <ol>{app.marks.map(([k, d], i) => <li key={k} className={i === 1 ? 'pay' : undefined}>{k}<br />{d}</li>)}</ol>
                </div>
                <dl className={`ax-save${n >= 4 ? ' is-in' : ''}`}>
                  {app.save.map(([k, v], i) => <div key={k}><dt>{k}</dt><dd className={i === 1 ? 'g' : undefined}>{v}</dd></div>)}
                </dl>
              </div>
            </div>
            <p className="ax-app-ft"><span>{app.foot[0]}</span><span>{app.foot[1]}</span></p>
          </AppWindow>
        </div>

        <div className="ax-two-copy">
          <Head kicker={terms.kicker} heading={terms.heading} lede={terms.lede} />
          <ul className="ax-ticks">
            {terms.checks.map((c) => <li key={c}><span><Icon name="check" /></span><p>{rich(c)}</p></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
