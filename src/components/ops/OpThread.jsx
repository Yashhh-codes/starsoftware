import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import AutoplayToggle, { LiveNote } from '../AutoplayToggle';
import { useAutoSteps } from '../../hooks/useAutoSteps';
import { Head, Html, tabKeys } from './parts';

// Dock to delivery: one heat number threaded through six stations on a
// rail, from the packing list to the shipment. Picking a station moves the
// heat tag there and says what is recorded at that point. The last tab is
// the alarm: a bad heat found, and every station it touched turns red at
// once. It plays through the stations by itself, alarm last, then again
// (see useAutoSteps); a line fills from the current stop to the next.

const STEP_MS = 3600;
const ALARM_MS = 4400;

export default function OpThread({ thread }) {
  const all = [...thread.nodes, thread.alert];
  const alarm = all.length - 1;
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const play = useAutoSteps(ref, { count: all.length, setAt });
  const pick = (i) => play.pick(i, `Step ${i + 1} of ${all.length}: ${all[i][1]}. ${all[i][2]}`);
  const key = tabKeys(at, pick, all.length);
  const isAlarm = at === alarm;

  return (
    <section className="sec op-thread" id="thread" ref={ref} data-auto={play.running ? 'run' : 'hold'} {...play.focusProps}>
      <div className="wrap">
        <Head kicker={thread.kicker} heading={thread.heading} lede={thread.lede} />
        <div className="op-th-stage" {...play.hoverProps}>
          <div className={`op-rail${isAlarm ? ' is-alarm' : ''}`} style={{ '--at': Math.min(at, alarm - 1) }}>
            <div className="op-rail-line" aria-hidden="true" />
            <div className="op-rail-stops" role="tablist" aria-label={thread.heading}>
              {all.map(([tag, name], i) => (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  id={`op-th-t${i}`}
                  aria-selected={i === at}
                  aria-controls={`op-th-p${i}`}
                  tabIndex={i === at ? 0 : -1}
                  className={`${i === alarm ? 'op-stop-alarm' : 'op-stop'}${i < at && !isAlarm ? ' is-past' : ''}`}
                  onClick={() => pick(i)}
                  onKeyDown={key}
                >
                  <span className="op-stop-dot" aria-hidden="true">{i === alarm ? <Icon name="alert" /> : isAlarm ? <Icon name="alert" /> : i < at ? <Icon name="check" /> : null}</span>
                  <em>{tag}</em>
                  <b>{name}</b>
                  {play.auto && i === at && (
                    <span className="op-prog" aria-hidden="true">
                      <i style={{ '--dur': `${i === alarm ? ALARM_MS : STEP_MS}ms` }} onAnimationEnd={play.onProgressEnd} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            <span className="op-heat" aria-hidden="true">heat 4B221</span>
          </div>
          {all.map(([tag, name, text], i) => (
            <div key={tag} className={`op-th-panel${i === alarm ? ' is-alarm' : ''}`} id={`op-th-p${i}`} role="tabpanel" aria-labelledby={`op-th-t${i}`} hidden={i !== at}>
              <span className="op-th-ic"><Icon name={i === alarm ? 'alert' : 'trace'} /></span>
              <p><b>{name}</b>{text}</p>
            </div>
          ))}
        </div>
        {play.auto && <AutoplayToggle className="op-auto" stopped={play.stopped} onToggle={play.toggle} />}
        <LiveNote text={play.said} />
        <Html className="op-note" html={thread.note} />
      </div>
    </section>
  );
}
