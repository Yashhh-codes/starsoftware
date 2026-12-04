import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Chip, Head, Win } from './parts';
import SoUseCases from './SoUseCases';

// For metals and steel. The Star team's shorthand PO line types itself out,
// then breaks into the sales order line's fields: grade, form and size,
// quantity, processing, weight, price against the quote, stock and the
// heat with its MTR. Below, what the bot handles and the six use cases,
// then the customer's words on traceability.

// Steps: typing (1-3), eight fields (4-11), line created (12).
export default function SoMetals({ m }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const [n] = useLoop(ref, 12, { gap: 520, gaps: [900, 900, 900], hold: 4600 });
  const { anim } = m;
  const typed = reduce || n >= 3 ? anim.raw : anim.raw.slice(0, Math.round((anim.raw.length * n) / 3));

  return (
    <section className="sec so-met" id="metals-steel">
      <div className="wrap">
        <div className="so-split is-rev">
          <Head kicker={m.eyebrow} heading={m.heading} lede={m.lede} />
          <Win ref={ref} bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
            <p className="so-raw"><code>{typed}</code><i className={n >= 3 ? 'is-done' : undefined} /></p>
            <dl className="so-parsed">
              {anim.fields.map(([k, v, hl], i) => (
                <div key={k} className={`${n >= 4 + i ? 'is-in' : ''}${hl ? ' is-hl' : ''}`}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className={`so-ack-sent is-light${n >= 12 ? ' is-in' : ''}`}>
              <span><b>{anim.sent[0]}</b> {anim.sent[1]}</span>
              <Chip kind="ok">{anim.sentPill}</Chip>
            </div>
          </Win>
        </div>
        <SoUseCases id="so-met-uc" checksLabel={m.checksLabel} checks={m.checks} title={m.useCasesTitle} cases={m.useCases} />
        <blockquote className="so-quote">
          <p>{m.quote.text}</p>
          <cite>{m.quote.cite}</cite>
        </blockquote>
      </div>
    </section>
  );
}
