import React from 'react';
import { Head } from './parts';

// What sales order automation is: the definition beside why it matters and
// who it is for.

export default function SoDefine({ define }) {
  return (
    <section className="sec so-def" id="what-is">
      <div className="wrap">
        <div className="so-def-top">
          <div>
            <Head kicker={define.eyebrow} heading={define.heading} />
            <p className="so-lede">{define.paras[0]}</p>
          </div>
          <aside className="so-def-side">
            <h3>{define.whyTitle}</h3>
            <p>{define.paras[1]}</p>
            <h3>{define.whoTitle}</h3>
            <p>{define.who}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
