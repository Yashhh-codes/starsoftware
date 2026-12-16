import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// "Reads, checks, remembers, decides. From bid day to final retainage." The
// five bots as one console: the bots listed down the side, the chosen bot
// open beside them. Its title, words and results sit on top; under them
// its worked example, the document it reads and, after the arrow, the
// bot's review, whose rows fill in one by one down to the decision (the
// Star team's own example values); its points close the panel. The console
// moves on by itself while on screen until a bot is picked. Every bot's
// panel is in the HTML, stacked in one cell, so the height never moves.

const GLYPHS = ['📐', '⚖️', '🧾', '🔩', '🧪']; // bids, contracts, pay apps, invoices, certs
const MARK = { ok: 'check', warn: 'alert', hist: 'clock' };
const DEC = { route: 'route', hold: 'alert', approve: 'check' };
const STEP_MS = 8200;

function Example({ flow }) {
  const { doc, out } = flow;
  return (
    <div className="cx-bt-ex">
      <div className="cx-bt-doc">
        <p className="cx-bt-doc-h"><Icon name="doc" /><b>{doc.title}</b><span>{doc.tag}</span></p>
        <dl>
          {doc.lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
      <span className="cx-bt-arrow" aria-hidden="true"><i /><Icon name="right" /></span>
      <div className="cx-bt-rev">
        <p className="cx-bt-rev-h"><span className="cx-bt-bot">{flow.bot}</span><b>{out.title}</b><span className="cx-bt-tag">{out.tag}</span></p>
        <ul>
          {out.rows.map((r, i) => (
            <li key={r.k} className={r.dec ? `is-dec d-${r.dec}` : `m-${r.mark}`} style={{ '--i': i }}>
              <span className="cx-bt-mark" aria-hidden="true"><Icon name={r.dec ? DEC[r.dec] || 'route' : MARK[r.mark] || 'check'} /></span>
              <span className="cx-bt-k">{r.k}</span>
              <span className="cx-bt-v">{r.v}</span>
            </li>
          ))}
        </ul>
        <p className="cx-bt-foot">{out.foot.map((f) => <span key={f}>{f}</span>)}</p>
      </div>
    </div>
  );
}

export default function CxBots({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3 });
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(false);
  const count = s.tabs.length;

  useEffect(() => {
    if (reduce || picked || !seen) return undefined;
    const t = setInterval(() => setAt((a) => (a + 1) % count), STEP_MS);
    return () => clearInterval(t);
  }, [reduce, picked, seen, count]);

  const pick = (i) => { setPicked(true); setAt(i); };

  return (
    <section className={`sec cx-bots${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`cx-bt${!reduce && !picked && seen ? " is-auto" : ""}`} ref={ref}>
          <div className="cx-bt-rail" role="tablist" aria-label={s.eyebrow} aria-orientation="vertical">
            {s.tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`cx-bt-tab-${i}`}
                aria-controls={`cx-bt-panel-${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={`cx-bt-tab${i === at ? ' is-on' : ''}`}
                onClick={() => pick(i)}
                onKeyDown={(e) => onTabKeys(e, count, at, pick)}
              >
                <span className="cx-bt-tab-ic" aria-hidden="true"><Glyph emoji={GLYPHS[i] || '📄'} /></span>
                <span className="cx-bt-tab-t"><b>{t.label}</b><small>{t.kicker}</small></span>
              </button>
            ))}
          </div>

          <div className="cx-bt-panels">
            {s.tabs.map((t, i) => (
              <div
                key={t.label}
                id={`cx-bt-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`cx-bt-tab-${i}`}
                className={`cx-bt-panel${i === at ? ' is-open' : ''}`}
              >
                <div className="cx-bt-top">
                  <div className="cx-bt-copy">
                    <p className="cx-bt-kick">{t.kicker}</p>
                    <h3>{t.title}</h3>
                    <p className="cx-bt-text">{t.text}</p>
                  </div>
                  <ul className="cx-bt-res">
                    {t.results.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
                  </ul>
                </div>
                <Example flow={t.flow} />
                <ul className="cx-bt-pts">
                  {t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
