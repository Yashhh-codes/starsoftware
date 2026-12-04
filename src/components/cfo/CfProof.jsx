import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs, useCycle } from './parts';

// "What finance leaders say": five drawn stars, then one quote at a time,
// large, with who said it; the three take turns until one is picked.
function Stars() {
  return (
    <span className="cf-stars" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20"><path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" /></svg>
      ))}
    </span>
  );
}

export default function CfProof({ proof }) {
  const ref = useRef(null);
  const [at, pick] = useCycle(ref, proof.items.length, 6500);
  const ids = (i) => ({ tab: `cf-q-t${i}`, panel: `cf-q-p${i}` });
  return (
    <section className="sec cf-proof" id="proof">
      <div className="wrap" ref={ref}>
        <div className="cf-proof-head">
          <Stars />
          <Head kicker={proof.kicker} heading={proof.heading} />
        </div>
        <div className="cf-quote-stage">
          {proof.items.map(([q, who], i) => (
            <figure key={who} className="cf-quote" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <span className="cf-quote-mark" aria-hidden="true">&ldquo;</span>
              <blockquote>{q}</blockquote>
              <figcaption><Icon name="user" />{who}</figcaption>
            </figure>
          ))}
        </div>
        <Tabs
          className="cf-quote-dots"
          label={proof.heading}
          items={proof.items}
          value={at}
          onChange={pick}
          ids={ids}
          render={([, who]) => <span className="sr-only">{who}</span>}
        />
      </div>
    </section>
  );
}
