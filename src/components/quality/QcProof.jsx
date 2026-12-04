import React from 'react';
import { Head } from './parts';

// What customers say: the two quotes side by side, and the ratings line.
export default function QcProof({ proof }) {
  return (
    <section className="sec qc-proof" id="proof">
      <div className="wrap">
        <Head kicker={proof.kicker} heading={proof.heading} />
        <div className="qc-proof-grid">
          {proof.quotes.map(([q, who]) => {
            const name = who.split(', ')[0];
            return (
              <figure key={who} className="qc-quote">
                <span className="qc-quote-mark" aria-hidden="true">&ldquo;</span>
                <blockquote>{q}</blockquote>
                <figcaption><span className="qc-quote-av" aria-hidden="true">{name.split(' ').map((w) => w[0]).join('')}</span><cite>{who}</cite></figcaption>
              </figure>
            );
          })}
        </div>
        <p className="qc-proof-note">{proof.note}</p>
      </div>
    </section>
  );
}
