import React, { useEffect, useRef } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// "Supplier packets, checked and kept current." drawn as the cycle the lede
// describes: collect, check, keep current, again. The packet is a ring with
// its six documents as numbered stops around it; their words sit in two
// columns either side (1-3 down the right, 4-6 up the left, in ring order).
// A sweep runs round the ring; as it reaches a stop, that document is
// ticked and its card lights; the count in the middle climbs to six, holds,
// and the cycle starts again. No dates or figures: only the idea.
//
// The sweep runs off one number, --p (0 to 1), set on the card each frame
// (no re-render): the arc is drawn from it in CSS, the stops and cards are
// switched here. The build and reduced motion write the finished ring.

const RUN_MS = 7600;
const HOLD_MS = 2600;
const R = 118; // ring radius in the 300 x 300 drawing
const C = 2 * Math.PI * R;

// Stop i sits at (i + 0.5) / count of the way round, from 12 o'clock.
const at = (i, count) => (i + 0.5) / count;
const spot = (f) => [150 + R * Math.sin(f * 2 * Math.PI), 150 - R * Math.cos(f * 2 * Math.PI)];

function Item({ x, i }) {
  return (
    <li className="px-cyc-item" data-i={i}>
      <span className="px-cyc-num" aria-hidden="true"><b>{i + 1}</b><Icon name="check" /></span>
      <div className="px-cyc-body">
        <h3><span className="px-cyc-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>{x.title}</h3>
        <p>{x.text}</p>
        <ul className="px-cyc-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </li>
  );
}

export default function PxCycle({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(ref, { threshold: 0.25 });
  const count = s.items.length;
  const half = Math.ceil(count / 2);
  const right = s.items.slice(0, half).map((x, i) => ({ x, i }));
  // in the HTML 1 to 6 in order; on wide screens the left column is shown
  // bottom to top (CSS), so each card sits beside its stop on the ring
  const left = s.items.slice(half).map((x, k) => ({ x, i: half + k }));

  useEffect(() => {
    const card = ref.current;
    if (!card) return undefined;
    const stops = [...card.querySelectorAll('.px-cyc-stop')];
    const items = [...card.querySelectorAll('.px-cyc-item')];
    const total = card.querySelector('.px-cyc-count b');
    const paint = (p) => {
      card.style.setProperty('--p', p.toFixed(4));
      let lit = 0;
      stops.forEach((stop, i) => {
        const on = p >= at(i, count);
        stop.classList.toggle('is-on', on);
        if (on) lit += 1;
      });
      const now = p < 1 ? lit - 1 : -1;
      items.forEach((item) => {
        const i = Number(item.dataset.i);
        item.classList.toggle('is-on', i < lit);
        item.classList.toggle('is-now', i === now);
      });
      card.classList.toggle('is-full', lit === count);
      if (total) total.textContent = String(lit);
    };
    if (reduce || !onScreen) {
      if (reduce) paint(1);
      return undefined;
    }
    let frame;
    let t0 = null;
    const run = (ts) => {
      if (t0 === null) t0 = ts;
      const t = (ts - t0) % (RUN_MS + HOLD_MS);
      paint(Math.min(t / RUN_MS, 1));
      frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  }, [onScreen, reduce, count]);

  return (
    <section className={`sec px-cyc${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-cyc-card is-full" ref={ref} style={{ '--p': 1, '--c': C }}>
          <figure className="px-cyc-ring" aria-hidden="true">
            <svg viewBox="0 0 300 300">
              <circle className="px-cyc-track" cx="150" cy="150" r={R} />
              <circle className="px-cyc-arc" cx="150" cy="150" r={R} />
              {s.items.map((x, i) => {
                const [cx, cy] = spot(at(i, count));
                return (
                  <g key={x.title} className="px-cyc-stop is-on" transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
                    <circle r="17" />
                    <text y="5.5">{i + 1}</text>
                    <path d="M-6 0.5l4 4 8-8.5" />
                  </g>
                );
              })}
            </svg>
            <div className="px-cyc-mid">
              <span className="px-cyc-mid-ic"><Icon name="shield" /></span>
              <p className="px-cyc-count"><b>{count}</b>/{count}</p>
            </div>
          </figure>
          <ol className="px-cyc-col c-right">{right.map(({ x, i }) => <Item key={x.title} x={x} i={i} />)}</ol>
          <ol className="px-cyc-col c-left" start={half + 1}>{left.map(({ x, i }) => <Item key={x.title} x={x} i={i} />)}</ol>
        </div>
      </div>
    </section>
  );
}
