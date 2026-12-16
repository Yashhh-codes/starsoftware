import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Your estimators, PMs and accountants spend the day on paper a bot could
// read." The six problems and what the bots do about each, as one board in
// two panels: the day as it is on the left (each problem, its words and
// what it costs) and, row for row on the right, the same work with Star.
// The rows are worked in turn: a line runs across from the problem to its
// fix, the row lights and the fix is ticked, until the board is clear.
// Every word is on the page from the start; only lines, ticks and tints
// change, so nothing moves. The build writes the cleared board. On a phone
// the board would run very long, so there one row shows at a time, picked
// from a row of numbers (all six stay in the HTML, stacked in one cell).

export default function CxDay({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  // 0 nothing worked yet, 1..count the rows worked in turn
  const [n] = useFinalLoop(ref, count, { gap: 1400, hold: 5200, threshold: 0.25 });
  const fixLabel = s.items[0]?.fixLabel || 'With Star';
  const [picked, setPicked] = useState(null);
  const open = picked ?? Math.max(0, Math.min(n, count) - 1);

  return (
    <section className={`sec cx-day${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="cx-day-board" ref={ref}>
          <div className="cx-day-pick" role="group" aria-label={s.eyebrow}>
            {s.items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                className={`${i === open ? 'is-open' : ''}${n > i || picked !== null ? ' is-done' : ''}`}
                aria-label={`${i + 1} ${x.title}`}
                aria-pressed={i === open}
                onClick={() => setPicked(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <div className="cx-day-h" aria-hidden="true">
            <span>Today</span>
            <span />
            <span className="is-star">{fixLabel}</span>
          </div>
          <ol className="cx-day-rows">
            {s.items.map((x, i) => (
              <li key={x.title} className={`cx-day-row${n > i || picked === i ? ' is-done' : ''}${(picked === null ? n === i + 1 : picked === i) ? ' is-now' : ''}${i === open ? ' is-open' : ''}`}>
                <div className="cx-day-pb">
                  <span className="cx-day-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                  <div className="cx-day-pbt">
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                    <span className="cx-day-cost"><Icon name="alert" />{x.cost}</span>
                  </div>
                </div>
                <div className="cx-day-link" aria-hidden="true"><i /><b><Icon name="right" /></b></div>
                <div className="cx-day-fx">
                  <span className="cx-day-ck" aria-hidden="true"><Icon name="check" /></span>
                  <p><span className="cx-day-fl">{x.fixLabel}</span>{x.fix}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
