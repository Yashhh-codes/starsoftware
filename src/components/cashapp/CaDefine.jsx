import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Html } from './parts';
import { useFinalLoop } from '../salesorder/ssr';

// "What is cash application?": the definition beside the thing it defines.
// One deposit lands in the bank, its remittance arrives on its own, and the
// two meet in one cash receipt whose invoice lines close one by one before
// it posts to the ERP. Under it, the two questions every AR team asks, both
// answers open side by side.
//
// The example is illustrative and reuses the page's own figures: the hero's
// "$48,210.00 matched to 6 invoices" from an emailed PDF. The six invoice
// amounts add up to that deposit.
const LINES = [
  ['INV-20418', '12,480.00'],
  ['INV-20431', '9,365.50'],
  ['INV-20437', '8,920.00'],
  ['INV-20452', '7,642.25'],
  ['INV-20460', '5,410.75'],
  ['INV-20466', '4,391.50'],
];
// 1 deposit lands, 2 remittance arrives, 3 the two are matched, 4..9 the
// six lines apply, 10 the receipt posts.
const STEPS = 4 + LINES.length;
const GAPS = [900, 1100, 1000, ...LINES.map(() => 380), 700];
const MARKS = ['clock', 'alert'];

export default function CaDefine({ define }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, STEPS, { gaps: GAPS, hold: 3600 });
  const applied = Math.max(0, Math.min(LINES.length, n - 3));
  const posted = n >= STEPS;
  return (
    <section className="sec ca-def" id="what-is-cash-application">
      <div className="wrap">
        <div className="ca-def-top">
          <div className="ca-def-copy">
            <p className="ca-kicker">{define.kicker}</p>
            <h2>{define.heading}</h2>
            <Html className="ca-def-answer" html={define.answer} />
          </div>

          <figure className="ca-def-fig" ref={ref}>
            <figcaption className="sr-only">
              Illustration: a $48,210.00 bank deposit and its emailed remittance arrive separately, are matched, the six invoices it pays are applied and the cash receipt posts to the ERP.
            </figcaption>
            <div className="ca-def-ins" aria-hidden="true">
              <div className={`ca-def-in${n >= 1 ? ' is-in' : ''}`}>
                <span className="ca-def-in-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 9.5 12 4.5l8.5 5M5 9.5v8M9.7 9.5v8M14.3 9.5v8M19 9.5v8M3.5 20h17" /></svg>
                </span>
                <small>Bank deposit</small>
                <b>$48,210.00</b>
                <em>ACH · Coastline Fab</em>
              </div>
              <div className={`ca-def-in${n >= 2 ? ' is-in' : ''}`}>
                <span className="ca-def-in-ic"><Icon name="mail" /></span>
                <small>Remittance advice</small>
                <b>6 invoices</b>
                <em>Email PDF · arrives separately</em>
              </div>
            </div>

            <svg className={`ca-def-join${n >= 3 ? ' is-on' : ''}`} viewBox="0 0 400 56" preserveAspectRatio="none" aria-hidden="true">
              <path d="M100 0 C100 30 200 24 200 56" />
              <path d="M300 0 C300 30 200 24 200 56" />
            </svg>

            <div className={`ca-def-rec${n >= 3 ? ' is-on' : ''}`} aria-hidden="true">
              <div className="ca-def-rec-head">
                <b>Cash receipt</b>
                <span className={`ca-chip ${posted ? 'is-ok' : n >= 3 ? 'is-info' : 'is-work'}`}>{posted ? 'Posted to ERP' : n >= 3 ? 'Matched' : 'Waiting'}</span>
              </div>
              <ol className="ca-def-lines">
                {LINES.map(([inv, amt], i) => (
                  <li key={inv} className={i < applied ? 'is-on' : undefined}>
                    <span className="ca-def-tick"><svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                    <span className="ca-def-inv">{inv}</span>
                    <span className="ca-def-amt">{amt}</span>
                    <span className="ca-def-state">{i < applied ? 'Closed' : 'Open'}</span>
                  </li>
                ))}
              </ol>
              <div className="ca-def-total">
                <span>Applied</span>
                <b>${applied === LINES.length ? '48,210.00' : LINES.slice(0, applied).reduce((t, [, a]) => t + Number(a.replace(/,/g, '')), 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</b>
                <span className="ca-def-of">of $48,210.00</span>
              </div>
            </div>
          </figure>
        </div>

        <dl className="ca-def-qs">
          {define.points.map(([q, a], i) => (
            <div key={q} className="ca-def-q">
              <dt>
                <span className="ca-def-q-ic" aria-hidden="true"><Icon name={MARKS[i] || 'doc'} /></span>
                {q}
              </dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
