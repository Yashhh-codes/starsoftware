import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "What the bots check before QC signs." drawn as a lab rack: one test tube
// per check, eight in all. The tubes fill one after another as each check
// runs (the open panel under the rack shows that check's words and tags);
// when all eight are through, QC's signature is written at the end of the
// rack. A tube can be picked to open its check, which stops the run. Every
// panel is in the HTML, stacked in one cell so the height never moves; the
// build writes the finished rack, signed.

export default function PxRack({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  // 1..count: that tube is running; count + 1: all through and signed
  const [n] = useFinalLoop(ref, count + 1, { gap: 1600, hold: 4200, threshold: 0.3 });
  const [picked, setPicked] = useState(null);

  const running = picked ?? (n >= 1 && n <= count ? n - 1 : -1);
  const done = (i) => (picked !== null ? i < picked : n > count || i < n - 1);
  const signed = picked === null && n > count;
  const open = picked ?? (n > count ? count - 1 : Math.max(0, n - 1));
  const pick = (i) => setPicked(i);
  const pad = (i) => String(i + 1).padStart(2, '0');

  return (
    <section className={`sec px-rack${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-rack-card" ref={ref}>
          <div className="px-rack-row">
            <div className="px-tubes" role="tablist" aria-label={s.eyebrow}>
              {s.items.map((x, i) => {
                const state = i === running ? ' is-run' : done(i) ? ' is-done' : '';
                return (
                  <button
                    key={x.title}
                    type="button"
                    role="tab"
                    id={`px-tube-${i}`}
                    aria-controls={`px-check-${i}`}
                    aria-selected={i === open}
                    tabIndex={i === open ? 0 : -1}
                    className={`px-tube${state}${i === open ? ' is-open' : ''}`}
                    onClick={() => pick(i)}
                    onKeyDown={(e) => onTabKeys(e, count, open, pick)}
                  >
                    <span className="px-tube-glass" aria-hidden="true">
                      <i className="px-tube-liquid" />
                      <b><Icon name="check" /></b>
                    </span>
                    <span className="px-tube-n" aria-hidden="true">{pad(i)}</span>
                    <span className="px-tube-t">{x.title}</span>
                  </button>
                );
              })}
            </div>
            <div className={`px-sign${signed ? ' is-on' : ''}`} aria-hidden="true">
              <svg viewBox="0 0 120 44" className="px-sign-ink">
                <path d="M4 30c8-14 14-22 18-18s-6 20-2 20 10-24 16-22-4 18 2 18 8-14 14-14 2 12 8 10 10-10 16-8 4 8 12 6 14-4 26-6" />
              </svg>
              <span className="px-sign-line" />
              <span className="px-sign-l">QC</span>
            </div>
          </div>

          <div className="px-checks">
            {s.items.map((x, i) => (
              <div
                key={x.title}
                id={`px-check-${i}`}
                role="tabpanel"
                aria-labelledby={`px-tube-${i}`}
                className={`px-check${i === open ? ' is-open' : ''}`}
              >
                <span className="px-check-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                <div className="px-check-txt">
                  <span className="px-check-n" aria-hidden="true">{pad(i)} / {pad(count - 1)}</span>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
                <ul className="px-check-tags">
                  {x.tags.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
