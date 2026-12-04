import React, { useRef, useState } from 'react';
import useLoop from '../coa/useLoop';
import { Head, Tabs } from './parts';

// Nine places an agent helps, on a plain dark band: the nine jobs as a
// numbered list on the left, and the chosen job on the right as one card,
// its description above the agent's own log line for it. The highlight
// walks from intake to score until a job is picked.
export default function PrAgents({ agents }) {
  const ref = useRef(null);
  const total = agents.items.length;
  const [n] = useLoop(ref, total, { gap: 3200, hold: 3200 });
  const [pick, setPick] = useState(null);
  const at = pick ?? Math.min(Math.max(n, 1), total) - 1;
  const [num, title, text, example] = agents.items[at];

  return (
    <section className="sec pr-agents" id="where-ai-agents-help">
      <div className="wrap">
        <Head kicker={agents.kicker} heading={agents.heading} lede={agents.lede} />
        <div className="pr-jobs" ref={ref}>
          <Tabs
            id="pr-job"
            label={agents.heading}
            className="pr-job-list"
            items={agents.items}
            at={at}
            onPick={setPick}
            render={([k, t], i) => <><span className={i < at ? 'is-done' : undefined}>{k}</span>{t}</>}
          />
          <div className="pr-job" id="pr-job-panel" role="tabpanel" aria-labelledby={`pr-job-tab-${at}`} key={at}>
            <span className="pr-job-num" aria-hidden="true">{num}</span>
            <h3>{title}</h3>
            <p>{text}</p>
            <p className="pr-job-log"><i aria-hidden="true" />{example}</p>
          </div>
        </div>
        <p className="pr-board-foot">{agents.foot[0]} <a href="#workflows">{agents.foot[1]}</a></p>
      </div>
    </section>
  );
}
