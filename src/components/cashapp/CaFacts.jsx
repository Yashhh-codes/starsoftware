import React, { useState } from 'react';
import { Html, MoreButton } from './parts';

// "At a glance", set as a remittance advice slip: a white slip with a
// perforated top edge, the heading over a double rule, and every fact a
// slip line (mono label, value) in two columns whose rows line up. On
// phones the lines stack and the first four show until "Show all"; the
// rest stay in the page, hidden by CSS only on phones.
const FIRST = 4;

export default function CaFacts({ facts }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="sec ca-facts" id="key-facts">
      <div className="wrap">
        <div className="ca-rs">
          <div className="ca-rs-head">
            <h2>{facts.heading}</h2>
            <span className="ca-rs-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M12 2.8l2.6 6.1 6.6.6-5 4.4 1.5 6.5L12 17l-5.7 3.4 1.5-6.5-5-4.4 6.6-.6z" /></svg>
            </span>
          </div>
          <dl className={`ca-rs-lines${open ? ' is-open' : ''}`} id="ca-facts-list">
            {facts.items.map(([k, v]) => (
              <div key={k} className="ca-rs-line">
                <dt>{k}</dt>
                <Html as="dd" html={v} />
              </div>
            ))}
          </dl>
          {facts.items.length > FIRST && (
            <MoreButton
              open={open}
              onToggle={() => setOpen((v) => !v)}
              controls="ca-facts-list"
              more={`Show all ${facts.items.length}`}
              less="Show fewer"
              className="ca-rs-more"
            />
          )}
        </div>
      </div>
    </section>
  );
}
