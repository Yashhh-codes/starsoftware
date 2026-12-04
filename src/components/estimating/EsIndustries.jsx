import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, Tabs, Panel } from './parts';

// "Built for how your industry quotes": five industries as tabs; each opens
// as a drawing of what that industry sells, what makes quoting it hard,
// and, across an arrow, what Star does about it.

const GLYPHS = {
  // a stack of plate and a coil
  ssc: <><rect x="14" y="62" width="70" height="10" rx="2" /><rect x="20" y="50" width="70" height="10" rx="2" /><rect x="26" y="38" width="70" height="10" rx="2" /><circle cx="118" cy="56" r="18" /><circle cx="118" cy="56" r="7" /></>,
  // a pipe run with a flange and a valve
  pvf: <><path d="M10 52h40M10 64h40M50 44v28M58 44v28M58 52h22M58 64h22" /><path d="M80 46l20 12-20 12zM120 46l-20 12 20 12z" /><path d="M100 58v-20M92 36h16M120 52h20M120 64h20" /></>,
  // a beam with plates and bolt holes
  fab: <><path d="M14 40h122M14 48h122M14 72h122M14 80h122M70 48v24M80 48v24" /><circle cx="30" cy="60" r="3" /><circle cx="120" cy="60" r="3" /></>,
  // a gear and a part outline
  mfg: <><circle cx="52" cy="60" r="20" /><circle cx="52" cy="60" r="7" /><path d="M52 32v8M52 80v8M24 60h8M72 60h8M32 40l6 6M66 74l6 6M32 80l6-6M66 46l6-6" /><path d="M96 44h36v16h-12v16h-24z" /></>,
  // boxes on a pallet
  dist: <><rect x="20" y="44" width="34" height="28" rx="2" /><rect x="58" y="44" width="34" height="28" rx="2" /><rect x="39" y="18" width="34" height="24" rx="2" /><rect x="96" y="52" width="34" height="20" rx="2" /><path d="M14 76h122M20 82h4M70 82h4M120 82h4" /></>,
};

export default function EsIndustries({ industries }) {
  const [at, setAt] = useState(0);
  const it = industries.items[at];

  return (
    <section className="sec es-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} />
        <Tabs id="es-ind" label={industries.kicker} items={industries.items.map((x) => x.tab)} active={at} onChange={setAt} className="es-tabs-line" />
        <Panel id="es-ind" active={at} className="es-ind-panel">
          <svg className="es-ind-glyph" viewBox="0 0 150 100" aria-hidden="true">{GLYPHS[it.id]}</svg>
          <div className="es-ind-hard">
            <h3>{industries.hardLabel}</h3>
            <p>{it.hard}</p>
          </div>
          <span className="es-ind-arrow" aria-hidden="true"><Icon name="right" /></span>
          <div className="es-ind-does">
            <h3>{industries.doesLabel}</h3>
            <p>{it.does}</p>
          </div>
        </Panel>
      </div>
    </section>
  );
}
