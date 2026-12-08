import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import DocSheet from '../industry/DocSheet';
import { Head, onTabKeys, useCycle } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// The five bots as a team roster: each tab carries the bot's name and what
// it handles. The chosen bot's words sit above its work, laid out left to
// right on one strip: the document it reads (drawn as that document), the
// bot on the wire, and its review filling in row by row until the footer
// turns green. Every bot's panel is on the page (the others hidden in
// place, so the section keeps one height); the build writes each review
// finished. All words are the Star team's, unchanged.

const MARK = {
  ok: ['check', 'passed'],
  warn: ['alert', 'flagged'],
  hist: ['clock', 'from past records'],
};
const STEP = 380;

function useRun(total, active, key) {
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
    }, STEP);
    return () => clearInterval(t);
  }, [total, active, key, reduce]);
  return n;
}

function Strip({ flow, active, play }) {
  const lines = flow.doc.lines.length;
  const total = lines + flow.out.rows.length + 1;
  const n = useRun(total, active, play);
  const shown = Math.max(0, n - lines);
  const done = n >= total;
  return (
    <div className={`mf-strip${done ? ' is-done' : ''}`}>
      <DocSheet doc={flow.doc} at={n < lines ? n : lines} />
      <div className="mf-strip-bot" aria-hidden="true">
        <span className="mf-wire"><i /></span>
        <b>{flow.bot}</b>
        <span className="mf-wire"><i /></span>
      </div>
      <div className="mf-review">
        <p className="mf-review-h"><b>{flow.out.title}</b><span>{flow.out.tag}</span></p>
        <ul>
          {flow.out.rows.map((r, i) => (
            <li key={r.k + i} className={i < shown ? 'is-in' : undefined}>
              <span className="mf-review-k">{r.k}</span>
              <span className="mf-review-v">{r.v}</span>
              {r.mark ? (
                <i className={`m-${r.mark}`}><Icon name={MARK[r.mark][0]} /><span className="sr-only">{MARK[r.mark][1]}</span></i>
              ) : <i aria-hidden="true" />}
            </li>
          ))}
        </ul>
        <p className="mf-review-foot"><Icon name="check" />{flow.out.foot.map((f) => <span key={f}>{f}</span>)}</p>
      </div>
    </div>
  );
}

export default function MfBots({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.2 });
  const [at, pick] = useCycle(s.tabs.length, 0, false);

  return (
    <section className={`sec mf-bots${band ? ' is-band' : ''}`} id="bots" ref={ref}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="mf-roster" role="tablist" aria-label={s.eyebrow}>
          {s.tabs.map((x, i) => (
            <button
              key={x.label}
              type="button"
              role="tab"
              id={`mf-bot-${i}`}
              aria-selected={i === at}
              aria-controls={`mf-bot-panel-${i}`}
              tabIndex={i === at ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onTabKeys(e, s.tabs.length, at, pick)}
            >
              <b>{x.kicker}</b>
              <span>{x.label}</span>
            </button>
          ))}
        </div>
        <div className="mf-bot-stack">
          {s.tabs.map((t, i) => (
            <div
              key={t.label}
              className={`mf-bot-panel${i === at ? ' is-on' : ''}`}
              id={`mf-bot-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`mf-bot-${i}`}
              aria-hidden={i !== at}
              inert={i !== at}
            >
              <div className="mf-bot-intro">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <dl className="mf-bot-res">
                  {t.results.map(([b, txt]) => <div key={b}><dt>{b}</dt><dd>{txt}</dd></div>)}
                </dl>
              </div>
              <ul className="mf-bot-list">
                {t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}
              </ul>
              <Strip flow={t.flow} active={i === at && onScreen} play={at} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
