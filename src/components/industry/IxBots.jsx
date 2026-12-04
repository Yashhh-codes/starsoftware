import React from 'react';
import Icon from '../home/Icon';
import DocFlow from './DocFlow';
import { Head, onTabKeys, useCycle } from './parts';

// The bots for this industry, one tab each. The chosen bot's words sit
// beside it at work: the document it reads, drawn as that document, and
// its review filling in. Its two results close the tab.
export default function IxBots({ s, band = false }) {
  const [at, pick] = useCycle(s.tabs.length, 0, false);
  const t = s.tabs[at];

  return (
    <section className={`sec ix-bots${band ? " is-band" : ""}`} id="bots">
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-bots-tabs" role="tablist" aria-label={s.eyebrow}>
          {s.tabs.map((x, i) => (
            <button
              key={x.label}
              type="button"
              role="tab"
              id={`ix-bot-${i}`}
              aria-selected={i === at}
              aria-controls="ix-bot-panel"
              tabIndex={i === at ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onTabKeys(e, s.tabs.length, at, pick)}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className="ix-bots-panel" id="ix-bot-panel" role="tabpanel" aria-labelledby={`ix-bot-${at}`} key={at}>
          <div className="ix-bots-copy">
            <p className="ix-kicker">{t.kicker}</p>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            <ul className="ix-bots-list">{t.bullets.map((b) => <li key={b}><Icon name="check" />{b}</li>)}</ul>
            <dl className="ix-bots-res">
              {t.results.map(([b, txt]) => <div key={b}><dt>{b}</dt><dd>{txt}</dd></div>)}
            </dl>
          </div>
          <div className="ix-bots-vis">
            <DocFlow flow={t.flow} play={at} />
          </div>
        </div>
      </div>
    </section>
  );
}
