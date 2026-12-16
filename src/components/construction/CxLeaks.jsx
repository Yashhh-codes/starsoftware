import React, { useRef } from 'react';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Win the job, then keep the cash." The lede calls the six items "the
// leaks the bots close", so they hang off one cash line: a pipe runs across
// the top of every card, and each card's icon sits on it as a valve. A
// valve still leaking drips; the leaks are closed in turn, cash flows
// through that stretch of pipe in the theme's teal and the valve is shut,
// until the line is whole. Every word is on the page from the start; only
// the pipe's fill, the valve and the drips change (transform, colour and
// opacity), so nothing moves. The build writes every leak closed. On a phone
// the cards sit in one row to swipe, the pipe running through them.

export default function CxLeaks({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  // 0 nothing closed yet, 1..count the leaks closed in turn
  const [n] = useFinalLoop(ref, count, { gap: 1100, hold: 5200, threshold: 0.25 });

  return (
    <section className={`sec cx-leaks${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ul className="cx-lk" ref={ref} tabIndex={0} aria-label={s.eyebrow}>
          {s.items.map((x, i) => (
            <li key={x.title} className={`cx-lk-card${n > i ? ' is-shut' : ''}`}>
              <div className="cx-lk-pipe" aria-hidden="true">
                <span className="cx-lk-line"><i /></span>
                <span className="cx-lk-valve"><Glyph emoji={x.icon} /></span>
                <span className="cx-lk-drips"><i /><i /><i /></span>
                <span className="cx-lk-state"><b className="is-leak">Leak</b><b className="is-shut">Closed</b></span>
              </div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <ul className="cx-lk-tags">
                {x.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
