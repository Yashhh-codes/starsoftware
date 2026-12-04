import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs, Panel } from './parts';

// "Your day today, and your day with Star": pick a role, then flip one card
// between the day today (grey, crossed) and the day with Star (teal,
// ticked, with the two figures that change). One list on screen at a time.
export default function EsRoles({ roles }) {
  const [role, setRole] = useState(0);
  const [withStar, setWithStar] = useState(false);
  const r = roles.items[role];
  const side = withStar ? r.with : r.today;
  const pick = (i) => { setRole(i); setWithStar(false); };

  return (
    <section className="sec es-roles" id="teams">
      <div className="wrap">
        <Head kicker={roles.kicker} heading={roles.heading} lede={roles.lede} />
        <Tabs id="es-role" label={roles.kicker} items={roles.items.map((x) => x.tab)} active={role} onChange={pick} className="es-tabs-pill" />
        <Panel id="es-role" active={role} className="es-day-wrap">
          <div className={`es-day${withStar ? ' is-with' : ''}`}>
            <div className="es-flip" role="group" aria-label={r.tab}>
              <button type="button" aria-pressed={!withStar} onClick={() => setWithStar(false)}>{roles.todayLabel}</button>
              <button type="button" aria-pressed={withStar} onClick={() => setWithStar(true)}>{roles.withLabel}</button>
              <i aria-hidden="true" />
            </div>
            <div className="es-day-body" key={withStar ? 'w' : 't'}>
              <h3>{side.title}</h3>
              <ul>
                {side.items.map((x) => <li key={x}><span aria-hidden="true"><Icon name={withStar ? 'check' : 'x'} /></span>{x}</li>)}
              </ul>
            </div>
            <div className="es-day-side" aria-live="polite">
              {withStar ? (
                <dl className="es-day-metrics">
                  {r.metrics.map(([v, l]) => <div key={v}><dt>{v}</dt><dd>{l}</dd></div>)}
                </dl>
              ) : (
                <div className="es-day-pile" aria-hidden="true">
                  <i /><i /><i /><i /><i />
                </div>
              )}
              {!withStar && (
                <button type="button" className="es-day-next" onClick={() => setWithStar(true)}>
                  {roles.withLabel}<Icon name="right" />
                </button>
              )}
            </div>
          </div>
        </Panel>
        <p className="es-note">{roles.note}</p>
      </div>
    </section>
  );
}
