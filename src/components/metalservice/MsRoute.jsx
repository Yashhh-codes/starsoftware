import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useFinalLoop } from '../salesorder/ssr';

// "Live in weeks. Your ERP stays exactly where it is." The three steps as a
// route map: the three inputs step one names (sales inbox, AP inbox, cert
// folder) merge into station 1; documents run along the line (moving dots)
// through station 2, with what it checks against above it (from its own
// words); at station 3 the line splits into the three outcomes its words
// name: posted to your ERP, routed or held. Each step's words sit under its
// station, and the stations light up in turn (the build writes them lit).
// On tablets and phones the map runs top to bottom.

const IN = [['mail', 'Sales inbox'], ['mail', 'AP inbox'], ['doc', 'Cert folder']];
const OUT = [['check', 'Your ERP', 'ok'], ['user', 'Routed', 'route'], ['alert', 'Held', 'hold']];
const CHECKS = ['Contracts', 'Price lists', 'Specs', 'POs', 'History'];

export default function MsRoute({ s, band = false }) {
  const ref = useRef(null);
  const [n] = useFinalLoop(ref, s.steps.length, { gap: 1300, hold: 3400, threshold: 0.35 });

  return (
    <section className={`sec ms-route-sec${band ? ' is-band' : ''}`}>
      <div className="wrap">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} />
        <div className="ms-route" ref={ref}>
          <ul className="ms-route-in" aria-hidden="true">
            {IN.map(([ic, t]) => <li key={t}><Icon name={ic} />{t}</li>)}
          </ul>
          <svg className="ms-route-c ms-route-c1" viewBox="0 0 44 122" preserveAspectRatio="none" aria-hidden="true">
            {['M0 17 C22 17, 22 61, 44 61', 'M0 61 L44 61', 'M0 105 C22 105, 22 61, 44 61'].map((d) => (
              <g key={d}><path className="is-track" d={d} /><path className="is-flow" d={d} /></g>
            ))}
          </svg>
          <span className="ms-route-line" aria-hidden="true"><i /></span>

          <ol className="ms-route-steps">
            {s.steps.map((x, i) => (
              <li key={x.title} className={`${n > i ? 'is-on' : ''}${n === i + 1 ? ' is-now' : ''}`}>
                <span className="ms-route-hub">
                  {i === 1 && (
                    <span className="ms-route-checks" aria-hidden="true">
                      {CHECKS.map((c) => <i key={c}>{c}</i>)}
                    </span>
                  )}
                  <b className="ms-route-node" aria-hidden="true">{i + 1}</b>
                </span>
                <div className="ms-route-txt">
                  <h3><span className="sr-only">{i + 1}. </span>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <svg className="ms-route-c ms-route-c2" viewBox="0 0 44 122" preserveAspectRatio="none" aria-hidden="true">
            {[['M0 61 C22 61, 22 17, 44 17', 'ok'], ['M0 61 L44 61', 'route'], ['M0 61 C22 61, 22 105, 44 105', 'hold']].map(([d, k]) => (
              <g key={d} className={`o-${k}`}><path className="is-track" d={d} /><path className="is-flow" d={d} /></g>
            ))}
          </svg>
          <ul className="ms-route-out" aria-hidden="true">
            {OUT.map(([ic, t, k]) => <li key={t} className={`o-${k}`}><Icon name={ic} />{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
