import React from 'react';
import { Head } from './parts';

// How it works: three steps on one line, each with a small drawing of the
// moment (the package sent in, the bots reading it, the person signing
// off), joined by a line a dot travels along.

const ART = [
  // a document going in
  <svg key="a" viewBox="0 0 64 48" aria-hidden="true"><path d="M14 8h22l8 8v26H14z M36 8v8h8 M19 22h18 M19 28h18 M19 34h11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M48 30h12 M55 25l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  // pages being read and checked
  <svg key="b" viewBox="0 0 64 48" aria-hidden="true"><path d="M8 10h20v28H8z M18 6h20v28 M28 2h20v28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity=".55" /><path d="M6 24h46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="52" cy="36" r="8" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M48.5 36.2l2.4 2.4 4.4-4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  // a person approving
  <svg key="c" viewBox="0 0 64 48" aria-hidden="true"><circle cx="20" cy="15" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M7 42c1.5-8 6.5-12 13-12s11.5 4 13 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><path d="M38 14h20v26H38z M42 21h12 M42 27h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M43 34l3 3 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>,
];

export default function IxSteps({ s, band = false }) {
  return (
    <section className={`sec ix-steps${band ? " is-band" : ""}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-steps-wrap">
        <span className="ix-steps-line" aria-hidden="true"><i /></span>
        <ol className="ix-steps-row">
          {s.steps.map((x, i) => (
            <li key={x.title}>
              <span className="ix-steps-art">{ART[i % ART.length]}</span>
              <span className="ix-steps-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
