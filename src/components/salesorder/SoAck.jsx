import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Checks, Chip, Head, Win } from './parts';

// Order acknowledgements. The Star team's acknowledgement for
// SO-55902 is written line by line: one line ships in full, one splits into
// two dates, one takes an approved substitute; then it goes to the buyer.

// Steps: line 1 (1-2), line 2 (3-5), line 3 (6-7), sent (8).
const LINE_AT = [1, 3, 6];
const TAG_AT = [2, 4, 7];

export default function SoAck({ ack }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 8, { gap: 900, hold: 4400 });
  const { anim } = ack;

  return (
    <section className="sec so-ack" id="acknowledgements">
      <div className="wrap so-split is-rev">
        <div>
          <Head kicker={ack.eyebrow} heading={ack.heading} lede={ack.lede} />
          <Checks items={ack.checks} />
        </div>
        <Win ref={ref} className="so-ack-win" bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
          <ol className="so-ack-lines">
            {anim.lines.map((l, i) => (
              <li key={l.title} className={n >= LINE_AT[i] ? 'is-in' : undefined}>
                <div className="so-ack-row">
                  <span><b>{l.title}</b><small>{l.sub}</small></span>
                  <Chip kind={l.tagKind} className={n >= TAG_AT[i] ? 'is-on' : 'is-wait'}>{l.tag}</Chip>
                </div>
                {l.parts.length > 0 && (
                  <div className={`so-ack-parts${n >= TAG_AT[i] + 1 ? ' is-in' : ''}${l.parts.length === 1 ? ' is-one' : ''}`}>
                    {l.parts.map(([b, t]) => <p key={b}><b>{b}</b> {t}</p>)}
                  </div>
                )}
              </li>
            ))}
          </ol>
          <div className={`so-ack-sent${n >= 8 ? ' is-in' : ''}`}>
            <span><Icon name="mail" /><b>{anim.sent[0]}</b> {anim.sent[1]}</span>
            <Chip kind="ok">{anim.sentPill}</Chip>
          </div>
        </Win>
      </div>
    </section>
  );
}
