import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Every page read. Every risk priced." The lede: "Here's what the bots
// pull from each part before your estimator starts." So the section is two
// sheets side by side: on the left the bid package, opened one part at a
// time as a blueprint sheet (its words, read as a light passes over it);
// on the right the estimator's scope sheet, one row per part, where what
// the bots pull from that part (its tags) lands once it has been read. The
// rows are the parts' tabs: picking one opens its sheet and stops the run.
// Every part's words are in the HTML, stacked in one cell so the height
// never moves; every tag holds its place from the start. The build writes
// the finished scope sheet.

const pad = (i) => String(i + 1).padStart(2, '0');

export default function CxPackage({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  // 1..count: that part is being read; count + 1: all read
  const [n] = useFinalLoop(ref, count + 1, { gap: 2600, hold: 4600, threshold: 0.3 });
  // once a part is picked the run stops where it was; parts picked since
  // are read too
  const [pick, setPick] = useState(null);

  const reading = pick ? -1 : (n >= 1 && n <= count ? n - 1 : -1);
  const open = pick ? pick.i : (n > count ? count - 1 : Math.max(0, n - 1));
  const filled = (i) => (pick ? i < pick.upto || pick.got.includes(i) : n > count || i < n);
  const got = s.items.filter((_, i) => filled(i)).length;
  const choose = (i) => setPick((p) => ({ i, upto: p ? p.upto : Math.min(n, count), got: [...(p ? p.got : []), i] }));

  return (
    <section className={`sec cx-pkg${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="cx-pkg-body" ref={ref}>
          <div className="cx-sheet">
            {reading >= 0 && <span key={reading} className="cx-sheet-beam" aria-hidden="true" />}
            <svg className="cx-sheet-lines" viewBox="0 0 320 120" aria-hidden="true" focusable="false">
              <path d="M10 20h300M10 100h300M40 10v100M120 10v100M200 10v100M280 10v100" />
              <path className="is-dim" d="M40 114h240M40 110v8M280 110v8" />
              <circle cx="40" cy="20" r="5" /><circle cx="120" cy="20" r="5" /><circle cx="200" cy="20" r="5" /><circle cx="280" cy="20" r="5" />
            </svg>
            <div className="cx-sheet-ps">
              {s.items.map((x, i) => (
                <div
                  key={x.title}
                  id={`cx-part-${i}`}
                  role="tabpanel"
                  aria-labelledby={`cx-row-${i}`}
                  className={`cx-sheet-p${i === open ? ' is-open' : ''}`}
                >
                  <div className="cx-sheet-top" aria-hidden="true">
                    <span className="cx-bubble"><Glyph emoji={x.icon} /></span>
                    <span className="cx-sheet-no">{pad(i)} / {pad(count - 1)}</span>
                  </div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cx-scope">
            <p className="cx-scope-h">
              <span className="cx-scope-ic" aria-hidden="true"><Icon name="list" /></span>
              <b>Scope sheet</b>
              <span className="cx-scope-n" aria-hidden="true">{got} / {count}</span>
            </p>
            <div className="cx-scope-rows" role="tablist" aria-label={s.eyebrow} aria-orientation="vertical">
              {s.items.map((x, i) => (
                <button
                  key={x.title}
                  type="button"
                  role="tab"
                  id={`cx-row-${i}`}
                  aria-controls={`cx-part-${i}`}
                  aria-selected={i === open}
                  tabIndex={i === open ? 0 : -1}
                  className={`cx-row${i === open ? ' is-open' : ''}${filled(i) ? ' is-got' : ''}${i === reading ? ' is-reading' : ''}`}
                  onClick={() => choose(i)}
                  onKeyDown={(e) => onTabKeys(e, count, open, choose)}
                >
                  <span className="cx-row-n" aria-hidden="true">{pad(i)}</span>
                  <span className="cx-row-t">{x.title}</span>
                  <span className="cx-row-tags">
                    {x.tags.map((t) => <span key={t} className="cx-tag"><b>{t}</b></span>)}
                  </span>
                  <span className="cx-row-ck" aria-hidden="true"><Icon name="check" /></span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
