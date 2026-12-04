import React from 'react';
import Icon from '../home/Icon';
import { Head, Html, Tabs } from './parts';

// The CFO scorecard: the nine KPIs as a board of tiles; the chosen one
// opens beside it as a before and after (the manual process greyed and
// struck through, Star's result in teal) with how Star moves it underneath.
const ICONS = ['doc', 'clock', 'list', 'alert', 'pulse', 'trace', 'route', 'shield', 'book'];

export default function CfScorecard({ scorecard }) {
  const [at, setAt] = React.useState(0);
  const [, colManual, colStar, colHow] = scorecard.cols;
  const ids = (i) => ({ tab: `cf-kpi-t${i}`, panel: `cf-kpi-p${i}` });
  return (
    <section className="sec cf-score" id="scorecard">
      <div className="wrap">
        <Head kicker={scorecard.kicker} heading={scorecard.heading} lede={scorecard.lede} />
        <div className="cf-score-grid">
          <div>
            <p className="cf-score-cap">{scorecard.cols[0]}</p>
            <Tabs
              className="cf-kpi-tiles"
              label={scorecard.heading}
              items={scorecard.rows}
              value={at}
              onChange={setAt}
              ids={ids}
              render={(r, i) => <><Icon name={ICONS[i] || 'doc'} /><b>{r.kpi}</b></>}
            />
          </div>
          {scorecard.rows.map((r, i) => (
            <div key={r.kpi} className="cf-kpi" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>
              <h3>{r.kpi}</h3>
              <div className="cf-kpi-ba">
                <div className="cf-kpi-before">
                  <span>{colManual}</span>
                  <p>{r.manual}</p>
                  {r.manualSub && <small>{r.manualSub}</small>}
                </div>
                <div className="cf-kpi-after">
                  <span>{colStar}</span>
                  <p>{r.star}</p>
                  {r.starSub && <small>{r.starSub}</small>}
                </div>
              </div>
              <p className="cf-kpi-how"><span>{colHow}</span>{r.how}</p>
            </div>
          ))}
        </div>
        <Html className="cf-note" html={scorecard.note} />
      </div>
    </section>
  );
}
