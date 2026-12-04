import React, { useRef, useState } from 'react';
import { useInView } from '../../hooks/useHomeMotion';
import { Head, Tabs } from './parts';

// "What the CFO sees": the three views (AP, AR, Team) as a switch beside
// the drawn finance overview. The chosen view's line shows under the
// switch and the part of the dashboard it describes lights up.
const LIGHT = [[0, 1], [2, 3, 'bars'], [0]];

export default function CfDashboard({ dashboard }) {
  const [at, setAt] = useState(0);
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, threshold: 0.3 });
  const { panel } = dashboard;
  const lit = LIGHT[at] || [];
  const ids = (i) => ({ tab: `cf-view-t${i}`, panel: `cf-view-p${i}` });
  return (
    <section className="sec cf-dash" id="dashboard">
      <div className="wrap cf-dash-grid">
        <div>
          <Head kicker={dashboard.kicker} heading={dashboard.heading} lede={dashboard.lede} />
          <Tabs
            className="cf-seg"
            label={dashboard.heading}
            items={dashboard.views}
            value={at}
            onChange={setAt}
            ids={ids}
            render={([k]) => k.replace(':', '')}
          />
          {dashboard.views.map(([k, text], i) => (
            <p key={k} className="cf-view" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <b>{k}</b> {text}
            </p>
          ))}
          <p className="cf-note">{dashboard.note}</p>
        </div>

        <figure ref={ref} className={`cf-board${seen ? ' is-on' : ''}`} aria-label={panel.label}>
          <div className="cf-board-h"><b>{panel.title}</b><span className="cf-live">{panel.pill}</span></div>
          <div className="cf-board-kpis">
            {panel.kpis.map(([k, v, d], i) => (
              <div key={k} className={lit.includes(i) ? 'is-lit' : ''}>
                <span>{k}</span><b>{v}</b><i>{d}</i>
              </div>
            ))}
          </div>
          <div className={`cf-board-bars${lit.includes('bars') ? ' is-lit' : ''}`} aria-label={panel.barsLabel}>
            {panel.bars.map(([k, w, v], i) => (
              <div key={k}>
                <span>{k}</span>
                <em><i style={{ width: `${w}%`, transitionDelay: `${i * 150}ms` }} /></em>
                <span>{v}</span>
              </div>
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
