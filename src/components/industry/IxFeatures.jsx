import React from 'react';
import Icon from '../home/Icon';
import Glyph from './Glyph';
import { Head, onTabKeys, useCycle } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// The Star team's feature cards (eight for "inside the package", six for
// the money and the operations), shown one at a time. Each of a page's
// feature sections is drawn its own way:
//   binder  the package's parts as divider tabs down a binder; the chosen
//           part's page opens beside it, its terms marked as pulled out
//   ledger  a numbered list beside a ledger card whose lines (the card's
//           terms) tick off in turn
//   tiles   a row of tiles; the chosen one opens a strip below them
// On a phone the ledger and the tiles open the chosen item's card right
// under it (CSS order, from --i and --at), and the tapped item stays put.

function Tabs({ items, at, pick, label, className, render }) {
  return (
    <div className={className} role="tablist" aria-label={label}>
      {items.map((x, i) => (
        <button
          key={x.title}
          type="button"
          role="tab"
          aria-selected={i === at}
          tabIndex={i === at ? 0 : -1}
          style={{ '--i': i }}
          onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }}
          onKeyDown={(e) => onTabKeys(e, items.length, at, pick)}
        >
          {render(x, i)}
        </button>
      ))}
    </div>
  );
}

const num = (i) => String(i + 1).padStart(2, '0');

export default function IxFeatures({ s, variant = 'binder', band = false }) {
  const [at, pick] = useCycle(s.items.length, 0, false);
  const f = s.items[at];

  return (
    <section className={`sec ix-feat v-${variant}${band ? ' is-band' : ''}`} id={s.id || undefined}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />

        {variant === 'binder' && (
          <div className="ix-binder">
            <Tabs
              items={s.items}
              at={at}
              pick={pick}
              label={s.eyebrow}
              className="ix-binder-tabs"
              render={(x, i) => <><span className="ix-binder-n">{num(i)}</span><Glyph emoji={x.icon} />{x.title}</>}
            />
            <div className="ix-binder-page" role="tabpanel" key={at}>
              <span className="ix-binder-rings" aria-hidden="true"><i /><i /><i /></span>
              <div className="ix-binder-h">
                <span className="ix-binder-ic"><Glyph emoji={f.icon} /></span>
                <h3>{f.title}</h3>
              </div>
              <p>{f.text}</p>
              <ul className="ix-pulled">
                {f.tags.map((t, i) => <li key={t} style={{ '--i': i }}><Icon name="check" />{t}</li>)}
              </ul>
              <span className="ix-binder-of" aria-hidden="true">{num(at)} / {num(s.items.length - 1)}</span>
            </div>
          </div>
        )}

        {variant === 'ledger' && (
          <div className="ix-ledger">
            <Tabs
              items={s.items}
              at={at}
              pick={pick}
              label={s.eyebrow}
              className="ix-ledger-list"
              render={(x, i) => <><span className="ix-ledger-n">{num(i)}</span><span className="ix-ledger-t">{x.title}</span><Icon name="arr" /></>}
            />
            <div className="ix-ledger-card" role="tabpanel" key={at} style={{ '--at': at }}>
              <div className="ix-ledger-h">
                <span className="ix-ledger-ic"><Glyph emoji={f.icon} /></span>
                <h3>{f.title}</h3>
              </div>
              <p>{f.text}</p>
              <ul className="ix-ledger-lines">
                {f.tags.map((t, i) => (
                  <li key={t} style={{ '--i': i }}>
                    <span>{t}</span><i aria-hidden="true" /><b><Icon name="check" /></b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {variant === 'tiles' && (
          <div className="ix-tiles">
            <Tabs
              items={s.items}
              at={at}
              pick={pick}
              label={s.eyebrow}
              className="ix-tiles-row"
              render={(x) => <><span className="ix-tiles-ic"><Glyph emoji={x.icon} /></span><span>{x.title}</span></>}
            />
            <div className="ix-tiles-panel" role="tabpanel" key={at} style={{ '--at': Math.min(at | 1, s.items.length - 1) }}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <ul>{f.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
