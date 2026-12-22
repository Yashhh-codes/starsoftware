import React, { useEffect, useRef } from 'react';
import Icon from '../home/Icon';
import { Head, useAutoCycle } from './parts';

// The glossary as a lexicon: all the terms drift past in two rows running
// opposite ways (they stop under the pointer or keyboard, and stand still
// for reduced motion); the chosen term is defined large on an index card
// beneath, its initial set as a watermark and its place shown (07 / 22).
// The card turns to the next term every few seconds, a bar running along
// its foot; it waits while the pointer rests on the terms, and a picked
// term stays twice as long. Every definition is in the page
// as one dictionary list, the cards stacked in one place so the height
// never jumps. Each term keeps the Star team's anchor (#term-dso and so
// on), and opening the page at one selects it.
const TURN = 6500;
const pad = (n) => String(n).padStart(2, '0');

export default function CaGlossary({ glossary }) {
  const items = glossary.items;
  const n = items.length;
  const ref = useRef(null);
  const { at, pick, run, wait, seq, hold } = useAutoCycle(ref, n, TURN);

  useEffect(() => {
    const select = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const i = items.findIndex(([x]) => x === id);
      if (i >= 0) pick(i);
    };
    select();
    window.addEventListener('hashchange', select);
    return () => window.removeEventListener('hashchange', select);
  }, [items]); // eslint-disable-line react-hooks/exhaustive-deps

  const half = Math.ceil(n / 2);
  const rows = [items.slice(0, half).map((x, j) => [x, j]), items.slice(half).map((x, j) => [x, j + half])];

  return (
    <section className="sec ca-gloss" id="glossary">
      <div className="wrap">
        <Head kicker={glossary.kicker} heading={glossary.heading} lede={glossary.lede} />
        <div className="ca-lx" ref={ref}>
          <div className="ca-lx-rows" {...hold}>
            {rows.map((row, r) => (
              <div key={r} className={`ca-lx-row${r ? ' is-rev' : ''}`}>
                <div className="ca-lx-track">
                  {[0, 1].map((copy) => (
                    <ul key={copy} className="ca-lx-set" aria-hidden={copy ? 'true' : undefined}>
                      {row.map(([[id, t], i]) => (
                        <li key={id}>
                          <button
                            type="button"
                            tabIndex={copy ? -1 : undefined}
                            aria-pressed={copy ? undefined : i === at}
                            aria-controls="ca-lx-card"
                            className={i === at ? 'is-on' : undefined}
                            onClick={() => pick(i)}
                          >
                            {t}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="ca-lx-card" id="ca-lx-card">
            <dl className="ca-lx-dl">
              {items.map(([id, t, d], i) => (
                <div key={id} className={i === at ? 'is-on' : undefined} data-l={t.charAt(0)} data-n={`${pad(i + 1)} / ${pad(n)}`}>
                  <dt id={id}>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
            <div className="ca-lx-nav">
              <button type="button" aria-label="Previous term" onClick={() => pick(at - 1)}><Icon name="left" /></button>
              <button type="button" aria-label="Next term" onClick={() => pick(at + 1)}><Icon name="right" /></button>
            </div>
            <span className={`ca-lx-bar${run ? ' is-run' : ''}`} key={`${seq}-${run}`} style={{ '--t': `${wait}ms` }} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
