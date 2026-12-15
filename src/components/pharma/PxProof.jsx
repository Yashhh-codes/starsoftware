import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Built for regulated manufacturing. Rated by the people who use it." The
// Star team's statement drawn as what a pharma warehouse puts on approved
// material: a green status label across the card (its own title in the
// band, a live dot, its words, a barcode for decoration). Under it their two
// results side by side,
// each on a true scale from its own figure: a full bar that shrinks to what
// is left, the part taken away hatched ("up to 70%" lower cost leaves 30%;
// "82%" fewer errors leaves 18%). The bars shrink once as the card comes
// into view; the build writes them shrunk. If the Star team name customers
// here later, they show under the label.

const pctOf = (n) => parseFloat(String(n).replace(/[^\d.]/g, '')) || 0;

function Stat({ st, on, i }) {
  const cut = pctOf(st.n); // the share taken away
  const left = Math.max(0, 100 - cut);
  const [pre, fig] = /^up to /i.test(st.n) ? ['up to', st.n.replace(/^up to\s*/i, '')] : ['', st.n];
  return (
    <div className="px-pf-stat">
      <p className="px-pf-n">{pre && <small>{pre}</small>}<b>{fig}</b></p>
      <p className="px-pf-t">{st.text}</p>
      <div className={`px-pf-bar${on ? ' is-on' : ''}`} style={{ '--left': `${left}%`, '--l': left / 100, '--d': `${0.2 + i * 0.25}s` }} aria-hidden="true">
        <span className="px-pf-track"><i className="px-pf-fill" /><i className="px-pf-gone" /></span>
        <span className="px-pf-scale"><b>{left}%</b><span>100%</span></span>
      </div>
    </div>
  );
}

export default function PxProof({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.35, once: true });
  const on = SERVER || reduce || seen;
  const { lead } = s;

  return (
    <section className={`sec px-pf${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede || undefined} />
        <div className="px-pf-card" ref={ref}>
          <div className="px-pf-label">
            <div className="px-pf-band"><span className="px-pf-live" aria-hidden="true" /><h3>{lead.title}</h3><Icon name="check" /></div>
            <div className="px-pf-body">
              <div>
                <p className="px-pf-text">{lead.text}</p>
                {lead.names?.length > 0 && <ul className="px-pf-names">{lead.names.map((nm) => <li key={nm}>{nm}</li>)}</ul>}
              </div>
              <span className="px-pf-code" aria-hidden="true">
                {Array.from({ length: 42 }, (_, k) => <i key={k} style={{ '--w': [1, 2, 1, 3, 1, 1, 2][k % 7] }} />)}
              </span>
            </div>
          </div>
          <div className="px-pf-stats">
            {s.stats.map((st, i) => <Stat key={st.n} st={st} on={on} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
