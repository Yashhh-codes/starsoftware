import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// "Reads, checks, remembers, decides. From supplier COA to customer
// chargeback." The heading's own line, drawn: the five bots as stations on
// one line running from the supplier's COA to the customer's chargeback, in
// the order the material moves. The line fills up to the chosen bot. Under
// it, the chosen bot: its words, points and results on the left; on the
// right one review record, the way a GMP file keeps it: the document the
// bot read beside the checks it ran (filling in one by one), the decision
// across the foot, then the time and what was logged (the Star team's own
// example values). The line moves on by itself while on screen until a bot
// is picked. Every bot's panel is in the HTML, stacked in one cell, so the
// height never moves.

const GLYPHS = ['🧪', '📋', '🔗', '✉', '$']; // COA, supplier, trace, orders, AR
const MARK = { ok: 'check', warn: 'alert', hist: 'clock' };
const DEC = { hold: 'alert', route: 'route', approve: 'check' };
const STEP_MS = 7800;

function Record({ flow }) {
  const { doc, out } = flow;
  const checks = out.rows.filter((r) => !r.dec);
  const decision = out.rows.find((r) => r.dec);
  return (
    <div className="px-ln-rec">
      <p className="px-ln-rec-h">
        <span className="px-ln-bot">{flow.bot}</span>
        <b>{out.title}</b>
        <span className="px-ln-flags">{out.tag}</span>
      </p>
      <div className="px-ln-panes">
        <div className="px-ln-doc">
          <p className="px-ln-doc-h"><Icon name="doc" /><b>{doc.title}</b><span>{doc.tag}</span></p>
          <dl>
            {doc.lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <span className="px-ln-to" aria-hidden="true"><Icon name="right" /></span>
        <ul className="px-ln-checks">
          {checks.map((r, i) => (
            <li key={r.k} className={`m-${r.mark}`} style={{ '--i': i }}>
              <span className="px-ln-mark" aria-hidden="true"><Icon name={MARK[r.mark] || 'check'} /></span>
              <span className="px-ln-k">{r.k}</span>
              <span className="px-ln-v">{r.v}</span>
            </li>
          ))}
        </ul>
      </div>
      {decision && (
        <p className={`px-ln-dec d-${decision.dec}`} style={{ '--i': checks.length }}>
          <span className="px-ln-mark" aria-hidden="true"><Icon name={DEC[decision.dec] || 'route'} /></span>
          <span className="px-ln-k">{decision.k}</span>
          <b className="px-ln-v">{decision.v}</b>
        </p>
      )}
      <p className="px-ln-foot">{out.foot.map((f) => <span key={f}>{f}</span>)}</p>
    </div>
  );
}

export default function PxLine({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3 });
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(false);
  const count = s.tabs.length;
  const auto = !reduce && !picked && seen;

  useEffect(() => {
    if (!auto) return undefined;
    const t = setTimeout(() => setAt((a) => (a + 1) % count), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, at, count]);

  const pick = (i) => { setPicked(true); setAt(i); };

  return (
    <section className={`sec px-ln${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`px-ln-box${auto ? ' is-auto' : ''}`} ref={ref} style={{ '--n': count, '--at': at }}>
          <div className="px-ln-line" role="tablist" aria-label={s.eyebrow}>
            <span className="px-ln-rail" aria-hidden="true"><i /></span>
            {s.tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`px-ln-tab-${i}`}
                aria-controls={`px-ln-panel-${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={`px-ln-stop${i === at ? ' is-on' : ''}${i < at ? ' is-past' : ''}`}
                onClick={() => pick(i)}
                onKeyDown={(e) => onTabKeys(e, count, at, pick)}
              >
                <span className="px-ln-node" aria-hidden="true"><Glyph emoji={GLYPHS[i] || '📄'} /></span>
                <span className="px-ln-name"><b>{t.label}</b><small>{t.kicker}</small></span>
              </button>
            ))}
          </div>

          <div className="px-ln-panels">
            {s.tabs.map((t, i) => (
              <div
                key={t.label}
                id={`px-ln-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`px-ln-tab-${i}`}
                className={`px-ln-panel${i === at ? ' is-open' : ''}`}
              >
                <div className="px-ln-words">
                  <div className="px-ln-lead">
                    <p className="px-ln-kick">{t.kicker}</p>
                    <h3>{t.title}</h3>
                    <p className="px-ln-text">{t.text}</p>
                  </div>
                  <div className="px-ln-more">
                    <ul className="px-ln-pts">
                      {t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                    </ul>
                    <dl className="px-ln-res">
                      {t.results.map(([big, small]) => <div key={big + small}><dt>{big}</dt><dd>{small}</dd></div>)}
                    </dl>
                  </div>
                </div>
                <Record flow={t.flow} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
