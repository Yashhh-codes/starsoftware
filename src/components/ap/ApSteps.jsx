import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Head, rich } from './parts';

// The nine steps: one invoice on a photo with the current step written over
// it, including the record that step leaves. Beside it, the nine steps as a
// short list of names to pick from. Plays by itself while on screen.
export default function ApSteps({ steps, caption }) {
  const ref = useRef(null);
  const total = steps.items.length;
  const [n, setN] = useLoop(ref, total, { gap: 2800, hold: 4200 });
  const at = Math.min(Math.max(n, 1), total) - 1;
  const [num, name, title, text, ex] = steps.items[at];

  return (
    <section className="sec ax-steps" id="how">
      <div className="wrap">
        <Head kicker={steps.kicker} heading={steps.heading} lede={steps.lede} />

        <div className="ax-run" ref={ref}>
          <div className="ax-run-media">
            <img src="/ap/img/ap-capture.webp" alt="A supplier invoice and packing slip arriving beside an inbox of PDF attachments" loading="lazy" width="1088" height="608" />
            <div className="ax-run-now" key={at} aria-live="polite">
              <span>{num} · {name}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <p className="ax-run-ex">{rich(ex)}</p>
            </div>
            <div className="ax-run-dots" aria-hidden="true">
              {steps.items.map(([k], i) => <i key={k} className={i <= at ? 'on' : undefined} />)}
            </div>
          </div>

          <div className="ax-record">
            <p className="ax-record-top"><b>INV-48213</b><span>{caption}</span></p>
            <ol>
              {steps.items.map(([k, label], i) => {
                const state = i < at || n >= total ? 'is-done' : i === at ? 'is-now' : '';
                return (
                  <li key={k} className={state}>
                    <button type="button" aria-current={i === at ? 'step' : undefined} onClick={() => setN(i + 1)}>
                      <i>{k}</i>
                      <b>{label}</b>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
