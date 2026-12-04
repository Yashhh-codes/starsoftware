import React, { useState } from 'react';
import { Head, Tabs } from './parts';

// "Evidence for your finance committee": the nine documents as a shelf of
// file icons, each marked with its type; the chosen one opens beside the
// shelf as a page with its title and what it contains.
export default function CfDocs({ documents }) {
  const [at, setAt] = useState(0);
  const ids = (i) => ({ tab: `cf-doc-t${i}`, panel: `cf-doc-p${i}` });
  return (
    <section className="sec cf-docs" id="documents">
      <div className="wrap">
        <Head kicker={documents.kicker} heading={documents.heading} lede={documents.lede} id="sources" />
        <div className="cf-docs-grid">
          <Tabs
            className="cf-shelf"
            label={documents.heading}
            items={documents.items}
            value={at}
            onChange={setAt}
            ids={ids}
            render={([type, title]) => <><span className={`cf-file t-${type.toLowerCase()}`}><i>{type}</i></span><b>{title}</b></>}
          />
          {documents.items.map(([type, title, text], i) => (
            <div key={title} className="cf-page" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <span className={`cf-page-type t-${type.toLowerCase()}`}>{type}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="cf-page-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
