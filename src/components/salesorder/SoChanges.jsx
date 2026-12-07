import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { Checks, Head } from './parts';

// PO change orders. Revision 2 of the Star team's PO 77120 is drawn as a
// printed PO marked up in red pen: a "Rev 2" stamp, then each change in
// turn (old value struck through, new value written beside it, a note in
// the margin), a cancelled line ruled out and a new line written in.
// Beside it, the heading, why revisions go wrong, and what the bot does;
// under the PO, the sales order's own history in a row: revision 1 created
// it, revision 2 was matched, checked and updated it, and the duplicate
// order that would have been keyed in is never created.

// Steps: stamp (1), the four changes (2-5), unchanged lines noted (6),
// checked and approved (7), order updated, duplicate blocked (8).
const HISTORY_AT = [0, 1, 7, 8];

function Cell({ row, field }) {
  const changed = row.change === field;
  return (
    <span className="so-po-val">
      {changed ? <><s>{row[field]}</s><ins>{row.now}</ins></> : row[field]}
    </span>
  );
}

export default function SoChanges({ changes }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 8, { gap: 1000, hold: 4600 });
  const { anim, po } = changes;
  let k = 0;

  return (
    <section className="sec so-chg" id="change-orders">
      <div className="wrap">
        <div className="so-chg-grid">
          <div className="so-chg-lead">
            <Head kicker={changes.eyebrow} heading={changes.heading} lede={changes.lede} />
            <p className="so-chg-why">{changes.why}</p>
            <h3>{changes.checksTitle}</h3>
            <Checks items={changes.checks} />
          </div>
          <div>
          <figure ref={ref} className="so-po">
            <div className="so-po-paper" role="img" aria-label={`Animation: ${anim.label}`}>
              <div className="so-po-head" aria-hidden="true">
                <div>
                  <span>{po.title}</span>
                  <b>PO 77120</b>
                  <small>{anim.from}</small>
                </div>
                <b className={`so-po-rev${n >= 1 ? ' is-in' : ''}`}>REV 2</b>
              </div>
              <ol className="so-po-rows" aria-hidden="true">
                <li className="so-po-row is-head">{po.head.map((h) => <span key={h}>{h}</span>)}</li>
                {po.lines.map((row) => {
                  const step = row.change ? (k += 1) + 1 : 0;
                  const marked = row.change && n >= step;
                  const cls = ['so-po-row', marked && 'is-marked', row.change === 'cancel' && 'is-cancel', row.change === 'add' && 'is-add'].filter(Boolean).join(' ');
                  return (
                    <li key={row.line} className={cls}>
                      <span>{row.line}</span>
                      <span>{row.item}</span>
                      <Cell row={row} field="qty" />
                      <Cell row={row} field="ship" />
                      {row.note && <em className="so-po-note">{row.note}</em>}
                    </li>
                  );
                })}
              </ol>
              <p className={`so-po-same${n >= 6 ? ' is-in' : ''}`} aria-hidden="true">Lines {anim.same[0]}: {anim.same[1].toLowerCase()}</p>
            </div>
            <figcaption>{anim.caption}</figcaption>
          </figure>

            <ol className="so-hist" aria-label="Sales order SO-55790, history">
              {changes.history.map(([when, what, detail], i) => (
                <li key={what} className={n >= HISTORY_AT[i] ? 'is-in' : undefined}>
                  <time>{when}</time>
                  <i aria-hidden="true" />
                  <p><b>{what}</b>{detail}</p>
                </li>
              ))}
            </ol>
            <p className={`so-dup${n >= 8 ? ' is-in' : ''}`}>
              <Icon name="x" />
              <span className="sr-only">{anim.rules[0]}: </span>
              <span><b>{changes.dup[0]}</b><s>{changes.dup[1]}</s></span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
