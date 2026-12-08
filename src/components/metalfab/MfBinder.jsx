import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Inside a 100-page RFQ", drawn as the package itself: an open binder, its
// eight parts on two facing pages (four a page), rings down the middle. The
// bot reads them in order: a scan line passes over each part, its check
// fills, and the terms it pulled out are marked like a highlighter. Every
// part is on the page at once and the build writes the finished read into
// the HTML. All words are the Star team's, unchanged.

const num = (i) => String(i + 1).padStart(2, '0');

function Part({ x, i, n }) {
  const state = i < n ? 'is-read' : i === n ? 'is-now' : undefined;
  return (
    <li className={`mf-part${state ? ` ${state}` : ''}`}>
      <div className="mf-part-h">
        <span className="mf-part-n">{num(i)}</span>
        <span className="mf-part-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
        <h3>{x.title}</h3>
        <i className="mf-part-ok" aria-hidden="true">{i < n && <Icon name="check" />}</i>
      </div>
      <p>{x.text}</p>
      <ul className="mf-part-tags">
        {x.tags.map((t, k) => <li key={t} style={{ '--k': k }}><Icon name="check" />{t}</li>)}
      </ul>
    </li>
  );
}

export default function MfBinder({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  const [n] = useFinalLoop(ref, count, { gap: 950, hold: 4600, threshold: 0.25 });
  const half = Math.ceil(count / 2);
  const pages = [s.items.slice(0, half), s.items.slice(half)];

  return (
    <section className={`sec mf-bind${band ? ' is-band' : ''}`} id={s.id || undefined} ref={ref}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="mf-binder">
          {pages.map((items, p) => (
            <ol key={p} className="mf-page" start={p * half + 1}>
              {items.map((x, k) => <Part key={x.title} x={x} i={p * half + k} n={n} />)}
            </ol>
          ))}
          <span className="mf-rings" aria-hidden="true"><i /><i /><i /></span>
        </div>
      </div>
    </section>
  );
}
