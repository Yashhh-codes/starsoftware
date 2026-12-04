import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Chip, Head, Tabs, Win } from './parts';

// PO to sales order: the checks before anything reaches the ERP. One
// window with two views: the Star team's live check of PO-88231 (one price
// line out of tolerance goes to a person, then the order is created), and
// their table of rules and what the bot does with each.

// Steps: six checks land (1-6), the exception opens (7), the rep picks (8),
// the order is created (9).
function Live({ anim }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 9, { gap: 750, gaps: [750, 750, 750, 750, 750, 1100, 1500, 1300], hold: 4200 });
  return (
    <Win ref={ref} className="so-val-win" bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`}>
      <div className="so-val-top">
        <b>{anim.po} <span>{anim.vs}</span> {anim.against}</b>
        <Chip>{anim.customer}</Chip>
      </div>
      <ul className="so-val-checks">
        {anim.checks.map(([l, r, ok], i) => (
          <li key={l} className={`${n > i ? 'is-in' : ''}${ok ? '' : ' is-warn'}`}>
            <span>{l}</span>
            <em>{r}</em>
            <Chip kind={ok ? 'ok' : 'warn'}>{ok ? <Icon name="check" /> : '!'}</Chip>
          </li>
        ))}
      </ul>
      <div className="so-val-end">
        <div className={`so-exc${n >= 7 && n < 9 ? ' is-in' : ''}`}>
          <p><b>{anim.exc.title}</b> <span>{anim.exc.detail}</span></p>
          <p className="so-exc-btns">
            {anim.exc.btns.map((b, i) => <span key={b} className={n >= 8 && i === anim.exc.pick ? 'is-pick' : undefined}>{b}</span>)}
          </p>
        </div>
        <p className={`so-done${n >= 9 ? ' is-in' : ''}`}>{anim.done}</p>
      </div>
    </Win>
  );
}

export default function SoValidate({ validation }) {
  const { anim, table } = validation;
  return (
    <section className="sec so-val" id="validation">
      <div className="wrap so-split is-rev">
        <div>
          <Head kicker={validation.eyebrow} heading={validation.heading} lede={validation.lede} />
          <p className="so-note"><Icon name="shield" /><span>{validation.note}</span></p>
        </div>
        <div className="so-val-side">
          <Tabs id="so-val" listClass="is-pill" labels={['Live check', 'Your rules']}>
            <Live anim={anim} />
            <div className="so-rules">
              <table>
                <thead><tr><th scope="col">{table.head[0]}</th><th scope="col">{table.head[1]}</th></tr></thead>
                <tbody>
                  {table.rows.map(([a, b], i) => (
                    <tr key={a}>
                      <td>{a}</td>
                      <td><span className={`so-rule-mark is-${i === 0 ? 'ok' : 'warn'}`}><Icon name={i === 0 ? 'check' : 'alert'} /></span>{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Tabs>
          <p className="so-cap">{anim.caption}</p>
        </div>
      </div>
    </section>
  );
}
