import React from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// A day in receiving inspection, before and after: one row per task, the
// manual way struck through in red on the left of each row, the bots' way
// in teal on the right. A real table; on a phone each row stacks.
export default function QcBeforeAfter({ ba }) {
  const [task, manual, star] = ba.cols;
  return (
    <section className="sec qc-ba" id="before-after">
      <div className="wrap">
        <Head kicker={ba.kicker} heading={ba.heading} />
        <table className="qc-ba-table">
          <thead>
            <tr><th scope="col">{task}</th><th scope="col">{manual}</th><th scope="col">{star}</th></tr>
          </thead>
          <tbody>
            {ba.rows.map(([a, b, c]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td className="is-bad" data-label={manual}><i aria-hidden="true"><Icon name="x" /></i>{b}</td>
                <td className="is-good" data-label={star}><i aria-hidden="true"><Icon name="check" /></i>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
