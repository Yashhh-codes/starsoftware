import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { Head } from './parts';

// Governance. On the left, the Star team's three principles, all of them
// readable. On the right, the order desk's own controls: the rules (01) with the confidence
// threshold (02), and the audit trail of one order (03), whose entries
// appear one by one, each naming the rule or source behind it. Below, the
// security standards the site lists.

const Tag = ({ n }) => <span className="so-gov-tag" aria-hidden="true">{String(n).padStart(2, '0')}</span>;

// Steps: the five audit entries in turn (1-5).
export default function SoControl({ control }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, control.audit.length, { gap: 900, hold: 4600 });
  const [tLabel, tValue, tNote] = control.threshold;

  return (
    <section className="sec so-gov" id="control">
      <div className="wrap">
        <Head kicker={control.eyebrow} heading={control.heading} />
        <div className="so-gov-grid">
          <div className="so-gov-left">
            <ol className="so-gov-list">
              {control.items.map((it, i) => (
                <li key={it.title}>
                  <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <figure ref={ref} className="so-console">
            <p className="so-console-bar"><Icon name="shield" />{control.console}</p>
            <div className="so-panes">
            <div className="so-pane">
              <p className="so-pane-h"><Tag n={1} />{control.rulesTitle}</p>
              <ul className="so-rules-set">
                {control.rules.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}
              </ul>
              <div className="so-slider" style={{ '--v': `${tValue}%` }}>
                <span><Tag n={2} /> {tLabel}</span>
                <b>{tValue}%</b>
                <i aria-hidden="true" />
                <small>{tNote}</small>
              </div>
            </div>
            <div className="so-pane">
              <p className="so-pane-h"><Tag n={3} />{control.auditTitle}</p>
              <ol className="so-audit">
                {control.audit.map(([time, what, why], i) => (
                  <li key={what} className={`${n > i ? 'is-in' : ''}${why.startsWith('Rule') ? ' is-rule' : ''}${i === control.audit.length - 1 ? ' is-ok' : ''}`}>
                    <time>{time}</time>
                    <b>{what}</b>
                    <small>{why}</small>
                  </li>
                ))}
              </ol>
            </div>
            </div>
          </figure>
        </div>
        <div className="so-gov-sec">
          <p>{control.secTitle}</p>
          <ul>
            {control.badges.map(([src, name]) => (
              <li key={name}><img src={src} alt="" width="44" height="44" loading="lazy" /><small>{name}</small></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
