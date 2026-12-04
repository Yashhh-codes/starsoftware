import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { AppWindow, Head, QaList } from './parts';

// Policy to rules: the Modify Rules screen on its own, the policy clause
// it was read from on top, its rules switching on one by one and then
// tested on the last 30 days.
export default function ApRules({ rules }) {
  const ref = useRef(null);
  const { app } = rules;
  const total = app.rows.length + 2;
  const [n] = useLoop(ref, total, { gap: 650, hold: 4200 });

  return (
    <section className="sec ax-rules" id="ap-policy-rules">
      <div className="wrap ax-two">
        <div className="ax-two-copy">
          <Head kicker={rules.kicker} heading={rules.heading} lede={rules.lede} />
          <QaList items={rules.qa} />
        </div>

        <div className="ax-stage" ref={ref}>
          <AppWindow label={app.label} on={2}>
            <div className="ax-app-hd"><div><b>{app.title}</b><small>{app.sub}</small></div><span className="ax-chip">{app.add}</span></div>
            <p className="ax-src"><span>{app.source[0]}</span>{app.source[1]}<mark>{app.source[2]}</mark>{app.source[3]}</p>
            <table className="ax-rt">
              <thead><tr>{app.head.map((h) => <th key={h}>{h}</th>)}<th aria-label="Active" /></tr></thead>
              <tbody>
                {app.rows.map(([id, name, to, action, src, on], i) => {
                  const shown = n > i;
                  const live = on || n >= total;
                  return (
                    <tr key={id} className={`${shown ? 'is-in' : ''}${on ? '' : ' is-new'}`}>
                      <td><b>{id}</b> {name}</td><td>{to}</td><td>{action}</td><td className="m">{src}</td>
                      <td><i className={`ax-tg${shown && live ? ' on' : ''}`} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className={`ax-rtest${n >= total - 1 ? ' is-in' : ''}`}><span>{app.test[0]}</span><b>{app.test[1]}</b></p>
          </AppWindow>
        </div>
      </div>
    </section>
  );
}
