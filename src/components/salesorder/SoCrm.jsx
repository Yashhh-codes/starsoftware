import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head } from './parts';
import { SERVER } from './ssr';

// Salesforce and HubSpot. The Star team's table of order events becomes a
// picker: choose an event on the left (it opens to say what is written and
// why sales cares) and the drawn deal on the right moves to that point,
// with the CRM update it gets written beside the stage bar. A switch shows
// the same deal in Salesforce or HubSpot. Under the events, why it matters.

// For each event (in the table's order): the deal stage it reaches, how
// many of the activity lines are logged by then, and how many fields are
// filled.
const STATE = [
  { stage: 1, feed: 1, fields: 2 },
  { stage: 2, feed: 2, fields: 3 },
  { stage: 2, feed: 2, fields: 3 },
  { stage: 4, feed: 4, fields: 3 },
  { stage: 2, feed: 2, fields: 3 },
];
// The event the deal goes furthest at, written in the page's HTML file.
const FULL = STATE.reduce((best, s, i) => (s.feed > STATE[best].feed ? i : best), 0);

export default function SoCrm({ crm }) {
  const [shown, setEv] = useState(0);
  const [sys, setSys] = useState(0);
  const refs = useRef([]);
  const { anim, table } = crm;
  const ev = SERVER ? FULL : shown;
  const st = STATE[ev];
  const key = (e) => {
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (ev + d + table.rows.length) % table.rows.length;
    setEv(n);
    refs.current[n]?.focus();
  };

  return (
    <section className="sec so-crm" id="crm">
      <div className="wrap">
        <Head kicker={crm.eyebrow} heading={crm.heading} lede={crm.lede} />
        <div className="so-crm-grid">
          <div className="so-crm-events">
            <p className="so-crm-th">{table.head[0]}</p>
            <div role="tablist" aria-label={table.head[0]} aria-orientation="vertical" onKeyDown={key}>
              {table.rows.map(([e], i) => (
                <button
                  key={e}
                  ref={(el) => { refs.current[i] = el; }}
                  type="button"
                  role="tab"
                  aria-selected={i === ev}
                  aria-controls="so-crm-deal"
                  tabIndex={i === ev ? 0 : -1}
                  onClick={() => setEv(i)}
                >
                  <span className="so-crm-no">{String(i + 1).padStart(2, '0')}</span>
                  <b>{e}</b>
                  <Icon name="arr" />
                  <span className={`so-crm-det${i === ev ? ' is-open' : ''}`}>{crm.details[i]}</span>
                </button>
              ))}
            </div>
            <p className="so-crm-why">{crm.why}</p>
          </div>

          <figure className="so-crm-fig">
            <div className={`so-deal is-${sys ? 'hs' : 'sf'}`} id="so-crm-deal" role="tabpanel" aria-live="polite">
              <div className="so-deal-bar">
                <b>{anim.bar}</b>
                <div className="so-deal-sys" role="group" aria-label="CRM">
                  {anim.systems.map((s, i) => (
                    <button key={s} type="button" aria-pressed={i === sys} onClick={() => setSys(i)}>{s}</button>
                  ))}
                </div>
                <span className="so-win-live"><i />{anim.live}</span>
              </div>
              <div className="so-deal-body">
                <h3>{anim.deal}</h3>
                <p className="so-deal-meta">{anim.meta}</p>
                <ol className="so-stages">
                  {anim.stages.map((s, i) => (
                    <li key={s} className={i < st.stage ? 'is-done' : i === st.stage ? 'is-now' : undefined}>{s}</li>
                  ))}
                </ol>
                <p className="so-deal-upd" key={ev}><Icon name="pulse" /><span><small>{table.head[1]}</small>{table.rows[ev][1]}</span></p>
                {SERVER && <div hidden>{table.rows.map(([e, u], i) => i !== ev && <p key={e}>{e}: {u}</p>)}</div>}
                <dl className="so-deal-fields">
                  {anim.fields.map(([k, v], i) => (
                    <div key={k}><dt>{k}</dt><dd>{i < st.fields ? v : '—'}</dd></div>
                  ))}
                </dl>
                <ul className="so-deal-feed">
                  {anim.feed.map(([t, time], i) => (
                    <li key={t} className={i < st.feed ? 'is-in' : undefined}><span>{t}</span><time>{time}</time></li>
                  ))}
                </ul>
              </div>
            </div>
            <figcaption>{anim.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
