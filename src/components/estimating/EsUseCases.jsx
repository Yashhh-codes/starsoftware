import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs, Panel } from './parts';

// The fourteen use cases: Simple or Complex first, then one case at a time.
// The seven titles sit in a list; the chosen case opens beside it as a
// small ticket: what it does, the bot's own input and output in a
// terminal strip, and the result as the stamp at the bottom.
export default function EsUseCases({ useCases }) {
  const [g, setG] = useState(0);
  const [at, setAt] = useState(0);
  const group = useCases.groups[g];
  const item = group.items[at];
  const pickGroup = (i) => { setG(i); setAt(0); };

  return (
    <section className="sec es-uc" id="use-cases">
      <div className="wrap">
        <Head kicker={useCases.kicker} heading={useCases.heading} lede={useCases.lede} />
        <Tabs id="es-ucg" label={useCases.kicker} items={useCases.groups.map((x) => x.tab)} active={g} onChange={pickGroup} className="es-tabs-seg" />
        <Panel id="es-ucg" active={g} className={`es-uc-grid is-${group.id}`}>
          <Tabs
            id={`es-uc-${group.id}`}
            label={group.tab}
            items={group.items}
            active={at}
            onChange={setAt}
            className="es-uc-list is-vertical"
            render={(x, i) => <><span className="es-uc-i">{String(i + 1).padStart(2, '0')}</span><span className="es-uc-t">{x.title}</span></>}
          />
          <article className="es-panel es-ticket" role="tabpanel" id={`es-uc-${group.id}-panel`} aria-labelledby={`es-uc-${group.id}-tab-${at}`} key={`${g}-${at}`}>
            <p className="es-ticket-meta">
              <span className={`es-pill lvl-${group.id}`}>{group.level}</span>
              <span className="es-pill"><Icon name="user" />{item.role}</span>
            </p>
            <h3>{item.title}</h3>
            <p className="es-ticket-p">{item.text}</p>
            <div className="es-io">
              {item.io.map((l) => <code key={l}>{l}</code>)}
            </div>
            <p className="es-ticket-res"><Icon name="check" />{item.result}</p>
          </article>
        </Panel>
      </div>
    </section>
  );
}
