import React from 'react';
import Icon from '../home/Icon';
import Glyph from './Glyph';
import { Head, onTabKeys, useCycle } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// Where the day goes: the six problems as a list to pick from, and the
// chosen one as a before-and-after card: how it goes today and what it
// costs, then (past the turn) what changes with Star. On a phone the card
// opens right under the chosen problem (CSS order, from --i and --at).
export default function IxPains({ s, band = false }) {
  const [at, pick] = useCycle(s.items.length, 0, false);
  const p = s.items[at];

  return (
    <section className={`sec ix-pains${band ? " is-band" : ""}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ix-pains-grid">
          <div className="ix-pains-list" role="tablist" aria-label={s.eyebrow} aria-orientation="vertical">
            {s.items.map((x, i) => (
              <button
                key={x.title}
                type="button"
                role="tab"
                aria-selected={i === at}
                tabIndex={i === at ? 0 : -1}
                style={{ '--i': i }}
                onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
                onKeyDown={(e) => onTabKeys(e, s.items.length, at, pick)}
              >
                <span className="ix-pains-ic"><Glyph emoji={x.icon} /></span>
                <span className="ix-pains-t">{x.title}</span>
              </button>
            ))}
          </div>

          <div className="ix-ba" role="tabpanel" key={at} style={{ '--at': at }}>
            <div className="ix-ba-before">
              <p className="ix-ba-label">Today</p>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="ix-ba-cost"><Icon name="alert" />{p.cost}</span>
            </div>
            <div className="ix-ba-turn" aria-hidden="true"><Icon name="right" /></div>
            <div className="ix-ba-after">
              <p className="ix-ba-label is-star">{p.fixLabel}</p>
              <p className="ix-ba-fix">{p.fix}</p>
              {p.tags.length > 0 && <ul>{p.tags.map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
