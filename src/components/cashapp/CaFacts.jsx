import React, { useState } from 'react';
import { Html, MoreButton } from './parts';

// "At a glance", set as a remittance advice: a paper slip with a torn
// edge, each fact a line on it. The first lines show; the rest of the slip
// unfolds on request.
const FIRST = 4;

export default function CaFacts({ facts }) {
  const [open, setOpen] = useState(false);
  const row = ([k, v]) => (
    <div key={k}>
      <dt>{k}</dt>
      <Html as="dd" html={v} />
    </div>
  );
  return (
    <section className="sec ca-facts" id="key-facts">
      <div className="wrap">
        <div className="ca-slip">
          <div className="ca-slip-top">
            <h2>{facts.heading}</h2>
          </div>
          <dl>
            {facts.items.slice(0, FIRST).map(row)}
          </dl>
          <dl id="ca-facts-more" hidden={!open}>
            {facts.items.slice(FIRST).map(row)}
          </dl>
          {facts.items.length > FIRST && (
            <MoreButton
              open={open}
              onToggle={() => setOpen((v) => !v)}
              controls="ca-facts-more"
              more={`Show all ${facts.items.length}`}
              less="Show fewer"
              className="ca-slip-more"
            />
          )}
        </div>
      </div>
    </section>
  );
}
