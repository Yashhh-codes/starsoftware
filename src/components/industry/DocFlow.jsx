import React, { useEffect, useState } from 'react';
import Icon from '../home/Icon';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import DocSheet from './DocSheet';

// A bot at work on one document, in the Star team's own words: the sheet
// on the left is read line by line, the bot's name sits on the line
// between, and its review on the right fills in check by check until the
// decision lands. Plays once each time it is shown (`play` changes);
// shows the finished review with reduced motion.

const MARK = {
  ok: ['check', 'passed'],
  warn: ['alert', 'flagged'],
  hist: ['clock', 'from past records'],
};
const STEP = 380;

export default function DocFlow({ flow, play = 0, className = '' }) {
  const reduce = usePrefersReducedMotion();
  const lines = flow.doc.lines.length;
  const total = lines + flow.out.rows.length + 1;
  const [n, setN] = useState(reduce ? total : 0);

  useEffect(() => {
    if (reduce) { setN(total); return undefined; }
    setN(0);
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setN(i);
      if (i >= total) clearInterval(t);
    }, STEP);
    return () => clearInterval(t);
  }, [play, total, reduce, flow]);

  const shown = Math.max(0, n - lines);
  const done = n >= total;

  return (
    <div className={`ix-flow${done ? ' is-done' : ''} ${className}`}>
      <DocSheet doc={flow.doc} at={n < lines ? n : lines} />
      <div className="ix-flow-bot" aria-hidden="true">
        <span className="ix-flow-wire"><i /></span>
        <b>{flow.bot}</b>
      </div>
      <div className="ix-out">
        <p className="ix-out-h"><b>{flow.out.title}</b><span>{flow.out.tag}</span></p>
        <ul>
          {flow.out.rows.map((r, i) => (
            <li key={r.k + i} className={`${r.dec ? `is-dec d-${r.dec}` : ''}${i < shown ? ' is-on' : ''}`}>
              <span className="ix-out-k">{r.k}</span>
              <span className="ix-out-v">
                {r.v}
                {r.mark && (
                  <i className={`m-${r.mark}`}>
                    <Icon name={MARK[r.mark][0]} />
                    <span className="sr-only">{MARK[r.mark][1]}</span>
                  </i>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="ix-out-foot">{flow.out.foot.map((f) => <span key={f}>{f}</span>)}</p>
      </div>
    </div>
  );
}
