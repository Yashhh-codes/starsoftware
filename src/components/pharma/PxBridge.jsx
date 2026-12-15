import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Live in weeks. Your ERP stays exactly where it is." Nothing on the
// customer's side changes ("no new screens for your team to learn"), so the
// three steps are drawn on the two screens they already have, with Star
// between them: the shared inbox where documents keep arriving (each tagged
// with its kind, from step 1's own list), Star checking each one against
// what step 2 names, and the ERP, where step 3's outcomes land: posted,
// routed or held. Three documents go through in turn, one to each outcome;
// each step's words, under the screens, light as their part runs. Rows are
// placeholder bars: no senders, subjects or values are made up. The build
// writes all three landed.

const PER = 6; // ticks per document: picked up, four checks, landed

const words = (text, re, fallback) => {
  const m = re.exec(text || '');
  if (!m) return fallback;
  return m[1].split(/,\s*|\s+or\s+|\s+and\s+/).map((w) => w.replace(/^(your|that)\s+/i, '').trim()).filter(Boolean);
};
const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

export default function PxBridge({ s, band = false }) {
  const ref = useRef(null);
  const [one, two, three] = s.steps;
  const kinds = words(one?.text, /as they do today:\s*(.+?)\./i, ['email', 'PDF', 'scan', 'spreadsheet']).map(cap);
  const checks = [
    ...words(two?.text, /against (.+?), and compared/i, ['specs', 'contracts', 'POs']),
    'history',
  ].map(cap);
  const outcomes = ['Posted', 'Routed', 'Held'];
  const docs = outcomes.length;

  // 0 nothing yet; then PER ticks a document
  const [n] = useFinalLoop(ref, docs * PER, { gap: 620, hold: 3600, threshold: 0.3 });
  const doc = n ? Math.floor((n - 1) / PER) : -1;
  const phase = n ? (n - 1) % PER : -1;
  const step = phase < 0 ? -1 : phase === 0 ? 0 : phase < PER - 1 ? 1 : 2;
  const landed = (k) => k < doc || (k === doc && phase === PER - 1);

  return (
    <section className={`sec px-br${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="px-br-card" ref={ref}>
          <div className="px-br-screens" aria-hidden="true">
            <div className="px-br-win w-in">
              <p className="px-br-bar"><i /><i /><i /><b>Shared inbox</b></p>
              <ul>
                {kinds.map((k, i) => (
                  <li key={k} className={`${i === doc && phase === 0 ? 'is-pick' : ''}${i < docs && (i < doc || (i === doc && phase > 0)) ? ' is-done' : ''}`}>
                    <span className="px-br-kind">{k}</span>
                    <span className="px-br-lines"><i /><i /></span>
                    <span className="px-br-tick"><Icon name="check" /></span>
                  </li>
                ))}
              </ul>
            </div>

            <span className={`px-br-pipe p-1${step === 0 ? ' is-on' : ''}`}><i /></span>

            <div className={`px-br-star${step === 1 ? ' is-on' : ''}`}>
              <p className="px-br-star-h"><span className="px-br-mark">STAR</span><span className="px-br-doc"><Icon name="doc" />{doc >= 0 ? kinds[doc] : kinds[0]}</span></p>
              <ul>
                {checks.map((c, i) => (
                  <li key={c} className={doc >= 0 && (phase > i || phase === PER - 1) ? 'is-ok' : undefined}>
                    <span className="px-br-ck"><Icon name="check" /></span>{c}
                  </li>
                ))}
              </ul>
            </div>

            <span className={`px-br-pipe p-2${step === 2 ? ' is-on' : ''}`}><i /></span>

            <div className="px-br-win w-erp">
              <p className="px-br-bar"><i /><i /><i /><b>Your ERP</b></p>
              <ul>
                {outcomes.map((o, k) => (
                  <li key={o} className={`o-${o.toLowerCase()}${landed(k) ? ' is-in' : ''}${k === doc && phase === PER - 1 ? ' is-new' : ''}`}>
                    <span className="px-br-lines"><i /><i /></span>
                    <span className="px-br-state">{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="px-br-steps">
            {s.steps.map((x, i) => (
              <li key={x.title} className={i === step ? 'is-now' : undefined}>
                <span className="px-br-n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
