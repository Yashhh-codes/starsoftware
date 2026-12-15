import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// "Reads, checks, remembers, decides. From supplier COA to customer
// chargeback." The five bots as a deck of cards. The chosen bot's card is
// in front; the others stack straight behind it, only their top edges
// showing, each with its name, so any can be brought forward. The front
// card holds the bot's words, points and results on the left and, on the
// right, its worked example: the document it reads, and the bot's review
// pinned over its corner, the rows filling in one by one to the decision
// (all the Star team's own example values). The deck moves on by itself
// while on screen until a card is picked. Every card is in the HTML; the
// build writes the first in front.

const GLYPHS = ['🧪', '📋', '🔗', '✉', '$']; // COA, supplier, trace, orders, AR
const MARK = { ok: 'check', warn: 'alert', hist: 'clock' };
const STEP_MS = 7800;
const EDGE = 46; // how much of each card behind shows (40px+ to tap even scaled)

function Example({ flow }) {
  const { doc, out } = flow;
  return (
    <div className="px-dk-ex" aria-label={`${doc.title} and ${out.title}`}>
      <div className="px-dk-doc">
        <p className="px-dk-doc-h"><Icon name="doc" /><b>{doc.title}</b><span>{doc.tag}</span></p>
        <dl>
          {doc.lines.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>
      <div className="px-dk-slip">
        <p className="px-dk-slip-h"><span className="px-dk-bot">{flow.bot}</span><b>{out.title}</b><span className="px-dk-flags">{out.tag}</span></p>
        <ul>
          {out.rows.map((r, i) => (
            <li key={r.k} className={`${r.dec ? `is-dec d-${r.dec}` : `m-${r.mark}`}`} style={{ '--i': i }}>
              <span className="px-dk-mark" aria-hidden="true">{r.dec ? <Icon name={r.dec === 'hold' ? 'alert' : 'route'} /> : <Icon name={MARK[r.mark] || 'check'} />}</span>
              <span className="px-dk-k">{r.k}</span>
              <span className="px-dk-v">{r.v}</span>
            </li>
          ))}
        </ul>
        <p className="px-dk-foot">{out.foot.map((f) => <span key={f}>{f}</span>)}</p>
      </div>
    </div>
  );
}

export default function PxDeck({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const count = s.tabs.length;
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (reduce || held || !onScreen) return undefined;
    const t = setTimeout(() => setAt((v) => (v + 1) % count), STEP_MS);
    return () => clearTimeout(t);
  }, [at, held, onScreen, reduce, count]);

  const pick = (i) => { setHeld(true); setAt(i); };

  return (
    <section className={`sec px-dk${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-dk-deck" ref={ref} style={{ '--edge': `${EDGE}px`, '--n': count }}>
          {s.tabs.map((t, i) => {
            const p = (i - at + count) % count; // 0 front, 1.. behind
            const front = p === 0;
            return (
              <article
                key={t.label}
                className={`px-dk-card${front ? ' is-front' : ''}`}
                style={{ '--p': p, zIndex: count - p }}
              >
                <button
                  type="button"
                  className="px-dk-edge"
                  disabled={front}
                  onClick={() => pick(i)}
                >
                  <span className="px-dk-ic" aria-hidden="true"><Glyph emoji={GLYPHS[i % GLYPHS.length]} /></span>
                  <b>{t.label}</b>
                  <span className="px-dk-kick">{t.kicker}</span>
                  <span className="px-dk-num" aria-hidden="true">{i + 1} / {count}</span>
                </button>
                <div className="px-dk-body">
                  <div className="px-dk-words">
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                    <ul className="px-dk-points">
                      {t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                    </ul>
                    <div className="px-dk-results">
                      {t.results.map(([big, small]) => <p key={big + small}><b>{big}</b><span>{small}</span></p>)}
                    </div>
                  </div>
                  <Example flow={t.flow} />
                </div>
              </article>
            );
          })}
        </div>
        <div className="px-dk-pick" role="group" aria-label={s.eyebrow}>
          {s.tabs.map((t, i) => (
            <button key={t.label} type="button" aria-pressed={i === at} className={i === at ? 'is-on' : undefined} onClick={() => pick(i)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
