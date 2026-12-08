import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head, useCycle } from '../industry/parts';
import { useInView } from '../../hooks/useHomeMotion';
import keepInPlace from '../../utils/keepInPlace';

// "Where the day goes": the six problems in the order a job meets them (the
// RFQ arrives, it's quoted, awarded, changed, certified, shipped and
// invoiced), drawn as stations on one track. A marker moves along the track
// and the station it reaches opens its card under the track, a pointer
// joining the two: how it goes today and what it costs, then what changes
// with Star. Picking a station stops the tour there. Every card is in the
// page (the ones not shown are hidden in place, so nothing jumps); on a
// phone the track becomes a list that opens each card under its station.
// All words are the Star team's, unchanged.

// The tour only runs where the track is a track: on a phone the cards open
// in the list, and opening them on a timer would move the page under the
// reader.
function useWide(query) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const set = () => setWide(m.matches);
    set();
    m.addEventListener('change', set);
    return () => m.removeEventListener('change', set);
  }, [query]);
  return wide;
}

export default function MfPains({ s, band = false }) {
  const ref = useRef(null);
  const onScreen = useInView(ref, { threshold: 0.3 });
  const wide = useWide('(min-width: 901px)');
  const [at, pick] = useCycle(s.items.length, 5600, onScreen && wide);

  return (
    <section className={`sec mf-pains${band ? ' is-band' : ''}`} ref={ref}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ol className="mf-track" style={{ '--at': at, '--n': s.items.length }}>
          {s.items.map((p, i) => {
            const on = i === at;
            const state = on ? 'is-on' : i < at ? 'is-past' : undefined;
            return (
              <li key={p.title} className={state}>
                <button
                  type="button"
                  className="mf-stop-btn"
                  aria-expanded={on}
                  aria-controls={`mf-pain-${i}`}
                  onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
                >
                  <span className="mf-node" aria-hidden="true"><Glyph emoji={p.icon} /></span>
                  <span className="mf-stop-t">{p.title}</span>
                </button>
                <div className="mf-ba" id={`mf-pain-${i}`} aria-hidden={!on}>
                  <div className="mf-ba-today">
                    <p className="mf-ba-l">Today</p>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                    <span className="mf-ba-cost"><Icon name="alert" />{p.cost}</span>
                  </div>
                  <span className="mf-ba-turn" aria-hidden="true"><Icon name="right" /></span>
                  <div className="mf-ba-star">
                    <p className="mf-ba-l">{p.fixLabel}</p>
                    <p className="mf-ba-fix">{p.fix}</p>
                    {p.tags.length > 0 && (
                      <ul>{p.tags.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
