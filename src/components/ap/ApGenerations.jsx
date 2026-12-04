import React from 'react';
import { Head, rich } from './parts';

// Three generations of AP software as a rising staircase: reading, then
// routing, then deciding. Each step has a small drawing of what it does.
const ART = [
  // OCR: a page turned into fields
  <svg key="ocr" viewBox="0 0 120 80" aria-hidden="true"><rect x="10" y="8" width="44" height="64" rx="5" className="pg" /><path d="M18 22h28M18 32h22M18 42h26M18 52h16" className="ln" /><path d="M62 40h10" className="ar" /><rect x="78" y="18" width="34" height="10" rx="3" className="fd" /><rect x="78" y="35" width="34" height="10" rx="3" className="fd" /><rect x="78" y="52" width="34" height="10" rx="3" className="fd" /></svg>,
  // AP automation: one path split into fixed routes
  <svg key="wf" viewBox="0 0 120 80" aria-hidden="true"><circle cx="16" cy="40" r="8" className="nd" /><path d="M24 40h22M46 40c12 0 12-22 26-22M46 40c12 0 12 22 26 22M46 40h26" className="ln" /><rect x="74" y="11" width="34" height="14" rx="4" className="fd" /><rect x="74" y="33" width="34" height="14" rx="4" className="fd" /><rect x="74" y="55" width="34" height="14" rx="4" className="fd q" /></svg>,
  // AP agent: the invoice in its context, decided
  <svg key="ag" viewBox="0 0 120 80" aria-hidden="true"><path d="M60 40L22 16M60 40L22 64M60 40L98 16M60 40L98 64M60 40L60 8" className="ln" /><circle cx="22" cy="16" r="6" className="nd" /><circle cx="22" cy="64" r="6" className="nd" /><circle cx="98" cy="16" r="6" className="nd" /><circle cx="98" cy="64" r="6" className="nd" /><circle cx="60" cy="8" r="6" className="nd" /><circle cx="60" cy="40" r="14" className="hub" /><path d="M53 40l5 5 9-10" className="ok" /></svg>,
];

export default function ApGenerations({ generations }) {
  return (
    <section className="sec ax-gen" id="compare">
      <div className="wrap">
        <Head kicker={generations.kicker} heading={generations.heading} />
        <ol className="ax-stairs">
          {generations.items.map(([name, text], i) => (
            <li key={name} className={i === generations.items.length - 1 ? 'is-hot' : undefined}>
              <span className="ax-stairs-n">0{i + 1}</span>
              {ART[i]}
              <b>{name}</b>
              <p>{rich(text)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
