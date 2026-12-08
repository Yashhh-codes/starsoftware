import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "From the shop floor to the truck": the six steps as bays on a shop floor
// plan (a dark blueprint with a faint grid). A dashed route runs through
// them the way the work moves: along the top row, down, and back along the
// bottom to shipping. The bays light up in turn as the job moves through;
// the ones passed get a check and their stretch of route turns solid. Every
// bay's words are always on the page, and the build writes the finished
// route. All words are the Star team's, unchanged.

const num = (i) => String(i + 1).padStart(2, '0');

export default function MfFloor({ s, band = false }) {
  const ref = useRef(null);
  const count = s.items.length;
  const [n] = useFinalLoop(ref, count, { gap: 1500, hold: 4200, threshold: 0.25 });

  return (
    <section className={`sec mf-floor${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <ol className="mf-plan" ref={ref}>
          {s.items.map((x, i) => {
            const state = i === n - 1 ? 'is-now' : i < n - 1 ? 'is-done' : '';
            return (
              <li key={x.title} className={`mf-bay b-${i + 1}${state ? ` ${state}` : ''}`}>
                <div className="mf-bay-h">
                  <span className="mf-bay-n" aria-hidden="true">{i < n - 1 ? <Icon name="check" /> : num(i)}</span>
                  <span className="mf-bay-ic" aria-hidden="true"><Glyph emoji={x.icon} /></span>
                  <h3>{x.title}</h3>
                </div>
                <p>{x.text}</p>
                <ul className="mf-bay-tags">
                  {x.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {i < count - 1 && <span className={`mf-route${i < n - 1 ? ' is-run' : ''}`} aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
