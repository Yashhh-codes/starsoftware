import React, { useRef } from 'react';
import { Database, FileText, History, Sparkles, UserRound } from 'lucide-react';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { Checks, Head, Html } from './parts';

// Customer part number mapping, drawn as a matching board: Ridgeway Pumps'
// order lines on the left, your SKUs on the right, and between them a
// confidence meter for each line, all measured against one threshold line.
// The meters fill one by one; the valve body stops below the line, a rep
// picks between the two SKUs it could be, and the answer is saved as a
// rule. The board's footer names the three places a match comes from.

const SOURCE_ICON = { 'customer cross-ref': Database, 'item description': FileText, 'order history': History };
const sourceOf = (row) => row.meta.split(' · ')[1];

// Steps: rows 1-4 fill (1-4), the rep is asked (5), the rep answers and the
// rule is saved (6).
export default function SoMapping({ mapping }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, 6, { gap: 1100, hold: 4200 });
  const { anim, threshold } = mapping;
  const asked = n >= 5;
  const answered = n >= 6;
  const tag = Object.fromEntries(mapping.sources.map(([key, short]) => [key, short]));
  const customer = anim.bar.split(' · ')[1];

  return (
    <section className="sec so-map" id="sku-mapping">
      <div className="wrap">
        <div className="so-map-intro">
          <Head kicker={mapping.eyebrow} heading={mapping.heading} />
          <div className="so-map-cols">
            <Html className="so-lede" html={mapping.lede} />
            <p className="so-map-why">{mapping.why}</p>
          </div>
          <Checks items={mapping.checks} />
        </div>

        <figure ref={ref} className="so-mb" style={{ '--t': threshold }}>
          <div role="img" aria-label={`Animation: ${anim.label}`}>
            <div className="so-mb-head" aria-hidden="true">
              <span>Customer&rsquo;s PO line · {customer}</span>
              <span className="so-mb-scale">
                <i style={{ '--at': 50 }}>50%</i>
                <i className="is-t" style={{ '--at': threshold }}>Your threshold {threshold}%</i>
                <i className="is-end" style={{ '--at': 100 }}>100%</i>
              </span>
              <span>Your SKU</span>
            </div>
            <ol className="so-mb-rows" aria-hidden="true">
              {anim.rows.map((r, i) => {
                const low = r.conf < threshold;
                const on = n > i;
                const SourceIcon = SOURCE_ICON[sourceOf(r)];
                return (
                  <li key={r.src} className={`${on ? 'is-on' : ''}${low ? ' is-low' : ''}${low && answered ? ' is-fixed' : ''}`}>
                    <code className="so-mb-from">{r.src}</code>
                    <div className="so-mb-meter">
                      <i style={{ '--c': on ? r.conf : 0 }} />
                      <b>{r.conf}%</b>
                      <small>
                        {low ? (
                          <><UserRound size={12} />{answered ? 'Rep confirmed' : asked ? 'Asking a rep' : 'Below threshold'}</>
                        ) : (
                          <>{SourceIcon && <SourceIcon size={12} />}{tag[sourceOf(r)]}</>
                        )}
                      </small>
                    </div>
                    {low ? (
                      <div className="so-mb-pick">
                        {mapping.options.map(([sku, note], j) => (
                          <span key={sku} className={answered ? (j === 0 ? 'is-picked' : 'is-out') : undefined}>
                            <b>{sku}</b><small>{note}</small>
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="so-mb-to"><Icon name="check" />{r.dst}</p>
                    )}
                  </li>
                );
              })}
            </ol>
            <div className={`so-mb-rule${answered ? ' is-on' : ''}`} aria-hidden="true">
              <Sparkles size={16} />
              <Html html={anim.rule} />
            </div>
          </div>
          <ul className="so-srcs">
          {mapping.sources.map(([key, short, title, text]) => {
            const SourceIcon = SOURCE_ICON[key];
            return (
              <li key={key}>
                <span className="so-srcs-tag"><SourceIcon size={14} aria-hidden="true" />{short}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
          </ul>
          <figcaption>{mapping.boardCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
