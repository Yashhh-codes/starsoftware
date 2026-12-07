import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Checks, Head, Html } from './parts';

// For distributors: one order sheet becomes four documents. On the left,
// the Star team's Kestrel HVAC spreadsheet with four marked rows; on the
// right, what each row becomes (the sales order, a backorder, an approved
// substitute and a drop-ship vendor PO), lighting up in turn with its row.
// Below, what the bot handles and the six distributor use cases, side by
// side so all of it can be read.

// Colour, tint and icon for each kind of document.
const KIND = {
  so: ['#0e8a5f', 'rgba(14, 138, 95, 0.1)', 'check'],
  bo: ['#b45309', 'rgba(245, 158, 11, 0.14)', 'clock'],
  sub: ['#493ee5', 'rgba(73, 62, 229, 0.09)', 'route'],
  vpo: ['#00647a', 'rgba(0, 146, 184, 0.1)', 'doc'],
};
const look = (kind) => ({ '--c': KIND[kind][0], '--t': KIND[kind][1] });

// The sheet as shown: the four marked lines with ordinary lines between.
const ORDER = [['line', 0], ['plain', 0], ['line', 1], ['plain', 1], ['plain', 2], ['line', 2], ['plain', 3], ['line', 3]];

// Steps: the four rows and their documents in turn (1-4), all done (5).
export default function SoDistributors({ d }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 5, { gap: 1200, hold: 4600 });
  const { anim, outcomes } = d;

  return (
    <section className="sec so-dist" id="distributors">
      <div className="wrap">
        <Head kicker={d.eyebrow} heading={d.heading} lede={d.lede} />

        <figure ref={ref} className="so-ds" role="group" aria-label={anim.label}>
          <div className="so-ds-col">
            <p className="so-ds-k">{d.sheetTitle}</p>
            <div className="so-ds-sheet">
              <p className="so-ds-file">
                <span className="so-ds-xls">XLS</span>
                <span><b>{anim.banner}</b> {anim.bannerSub}</span>
                <em>{anim.contract}</em>
              </p>
              <ol className="so-ds-rows">
                {ORDER.map(([kind, k]) => {
                  if (kind === 'plain') {
                    return <li key={d.plainRows[k]} className="is-plain"><i aria-hidden="true" />{d.plainRows[k]}<em>{d.mapped}</em></li>;
                  }
                  const l = anim.lines[k];
                  return (
                    <li key={l.title} className={n === k + 1 || n > 4 ? 'is-on' : undefined} style={look(outcomes[k][0])}>
                      <i>{k + 1}</i>{l.title}
                    </li>
                  );
                })}
                <li className="is-more"><i aria-hidden="true" />{d.moreRows}</li>
              </ol>
              <p className="so-ds-rules">{anim.rules.slice(1).map((r) => <span key={r}>{r}</span>)}</p>
            </div>
          </div>
          <div className="so-ds-arrow" aria-hidden="true"><Icon name="arr" /></div>
          <div>
            <p className="so-ds-k">{d.outTitle}</p>
            <div className="so-ds-out">
              {outcomes.map(([kind, title, text, code], i) => (
                <div key={title} className={`so-ds-doc${n > i ? ' is-on' : ''}`} style={look(kind)}>
                  <Icon name={KIND[kind][2]} />
                  <b>{title}</b>
                  <p>{text}</p>
                  <code>{code}</code>
                </div>
              ))}
              <p className={`so-ds-done${n >= 5 ? ' is-in' : ''}`}>{anim.done}</p>
            </div>
          </div>
        </figure>

        <div className="so-ds-more">
          <img className="so-ds-photo" src="/cashapp/img/ca-ind-dist.webp" alt="A contractor ordering at a distributor's sales counter" width="1088" height="608" loading="lazy" />
          <div>
            <h3>{d.checksLabel}</h3>
            <Checks items={d.checks} />
          </div>
          <div>
            <h3>{d.useCasesTitle}</h3>
            <ul className="so-ds-cases">
              {d.useCases.map((c) => (
                <li key={c.title}><b>{c.title}</b><Html html={c.text} /></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
