import React, { useMemo, useRef, useState } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Chip, Head, Ico } from './parts';

// "The Star workflow": the Star team's four illustrative scenarios. Pick
// one and its trace plays across two lanes, the supplier side (inbound) and
// the customer side (outbound): each step lights up, the exception stops
// the line, and the impact card beside it fills in, the open orders that
// depended on it and the value caught. The activity log is there on
// request. Replays while on screen; with reduced motion it shows the end.

const DONE = { ok: 'done', warn: 'warn', bad: 'fail', skip: 'skip' };
const LOG_TONE = { ok: 'g', warn: 'y', bad: 'r', skip: '' };
const MAX_LOG = 40;

// Every frame of one scenario's trace, worked out up front (the same steps
// as the Star team's own script). A frame is a full snapshot.
function buildFrames(s, F) {
  const frames = [];
  let cur = {
    inb: F.inbound.map(() => ['', '']),
    outb: F.outbound.map(() => ['', '']),
    prog: [0, 0],
    orders: s.orders.map(() => null),
    log: [],
    result: false,
    tag: '',
    state: ['info', F.running],
  };
  const push = (change) => {
    cur = { ...cur, ...change };
    frames.push(cur);
  };
  const log = (text, tone = '') => [...cur.log, [text, tone]].slice(-MAX_LOG);
  const node = (lane, k, val) => {
    const next = cur[lane].map((x, i) => (i === k ? val : x));
    return { [lane]: next };
  };

  push({});
  push({ log: log(`▸ ${F.tracing} ${s.tag}`) });

  s.inb.forEach(([st, note], k) => {
    if (st === 'block') { push(node('inb', k, ['blocked', note])); return; }
    push(node('inb', k, ['active', '']));
    const label = k === 3 ? s.q : F.inbound[k][1];
    const line = st === 'skip' ? [`· ${s.q}${F.notRequired}`, ''] : [`${st === 'ok' ? '✓ ' : '! '}${label}: ${note}`, LOG_TONE[st]];
    push({ ...node('inb', k, [DONE[st], note]), prog: [(k / 5) * 92, cur.prog[1]], log: log(...line) });
    if (st === 'bad' || st === 'warn') {
      s.logs.forEach(([t, tone]) => push({ log: log(t, tone) }));
      cur = { ...cur, tag: st === 'bad' ? 'bad' : 'warn' };
      s.orders.forEach((o, j) => {
        push({
          orders: cur.orders.map((x, i) => (i === j ? o : x)),
          log: log(`${o[2] === 'ok' ? '✓ ' : '! '}${o[0]} · ${o[3]}`, LOG_TONE[o[2]]),
        });
      });
      push({ result: true });
    }
  });

  if (s.outb === 'block') {
    push({ outb: F.outbound.map(() => ['blocked', '']) });
  } else if (s.outb === 'partial') {
    push({ outb: s.partial.map(([st, note]) => [st === 'ok' ? 'done' : 'blocked', note]), prog: [cur.prog[0], 37] });
  } else {
    s.outb.forEach(([st, note], k) => {
      push(node('outb', k, ['active', '']));
      push({ ...node('outb', k, [DONE[st], note]), prog: [cur.prog[0], (k / 5) * 92], log: log(`✓ ${F.outbound[k][1]}: ${note}`, 'g') });
    });
  }
  push({ log: log(...s.tail), state: s.state });
  return frames;
}

function Lane({ label, nodes, states, prog, qLabel, shipLabel }) {
  return (
    <div className="ps-lane">
      <p className="ps-lane-label">{label}</p>
      <ol className="ps-nodes">
        <li className="ps-prog" aria-hidden="true"><i style={{ width: `${(prog / 92) * 100}%` }} /></li>
        {nodes.map(([icon, name], k) => {
          const [st, note] = states[k];
          const title = k === 3 ? (qLabel || shipLabel || name) : name;
          return (
            <li key={name} className={`ps-node${st ? ` is-${st}` : ''}`}>
              <span className="ps-node-ic">
                {st === 'done' ? <Icon name="check" /> : st === 'fail' ? <Icon name="x" /> : st === 'warn' ? <Icon name="alert" /> : <Ico name={icon} />}
              </span>
              <b>{title}</b>
              <small>{note}</small>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function PsFlow({ flow }) {
  const [pick, setPick] = useState(0);
  const [showLog, setShowLog] = useState(false);
  const ref = useRef(null);
  const s = flow.scenarios[pick];
  const frames = useMemo(() => buildFrames(s, flow), [s, flow]);
  const gaps = useMemo(() => frames.slice(1).map((f, i) => (f.inb.some((x, k) => x[0] === 'active' && frames[i].inb[k][0] !== 'active') || f.outb.some((x) => x[0] === 'active') ? 380 : 560)), [frames]);
  const [n, setN] = useLoop(ref, frames.length - 1, { gaps, hold: 7000, threshold: 0.3 });
  const reduce = usePrefersReducedMotion();
  const f = frames[reduce ? frames.length - 1 : Math.min(n, frames.length - 1)];

  const choose = (i) => { setPick(i); setN(0); };
  const onKey = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const i = (pick + d + flow.scenarios.length) % flow.scenarios.length;
    choose(i);
    e.currentTarget.querySelectorAll('[role="tab"]')[i]?.focus();
  };

  return (
    <section className="sec ps-flow" id="flow">
      <div className="wrap">
        <Head kicker={flow.kicker} heading={flow.title} lede={flow.lede} center />

        <div className="ps-scn-tabs" role="tablist" aria-label={flow.kicker} onKeyDown={onKey}>
          {flow.scenarios.map((x, i) => (
            <button key={x.tab} type="button" role="tab" id={`ps-scn-${i}`} aria-controls="ps-scn-panel" aria-selected={i === pick} tabIndex={i === pick ? 0 : -1} onClick={() => choose(i)}>
              {x.tab}<small>{x.sub}</small>
            </button>
          ))}
        </div>
        <p className="ps-flow-note"><strong>{flow.noteB}</strong>{flow.note}</p>

        <div className="ps-flow-card" id="ps-scn-panel" role="tabpanel" aria-labelledby={`ps-scn-${pick}`} ref={ref}>
          <div className="ps-flow-head">
            <p><b>{flow.tracing}</b> <span className={`ps-tag${f.tag ? ` is-${f.tag}` : ''}`}>{s.tag}</span></p>
            <Chip tone={f.state[0]} dot>{f.state[1]}</Chip>
          </div>
          <p className="ps-story" key={pick}><b>{s.storyB}</b>{s.story}</p>

          <div className="ps-flow-grid">
            <div className="ps-lanes">
              <Lane label={flow.laneIn} nodes={flow.inbound} states={f.inb} prog={f.prog[0]} qLabel={s.q} />
              <Lane label={flow.laneOut} nodes={flow.outbound} states={f.outb} prog={f.prog[1]} shipLabel={s.shipLbl} />
            </div>

            <div className="ps-impact">
              <dl className={`ps-istrip${f.result ? ' is-lit' : ''}`}>
                <div><dt>{flow.stats[0]}</dt><dd>{f.result ? s.result[0] : '—'}</dd></div>
                <div><dt>{flow.stats[1]}</dt><dd>{f.result ? s.result[1] : '—'}</dd></div>
                <div><dt>{f.result ? s.result[3] : flow.stats[2]}</dt><dd>{f.result ? s.result[2] : '—'}</dd></div>
              </dl>
              <h3>{flow.ordersTitle}{s.unit}</h3>
              <ul className="ps-orders">
                {s.orders.map((o, j) => {
                  const hit = f.orders[j];
                  return (
                    <li key={o[0]} className={hit ? `is-${hit[2]}` : undefined}>
                      <span><b>{o[0]}</b> · {o[1]}</span>
                      {hit ? <Chip tone={hit[2]}>{hit[3]}</Chip> : <Chip tone="gray">{flow.waiting}</Chip>}
                    </li>
                  );
                })}
              </ul>
              <button type="button" className="ps-logbtn" aria-expanded={showLog} aria-controls="ps-flow-log" onClick={() => setShowLog((v) => !v)}>
                {flow.logTitle}<Icon name="plus" />
              </button>
              <div className="ps-log" id="ps-flow-log" hidden={!showLog}>
                {f.log.map(([t, tone], i) => <p key={`${i}-${t}`} className={tone ? `is-${tone}` : undefined}>{t}</p>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
