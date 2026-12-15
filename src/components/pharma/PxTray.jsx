import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Your QC and supplier quality teams spend the day reading what a bot
// could check." drawn as the reviewer's desk: an in-tray of the six
// problems on the left, an out-tray on the right. The bot takes the top
// paper: its face shows the problem and what it costs; then it turns over
// to show what changes with Star, and is filed in the out-tray with a tick
// before the next one comes up. Any paper in either tray can be picked to
// open it (that stops the run). All six papers are in the HTML, stacked in
// one cell, so the height stays put; the build writes the first paper
// turned to its fix.

const FACE_MS = 2600; // the problem side
const BACK_MS = 3400; // the fix side, before it is filed

// Each tray keeps a slot for every paper (the ones not in it are hidden),
// so its height never changes: the in-tray empties from the top, the
// out-tray fills from the top.
function Stub({ x, i, done, here, onPick }) {
  return (
    <li className={here ? 'is-here' : undefined} aria-hidden={!here}>
      <button
        type="button"
        className={`px-tray-stub${done ? ' is-done' : ''}`}
        aria-label={x.title}
        tabIndex={here ? 0 : -1}
        onClick={() => onPick(i)}
      >
        <span className="px-tray-stub-n" aria-hidden="true">{done ? <Icon name="check" /> : i + 1}</span>
        <span className="px-tray-stub-t">{x.title}</span>
      </button>
    </li>
  );
}

export default function PxTray({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.3 });
  const count = s.items.length;
  const [at, setAt] = useState(0);
  const [turned, setTurned] = useState(SERVER);
  const [held, setHeld] = useState(false);

  // face, then turned, then the next paper; after the last, round again
  useEffect(() => {
    if (SERVER || reduce || held || !onScreen) return undefined;
    const t = setTimeout(() => {
      if (!turned) setTurned(true);
      else { setTurned(false); setAt((v) => (v + 1) % count); }
    }, turned ? BACK_MS : FACE_MS);
    return () => clearTimeout(t);
  }, [at, turned, held, onScreen, reduce, count]);

  useEffect(() => { if (reduce) setTurned(true); }, [reduce]);

  const pick = (i) => {
    setHeld(true);
    if (i === at) setTurned((v) => !v);
    else { setAt(i); setTurned(true); }
  };


  return (
    <section className={`sec px-tray${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-tray-desk" ref={ref}>
          <ol className="px-tray-in" aria-label={s.eyebrow}>
            {s.items.map((x, i) => <Stub key={x.title} x={x} i={i} here={i > at} onPick={pick} />)}
          </ol>
          <div className="px-tray-chips" role="group" aria-label={s.eyebrow}>
            {s.items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                className={`${i < at ? 'is-done' : ''}${i === at ? ' is-open' : ''}`}
                aria-label={x.title}
                aria-pressed={i === at}
                onClick={() => pick(i)}
              >
                {i < at ? <Icon name="check" /> : i + 1}
              </button>
            ))}
          </div>

          <div className="px-tray-papers">
            {s.items.map((x, i) => (
              <article
                key={x.title}
                className={`px-paper${i === at ? ' is-open' : ''}${i === at && turned ? ' is-turned' : ''}`}
                aria-hidden={i !== at}
              >
                <div className="px-paper-face">
                  <div className="px-paper-top">
                    <span className="px-paper-n" aria-hidden="true">{String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}</span>
                    <span className="px-paper-cost"><Icon name="alert" />{x.cost}</span>
                  </div>
                  <span className="px-paper-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                  <button type="button" className="px-paper-turn" aria-label={`${x.fixLabel}: ${x.title}`} tabIndex={i === at && !turned ? 0 : -1} onClick={() => pick(i)}>
                    {x.fixLabel}<Icon name="arr" />
                  </button>
                </div>
                <div className="px-paper-back">
                  <p className="px-paper-fixl"><span aria-hidden="true"><Icon name="check" /></span>{x.fixLabel}</p>
                  <p className="px-paper-was" aria-hidden="true">{x.title}</p>
                  <p className="px-paper-fix">{x.fix}</p>
                </div>
              </article>
            ))}
          </div>

          <ol className="px-tray-out">
            {s.items.map((x, i) => <Stub key={x.title} x={x} i={i} done here={i < at} onPick={pick} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}
