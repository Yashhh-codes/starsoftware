import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, onTabKeys, useCycle } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';
import keepInPlace from '../../utils/keepInPlace';

// "Reads, checks, remembers, decides. From RFQ to cash." The five bots as a
// row of tabs. The chosen bot's panel: on the left its worked example, the
// document as it arrives (its own lines, read one by one), the wires that
// funnel those lines into the bot and fan out again, and the record the bot
// writes (rows filling in, each passed or flagged, then the footer), with
// the bot's two results underneath; on the right its title, text and
// points. Every panel is on the page, stacked in one place (the others
// invisible), so the height never changes and all the words are in the
// HTML; the build writes each example finished. The tabs step through by
// themselves on wide screens until someone picks one.

const GLYPH = ['📄', '✉', '🧪', '🧾', '$'];
const MARK = { ok: ['check', 'passed'], warn: ['alert', 'flagged'] };

function useWide(query) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setWide(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return wide;
}

// Steps 0..total while `active`: the document's lines, then the record's
// rows, then the footer. Finished at the build and with reduced motion.
function useRun(total, active) {
  const reduce = usePrefersReducedMotion();
  const [n, setN] = useState(SERVER || reduce ? total : 0);
  useEffect(() => {
    if (reduce || !active) { setN(total); return undefined; }
    setN(0);
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= total) clearInterval(t);
    }, 320);
    return () => clearInterval(t);
  }, [total, active, reduce]);
  return n;
}

// the wires: one from each document line into the bot, one from the bot
// out to each record row (spaced evenly; the bundle, not exact pairs)
function Wires({ from, to }) {
  const ys = (k) => Array.from({ length: k }, (_, i) => 18 + ((i + 0.5) * 64) / k);
  return (
    <svg className="ms-bx-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {ys(from).map((y, i) => <path key={`a${i}`} d={`M0 ${y} C 26 ${y}, 24 50, 50 50`} vectorEffect="non-scaling-stroke" />)}
      {ys(to).map((y, i) => <path key={`b${i}`} d={`M50 50 C 76 50, 74 ${y}, 100 ${y}`} vectorEffect="non-scaling-stroke" />)}
    </svg>
  );
}

function Example({ t, live }) {
  const { doc, bot, out } = t.flow;
  const L = doc.lines.length;
  const R = out.rows.length;
  const n = useRun(L + R + 1, live);
  const warned = out.rows.some((r) => r.mark === 'warn');
  return (
    <div className={`ms-bx${n > L ? ' is-through' : ''}`}>
      <div className="ms-bx-doc">
        <div className="ms-bx-hd">
          <span className="ms-bx-ic" aria-hidden="true"><Icon name="doc" /></span>
          <b>{doc.title}</b>
          <span className="ms-bx-tag">{doc.tag}</span>
        </div>
        <dl>
          {doc.lines.map(([k, v], i) => (
            <div key={`${k}${i}`} className={n > i ? 'is-read' : undefined}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </div>

      <div className="ms-bx-mid">
        <Wires from={L} to={R} />
        <span className="ms-bx-bot"><span className="ms-bx-core" aria-hidden="true"><Icon name="pulse" /></span><b>{bot}</b></span>
      </div>

      <div className="ms-bx-out">
        <div className="ms-bx-hd">
          <b>{out.title}</b>
          <span className={`ms-bx-tag is-out${warned ? ' is-warn' : ''}`}>{out.tag}</span>
        </div>
        <ul>
          {out.rows.map((r, i) => {
            const [ic, label] = MARK[r.mark] || MARK.ok;
            return (
              <li key={r.k} className={`m-${r.mark}${n > L + i ? ' is-in' : ''}`}>
                <span className="ms-bx-k">{r.k}</span>
                <span className="ms-bx-v">{r.v}</span>
                <span className="ms-bx-m" title={label}><Icon name={ic} /><span className="sr-only">{label}</span></span>
              </li>
            );
          })}
        </ul>
        <p className={`ms-bx-foot${warned ? ' is-warn' : ''}${n > L + R ? ' is-in' : ''}`}>
          <span>{out.foot[0]}</span><span>{out.foot[1]}</span>
        </p>
      </div>
    </div>
  );
}

export default function MsBots({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const wide = useWide('(min-width: 1025px)');
  const [at, pick, held] = useCycle(s.tabs.length, 9000, onScreen && wide);
  const auto = onScreen && wide && !held;

  return (
    <section id={s.id || undefined} className={`sec ms-bots-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className={`ms-bots${auto ? ' is-auto' : ''}`} ref={ref}>
          <div className="ms-bots-tabs" role="tablist" aria-label={s.eyebrow}>
            {s.tabs.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                id={`ms-bot-t${i}`}
                aria-controls={`ms-bot-p${i}`}
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                className={`ms-bots-tab${i === at ? ' is-on' : ''}`}
                onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
                onKeyDown={(e) => onTabKeys(e, s.tabs.length, at, pick)}
              >
                <span className="ms-bots-tab-ic" aria-hidden="true"><Glyph emoji={GLYPH[i] || '📄'} /></span>
                <span className="ms-bots-tab-t"><b>{t.label}</b><small>{t.kicker}</small></span>
                {i === at && <span className="ms-bots-tab-bar" aria-hidden="true" key={at} />}
              </button>
            ))}
          </div>

          <div className="ms-bots-panels">
            {s.tabs.map((t, i) => (
              <div
                key={t.label}
                role="tabpanel"
                id={`ms-bot-p${i}`}
                aria-labelledby={`ms-bot-t${i}`}
                aria-hidden={i === at ? undefined : 'true'}
                className={`ms-bots-panel${i === at ? ' is-on' : ''}`}
              >
                <div className="ms-bots-work">
                  <Example t={t} live={i === at && onScreen} />
                  <ul className="ms-bots-res">
                    {t.results.map(([v, k]) => <li key={k}><b>{v}</b><span>{k}</span></li>)}
                  </ul>
                </div>
                <div className="ms-bots-copy">
                  <p className="ms-bots-kicker">{t.kicker}</p>
                  <h3>{t.title}</h3>
                  <p className="ms-bots-text">{t.text}</p>
                  <ul className="ms-bots-points">
                    {t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
