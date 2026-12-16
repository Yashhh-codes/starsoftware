import React, { useRef } from 'react';
import Icon from '../home/Icon';
import Glyph from '../industry/Glyph';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Live in weeks. Your ERP stays exactly where it is." A systems diagram in
// two lanes. On top, the customer's own systems, which stay where they are:
// the shared inbox (or folder or portal) on the left, the ERP on the right.
// Below, Star. Step 1: documents drop from the inbox into Star, in the
// formats step 1 lists. Step 2: Star checks each against what step 2 names.
// Step 3: Star decides (step 3's outcomes) and posts clean work up into the
// ERP. The three steps' words sit under the diagram, each under its part,
// and light in turn as it runs. Every label comes from the steps' own words;
// the ERP's rows are placeholder bars. The build writes all three lit.

const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);
const list = (s) => s.split(/,\s*|\s+or\s+|\s+and\s+/).map((w) => w.trim()).filter(Boolean);

export default function CxFlow({ s, band = false }) {
  const ref = useRef(null);
  const [one, two, three] = s.steps;
  // 0 nothing yet, 1..3 the steps reached in turn
  const [n] = useFinalLoop(ref, 3, { gap: 2000, hold: 5200, threshold: 0.3 });

  const src = (/Point an? (.+?) at Star/i.exec(one?.text || '') || [])[1] || 'shared inbox, folder or portal';
  const kinds = list((/as they do today:\s*(.+?)\./i.exec(one?.text || '') || [])[1] || 'email, PDF, scan or spreadsheet').map((k) => (k === k.toLowerCase() ? cap(k) : k));
  const m2 = /against your (.+?), and compared with that (?:\S+ or )?(\S+?)[’']s history/i.exec(two?.text || '');
  const checks = [...(m2 ? list(m2[1]) : ['specs', 'contracts', 'POs']), 'history'].map((k) => (k === k.toLowerCase() ? cap(k) : k));
  const outs = [
    ['ok', /approved and posted/i.test(three?.text || '') ? 'Approved and posted' : 'Approved'],
    ['route', 'Routed'],
    ['hold', 'Held'],
  ];
  const attach = /with the reason and the source document attached/i.test(three?.text || '') ? 'Reason and source attached' : null;

  return (
    <section className={`sec cx-flow${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="cx-fw" ref={ref} data-step={n}>
          <div className="cx-fw-dia" aria-hidden="true">
            <div className={`cx-fw-box is-in${n >= 1 ? ' is-on' : ''}`}>
              <p className="cx-fw-box-h"><Icon name="mail" /><b>{cap(src)}</b></p>
              <span className="cx-fw-kinds">{kinds.map((k) => <i key={k}>{k}</i>)}</span>
            </div>
            <div className={`cx-fw-box is-erp${n >= 3 ? ' is-on' : ''}`}>
              <p className="cx-fw-box-h"><Icon name="layers" /><b>Your ERP</b></p>
              <span className="cx-fw-rows">
                <i /><i /><i className="is-new"><Icon name="check" />Posted</i>
              </span>
            </div>
            <span className={`cx-fw-link is-down${n >= 1 ? ' is-on' : ''}`}><i /><Icon name="right" /></span>
            <span className={`cx-fw-link is-up${n >= 3 ? ' is-on' : ''}`}><i /><Icon name="right" /></span>

            <div className="cx-fw-star">
              <div className={`cx-fw-cell is-read${n >= 1 ? ' is-on' : ''}`}>
                <span className="cx-fw-brand">STAR AI BOTS</span>
                <span className="cx-fw-doc"><Glyph emoji="📄" /><i /></span>
              </div>
              <div className={`cx-fw-cell is-check${n >= 2 ? ' is-on' : ''}`}>
                <span className="cx-fw-checks">{checks.map((c, i) => <i key={c} style={{ '--i': i }}><Icon name="check" />{c}</i>)}</span>
              </div>
              <div className={`cx-fw-cell is-dec${n >= 3 ? ' is-on' : ''}`}>
                <span className="cx-fw-outs">{outs.map(([k, label], i) => <i key={k} className={`o-${k}`} style={{ '--i': i }}><Icon name={k === 'ok' ? 'check' : k === 'route' ? 'route' : 'alert'} />{label}</i>)}</span>
                {attach && <small>{attach}</small>}
              </div>
            </div>
          </div>

          <ol className="cx-fw-steps">
            {s.steps.map((st, i) => (
              <li key={st.title} className={`${n > i ? 'is-on' : ''}${n === i + 1 ? ' is-now' : ''}`}>
                <span className="cx-fw-n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
