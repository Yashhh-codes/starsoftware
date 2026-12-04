import React, { useState } from 'react';
import { Head, Tabs } from './parts';

// "See the detail before you talk to us": the six documents as a shelf of
// small files (their type on the corner); the chosen one opens in a reading
// pane beside the shelf with what it covers.
export default function EsDocs({ docs }) {
  const [at, setAt] = useState(0);
  const d = docs.items[at];

  return (
    <section className="sec es-docs" id="documents">
      <div className="wrap es-docs-grid">
        <div>
          <Head kicker={docs.kicker} heading={docs.heading} lede={docs.lede} />
          <Tabs
            id="es-doc"
            label={docs.kicker}
            items={docs.items}
            active={at}
            onChange={setAt}
            className="es-shelf"
            render={(x) => <><span className={`es-file t-${x.type.toLowerCase()}`} aria-hidden="true"><i /><i /><i /><em>{x.type}</em></span><span className="es-shelf-t">{x.title}</span></>}
          />
        </div>
        <div className="es-panel es-reader" role="tabpanel" id="es-doc-panel" aria-labelledby={`es-doc-tab-${at}`} key={at}>
          <div className="es-reader-page" aria-hidden="true">
            <span className={`es-reader-type t-${d.type.toLowerCase()}`}>{d.type}</span>
            <i /><i /><i /><i className="is-short" /><i /><i /><i className="is-short" />
          </div>
          <h3>{d.title}</h3>
          <p>{d.text}</p>
        </div>
      </div>
    </section>
  );
}
