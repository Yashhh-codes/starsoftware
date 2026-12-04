import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Chip, Head, Win } from './parts';

// PO change orders, as a before-and-after. The heading and answer sit
// across the top; below, the Star team's revision 2 of PO 77120 is laid
// over the open order: what each line was, what it is now, and the check
// behind each change. Beside it, the five things the bot does, each one
// lighting as the comparison reaches it.

// Steps: banner (1), four changed lines (2-5), unchanged lines (6), rules (7), done (8).
// Which of the five claims each step shows.
const CLAIM_AT = [1, 2, 3, 7, 8];

export default function SoChanges({ changes }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 8, { gap: 1000, hold: 4400 });
  const { anim } = changes;
  const lit = CLAIM_AT.reduce((at, s, i) => (n >= s ? i : at), -1);

  return (
    <section className="sec so-chg" id="change-orders">
      <div className="wrap">
        <Head className="so-head-row" kicker={changes.eyebrow} heading={changes.heading} lede={changes.lede} />
        <div className="so-chg-grid">
          <Win ref={ref} bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
            <div className={`so-chg-banner${n >= 1 ? ' is-in' : ''}`}>
              <span><b>{anim.banner}</b> · {anim.from}</span>
              <Chip kind="ac">{anim.match}</Chip>
            </div>
            <div className="so-diff">
              <div className="so-diff-h">{anim.head.map((h, i) => <span key={i}>{h}</span>)}</div>
              {anim.rows.map((r, i) => (
                <div key={r.line} className={`so-diff-r${n >= i + 2 ? ' is-in' : ''}`}>
                  <span className="so-diff-ln">{r.line}</span>
                  <span className="so-diff-item">{r.item}</span>
                  <span className="so-diff-was">{r.was}</span>
                  <span className={`so-diff-now is-${r.kind}`}>{r.now}</span>
                  <span><Chip kind={r.tagKind}>{r.tag}</Chip></span>
                </div>
              ))}
              <div className={`so-diff-r is-same${n >= 6 ? ' is-in' : ''}`}>
                <span className="so-diff-ln">{anim.same[0]}</span>
                <span className="so-diff-item">{anim.same[1]}</span>
              </div>
            </div>
            <p className={`so-chg-rules${n >= 7 ? ' is-in' : ''}`}>{anim.rules.map((r) => <Chip key={r}>{r}</Chip>)}</p>
            <p className={`so-done${n >= 8 ? ' is-in' : ''}`}>{anim.done}</p>
          </Win>
          <ol className="so-claims">
            {changes.checks.map((c, i) => (
              <li key={c} className={i === lit ? 'is-lit' : i < lit ? 'is-past' : undefined}>
                <span>{i + 1}</span>{c}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
