import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';

// Before and after: the Star team's table, one side at a time. A switch
// flips the seven steps between the typical manual process (grey, crossed)
// and With Star (one teal lane, ticked), so the reader compares the same
// steps in place instead of reading three columns at once.
export default function ObCompare({ compare }) {
  const [step, manual, star] = compare.head;
  const [side, setSide] = useState(1);
  const sides = [manual, star];
  const isStar = side === 1;

  const onKey = (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const next = 1 - side;
    setSide(next);
    document.getElementById(`ob-cmp-tab-${next}`)?.focus();
  };

  return (
    <section className="sec ob-cmp" id="compare">
      <div className="wrap">
        <Head kicker={compare.kicker} heading={compare.heading} />
        <div className="ob-cmp-switch" role="tablist" aria-label={compare.heading} onKeyDown={onKey}>
          {sides.map((label, i) => (
            <button key={label} id={`ob-cmp-tab-${i}`} type="button" role="tab" aria-selected={i === side} aria-controls="ob-cmp-panel" tabIndex={i === side ? 0 : -1} className={i === 1 ? 'is-star' : undefined} onClick={() => setSide(i)}>
              <Icon name={i === 1 ? 'check' : 'x'} />{label}
            </button>
          ))}
        </div>
        <div id="ob-cmp-panel" role="tabpanel" aria-labelledby={`ob-cmp-tab-${side}`}>
          <table className={`ob-cmp-t${isStar ? ' is-star' : ''}`} key={side}>
            <thead>
              <tr><th scope="col">{step}</th><th scope="col">{sides[side]}</th></tr>
            </thead>
            <tbody>
              {compare.rows.map(([s, m, w], i) => (
                <tr key={s} style={{ '--i': i }}>
                  <th scope="row">{s}</th>
                  <td><Icon name={isStar ? 'check' : 'x'} /><span>{isStar ? w : m}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
