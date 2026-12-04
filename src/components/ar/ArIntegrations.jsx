import React, { useState } from 'react';
import { Head, ShowAll } from './parts';

// Integrations: the copy beside a shipping-office photo with the ERP on
// screen; the supported systems sit in a dock across the photo's foot, the
// metals systems the Star team lists first marked with a dot. The first
// few show; the rest open from the dock.
const METALS = 4;
const FIRST = 8;

export default function ArIntegrations({ integrations }) {
  const [all, setAll] = useState(false);
  const list = all ? integrations.systems : integrations.systems.slice(0, FIRST);
  return (
    <section className="sec ar-int" id="integrations">
      <div className="wrap ar-int-grid">
        <div className="ar-int-copy">
          <Head kicker={integrations.kicker} heading={integrations.heading} lede={integrations.lede} />
          <p>{integrations.text}</p>
        </div>
        <div className="ar-int-vis">
          <img src="/ar/img/ar-integ.webp" alt="A steel service center shipping desk with the ERP on screen beside printed bills of lading" width="1088" height="608" loading="lazy" />
          <div className="ar-dock">
            <ul id="ar-dock-list" aria-label={integrations.label}>
              {list.map((x, i) => <li key={x} className={i < METALS ? 'is-metal' : undefined}>{x}</li>)}
            </ul>
            {integrations.systems.length > FIRST && (
              <ShowAll open={all} onToggle={() => setAll((v) => !v)} count={integrations.systems.length} controls="ar-dock-list" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
