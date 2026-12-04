import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, LiveLog } from './parts';

// Matching scenarios: five messy payments as a segmented switch. The
// chosen scenario plays on a light workspace panel (the Star team's live
// example for it) beside its explanation.
export default function CaMatching({ matching, anims }) {
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const tab = matching.tabs[at];

  const key = (e) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: matching.tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = (to + matching.tabs.length) % matching.tabs.length;
    setAt(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="sec ca-match" id="matching">
      <div className="wrap">
        <Head kicker={matching.kicker} heading={matching.heading} lede={matching.lede} />
        <div className="ca-seg" role="tablist" aria-label={matching.label}>
          {matching.tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-controls={t.id}
              aria-selected={i === at}
              tabIndex={i === at ? 0 : -1}
              onClick={() => setAt(i)}
              onKeyDown={key}
            >
              <em>{String(i + 1).padStart(2, '0')}</em>{t.label}
            </button>
          ))}
        </div>
        <div className="ca-match-panel" role="tabpanel" id={tab.id} aria-labelledby={`tab-${tab.id}`} key={tab.id}>
          <LiveLog cfg={anims[tab.anim]} className="ca-match-log" />
          <div className="ca-match-copy">
            <h3>{tab.title}</h3>
            <p>{tab.text}</p>
            <ul className="ca-checks">
              {tab.checks.map((c) => <li key={c}><Icon name="check" /><span>{c}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
