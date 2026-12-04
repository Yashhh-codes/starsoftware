import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// A day in operations, before and after: one switch flips all seven tasks
// between how they are done by hand today and how the bots do them. Each
// task carries a bar for the effort it takes, long and amber by hand,
// short and teal with the bots, so the change is seen before it is read.

// Relative effort by hand (the bots' bar is a sliver of it); a drawing,
// not a measurement.
const EFFORT = [0.92, 0.8, 0.66, 0.74, 0.58, 0.88, 0.62];

export default function OpBeforeAfter({ data }) {
  const [star, setStar] = useState(false);
  const [task, manual, withStar] = data.head;
  return (
    <section className="sec op-ba" id="before-after">
      <div className="wrap">
        <div className="op-ba-top">
          <Head kicker={data.kicker} heading={data.heading} />
          <div className="op-switch" role="group" aria-label={data.heading}>
            <button type="button" aria-pressed={!star} onClick={() => setStar(false)}><Icon name="clock" />{manual}</button>
            <button type="button" aria-pressed={star} onClick={() => setStar(true)}><Icon name="check" />{withStar}</button>
          </div>
        </div>
        <div className={`op-ba-board${star ? ' is-star' : ''}`}>
          <p className="op-ba-label" aria-hidden="true"><span>{task}</span><span>{star ? withStar : manual}</span></p>
          <ol>
            {data.rows.map(([t, m, s], i) => (
              <li key={t}>
                <span className="op-ba-task">{t}</span>
                <span className="op-ba-how">
                  <span className="op-ba-bar" aria-hidden="true"><i style={{ '--w': star ? 0.12 : EFFORT[i] }} /></span>
                  <span className="op-ba-m" hidden={star}>{m}</span>
                  <span className="op-ba-s" hidden={!star}>{s}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
