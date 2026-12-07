import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Checks, Head, Html } from './parts';

// For metals and steel: the Star team's shorthand PO line, in three panels
// side by side. Read: the line types itself out and breaks into its parts.
// Calculate: theoretical weight and price worked out like an adding-machine
// tape, checked against the quote. Ready: stock by location, the heat with
// its MTR, the burn job and the ship date, then the order line. Each panel
// carries two of the Star team's "what the bot handles" points. Below, the
// six use cases beside the customer's words on traceability.

// Steps: typing (1-2), parts (3), weight lines (4-6), price (7), ready (8-11), done (12).
export default function SoMetals({ m }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const [n] = useLoop(ref, 12, { gap: 650, gaps: [900, 900], hold: 4800 });
  const { anim, panels } = m;
  const typed = reduce || n >= 2 ? anim.raw : anim.raw.slice(0, Math.round((anim.raw.length * n) / 2));
  const checksOf = (i) => panels[i].checks.map((k) => m.checks[k]);

  return (
    <section className="sec so-met" id="metals-steel">
      <div className="wrap">
        <Head kicker={m.eyebrow} heading={m.heading} lede={m.lede} />

        <div ref={ref} className="so-mt" role="group" aria-label={anim.label}>
          <div className="so-mt-panel">
            <p className="so-mt-k">{panels[0].k}</p>
            <h3>{panels[0].title}</h3>
            <p className="so-mt-raw" aria-hidden="true">{typed}<i className={n >= 2 ? 'is-done' : undefined} /></p>
            <ul className="so-mt-parts" aria-hidden="true">
              {m.parts.map(([k, v]) => <li key={k} className={n >= 3 ? 'is-in' : undefined}><small>{k}</small><b>{v}</b></li>)}
            </ul>
            <p className={`so-mt-ok${n >= 3 ? ' is-in' : ''}`} aria-hidden="true"><Icon name="check" />{m.partsNote}</p>
            <Checks items={checksOf(0)} />
          </div>

          <div className="so-mt-panel">
            <p className="so-mt-k">{panels[1].k}</p>
            <h3>{panels[1].title}</h3>
            <ol className="so-mt-tape" aria-hidden="true">
              {m.math.map(([label, calc, result], i) => (
                <li key={label} className={n >= 4 + i ? 'is-in' : undefined}><small>{label}</small><span>{calc}</span><b>{result}</b></li>
              ))}
            </ol>
            <p className={`so-mt-ok${n >= 7 ? ' is-in' : ''}`} aria-hidden="true"><Icon name="check" />{m.mathNote}</p>
            <Checks items={checksOf(1)} />
          </div>

          <div className="so-mt-panel">
            <p className="so-mt-k">{panels[2].k}</p>
            <h3>{panels[2].title}</h3>
            <ul className="so-mt-ready" aria-hidden="true">
              {m.ready.map(([k, v], i) => (
                <li key={k} className={n >= 8 + i ? 'is-in' : undefined}><Icon name="check" /><small>{k}</small><b>{v}</b></li>
              ))}
            </ul>
            <p className={`so-mt-done${n >= 12 ? ' is-in' : ''}`} aria-hidden="true">{m.readyDone}</p>
            <Checks items={checksOf(2)} />
          </div>
        </div>

        <div className="so-mt-more">
          <div>
            <h3>{m.useCasesTitle}</h3>
            <ol className="so-mt-cases">
              {m.useCases.map((c) => <li key={c.title}><b>{c.title}</b><Html html={c.text} /></li>)}
            </ol>
          </div>
          <blockquote className="so-mt-quote">
            <img className="so-mt-photo" src="/mtr/img/mtr-seg-sc.webp" alt="Steel bar and tube stock on racks in a service center warehouse" width="1088" height="608" loading="lazy" />
            <p>{m.quote.text}</p>
            <footer>
              <span className="so-mt-logo"><img src="/home/img/color/american-piping-products.png" alt="American Piping Products" width="140" height="40" loading="lazy" /></span>
              <cite>{m.quote.cite}</cite>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
