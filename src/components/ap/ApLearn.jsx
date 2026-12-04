import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { AppWindow, Head, QaList, rich } from './parts';

// Learning: the agent's one question, asked, answered and captured as a
// rule, as a short thread; beneath it the exceptions report, its line
// drawing down from 42 to 6.
const LINE = 'M52,18 L104,41 L156,66 L208,83 L260,97 L312,107 L364,113 L400,114';

export default function ApLearn({ learning }) {
  const ref = useRef(null);
  const { report, chat } = learning;
  const [n] = useLoop(ref, chat.length + 1, { gap: 1500, hold: 5200 });

  return (
    <section className="sec ax-learn" id="ap-agent-learning">
      <div className="wrap ax-two is-flip">
        <div className="ax-learn-stage" ref={ref}>
          <ol className="ax-chat" aria-label="The agent's question and the answer it kept">
            {chat.map(([who, text], i) => (
              <li key={who} className={`ax-chat-${i}${n > i ? ' is-in' : ''}`}><span>{who}</span>{rich(text)}</li>
            ))}
          </ol>
          <AppWindow label={report.label} on={3}>
            <div className="ax-app-hd"><div><b>{report.title}</b><small>{report.sub}</small></div><span className="ax-chip is-ok">{report.chip}</span></div>
            <svg className={`ax-chart${n > 0 ? ' is-drawn' : ''}`} viewBox="0 0 420 150" role="img" aria-label={report.chartLabel}>
              <g className="grid"><line x1="36" y1="20" x2="412" y2="20" /><line x1="36" y1="60" x2="412" y2="60" /><line x1="36" y1="100" x2="412" y2="100" /><line x1="36" y1="130" x2="412" y2="130" /></g>
              <g className="ax-tick-y"><text x="4" y="24">40</text><text x="4" y="64">25</text><text x="4" y="104">10</text><text x="4" y="134">0</text></g>
              <defs><linearGradient id="ax-lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a9fbf" stopOpacity=".28" /><stop offset="1" stopColor="#0a9fbf" stopOpacity="0" /></linearGradient></defs>
              <path className="area" d={`${LINE} L400,130 L52,130 Z`} fill="url(#ax-lg)" />
              <path className="line" d={LINE} pathLength="1" />
              <circle cx="52" cy="18" r="3.5" /><circle className="end" cx="400" cy="114" r="4.5" />
              <g className="val"><text x="60" y="15">42</text><text x="380" y="106">6</text></g>
              <g className="ax-tick-x"><text x="52" y="146">wk 1</text><text x="156" y="146">wk 3</text><text x="260" y="146">wk 5</text><text x="364" y="146">wk 7</text></g>
            </svg>
          </AppWindow>
        </div>

        <div className="ax-two-copy">
          <Head kicker={learning.kicker} heading={learning.heading} lede={learning.lede} />
          <QaList items={learning.qa} />
        </div>
      </div>
    </section>
  );
}
