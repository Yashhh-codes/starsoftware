import React, { useRef } from 'react';
import { Html } from './parts';
import { useFinalLoop } from '../salesorder/ssr';

// Exceptions and learning, as one autonomy card under the heading. The top
// row: the target paragraph beside the straight-through rate week by week
// (the Star team's illustrative figures) on one true scale with the 80%
// target marked. The bottom row: the three checks, each with the product
// view it describes: a proposed match waiting in review mode, a saved rule
// with the decision that created it, and accounts set to auto-post or
// review. The rule is the Star team's own example (cashAppPage anims
// ca-learn); the review row and the accounts are illustrative and reuse
// the page's customer names.
const TARGET = 80;

function ReviewTile() {
  return (
    <div className="ca-au-mock ca-au-review" aria-hidden="true">
      <p className="ca-au-mock-t"><span>Proposed match</span><em className="ca-chip is-info">Review mode</em></p>
      <div className="ca-au-match">
        <span><b>Ridgeline Steel</b><small>ACH · $18,240.00</small></span>
        <i aria-hidden="true">→</i>
        <span><b>INV-20512</b><small>Confidence 91%</small></span>
      </div>
      <div className="ca-au-acts">
        <span className="is-go">Approve</span><span>Edit</span><span>Reject</span>
      </div>
    </div>
  );
}

function RuleTile({ steps }) {
  const [asked, answered, saved] = steps;
  return (
    <div className="ca-au-mock ca-au-rule" aria-hidden="true">
      <p className="ca-au-mock-t"><span>{saved[1]}</span><em className="ca-chip is-ok">{saved[4]}</em></p>
      <p className="ca-au-rule-who">{asked[2].split(' · ')[0]}</p>
      <p className="ca-au-rule-if"><small>When</small>{asked[1].replace(/^Exception: /, '')}</p>
      <p className="ca-au-rule-why"><small>{answered[0]}</small>{answered[1]}</p>
      <p className="ca-au-rule-src">{saved[2]}</p>
    </div>
  );
}

const ACCOUNTS = [
  ['Coastline Fabrication', 'Auto-post', true],
  ['Apex Heavy Equipment', 'Auto-post', true],
  ['New account', 'Review', false],
];

function AutonomyTile() {
  return (
    <div className="ca-au-mock ca-au-acc" aria-hidden="true">
      <p className="ca-au-mock-t"><span>Autonomy by customer</span></p>
      <ul>
        {ACCOUNTS.map(([name, mode, on]) => (
          <li key={name}>
            <b>{name}</b>
            <span className={`ca-au-switch${on ? ' is-on' : ''}`}><i /></span>
            <em className={`ca-chip ${on ? 'is-ok' : 'is-work'}`}>{mode}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CaLearning({ learning, anim }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, anim.bars.length, { gap: 650, hold: 6000 });
  const [lede, target] = learning.paras;
  const tiles = [<ReviewTile key="r" />, <RuleTile key="u" steps={anim.steps} />, <AutonomyTile key="a" />];

  return (
    <section className="sec ca-learn" id="learning">
      <div className="wrap">
        <div className="ca-head">
          <p className="ca-kicker">{learning.kicker}</p>
          <h2>{learning.heading}</h2>
          <p className="ca-lede">{lede}</p>
        </div>

        <div className="ca-au">
          <div className="ca-au-rate">
            <p className="ca-au-rate-text">{target}</p>
            <figure className="ca-au-weeks" ref={ref} aria-label={anim.alt}>
              <figcaption>{anim.barsTitle}</figcaption>
              <ol>
                {anim.bars.map(([wk, pct, note, tone], i) => (
                  <li key={wk} className={`${tone ? `is-${tone}` : ''}${n > i ? ' is-on' : ''}`}>
                    <b>{pct}</b>
                    <span className="ca-au-track">
                      <i style={{ width: n > i ? pct : 0 }} />
                      <em style={{ left: `${TARGET}%` }} />
                    </span>
                    <span className="ca-au-wk"><strong>{wk}</strong>{note}</span>
                  </li>
                ))}
              </ol>
            </figure>
          </div>

          <ul className="ca-au-tiles">
            {learning.checks.map((c, i) => (
              <li key={c}>
                {tiles[i]}
                <Html as="p" className="ca-au-tile-text" html={c} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
