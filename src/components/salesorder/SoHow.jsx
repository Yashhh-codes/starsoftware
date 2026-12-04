import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import AutoplayToggle, { LiveNote } from '../AutoplayToggle';
import { useAutoSteps } from '../../hooks/useAutoSteps';
import { Head } from './parts';

// How AI order entry works: the Star team's five steps as a pipeline. Pick
// a step and the panel below shows that one step, drawn, with its line of
// text and a link down to the section that covers it in depth. It plays
// through the steps by itself and starts again after the last (see
// useAutoSteps); a line fills from the current step to the next.

const STEP_MS = 4000;

function Scene({ i }) {
  if (i === 0) {
    return (
      <div className="so-scn so-scn-cap">
        {['PDF', 'XLS', 'DOC', 'SCAN', 'EMAIL'].map((f, k) => <i key={f} style={{ '--k': k }}>{f}</i>)}
        <span className="so-scn-tray"><Icon name="mail" />orders@</span>
      </div>
    );
  }
  if (i === 1) {
    return (
      <div className="so-scn so-scn-map">
        <p><code>BRKT-7741 REV D</code><Icon name="right" /><b>7741-B · Rev D</b></p>
        <p><code>HEX BOLT 1/2-13 X 2 ZP</code><Icon name="right" /><b>HB-1213-200-Z</b></p>
      </div>
    );
  }
  if (i === 2) {
    return (
      <ul className="so-scn so-scn-val">
        {[['Price', 1], ['Qty · UOM', 1], ['Stock · lead time', 1], ['Credit', 1]].map(([l], k) => (
          <li key={l} style={{ '--k': k }}><Icon name="check" />{l}</li>
        ))}
      </ul>
    );
  }
  if (i === 3) {
    return (
      <div className="so-scn so-scn-so">
        <p className="is-ok"><Icon name="check" /><b>SO-55902</b><span>ERP</span></p>
        <p className="is-warn"><Icon name="alert" /><b>1 line held</b><span>reason shown</span></p>
      </div>
    );
  }
  return (
    <div className="so-scn so-scn-ack">
      <p><Icon name="mail" /><b>Acknowledgement</b><span>promise dates</span></p>
      <p><Icon name="pulse" /><b>CRM deal</b><span>updated</span></p>
    </div>
  );
}

export default function SoHow({ how }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const refs = useRef([]);
  const play = useAutoSteps(ref, { count: how.steps.length, setAt });
  const pick = (i) => play.pick(i, `Step ${i + 1} of ${how.steps.length}: ${how.steps[i].title}. ${how.steps[i].text}`);
  const s = how.steps[at];
  const key = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (at + d + how.steps.length) % how.steps.length;
    pick(n);
    refs.current[n]?.focus();
  };

  return (
    <section className="sec so-how" id="how-it-works" ref={ref} data-auto={play.running ? 'run' : 'hold'} {...play.focusProps}>
      <div className="wrap">
        <Head kicker={how.eyebrow} heading={how.heading} lede={how.lede} />
        <div className="so-how-stage" {...play.hoverProps}>
          <div className="so-pipe" role="tablist" aria-label="The five steps" onKeyDown={key}>
            {how.steps.map((st, i) => (
              <button
                key={st.title}
                ref={(el) => { refs.current[i] = el; }}
                type="button"
                role="tab"
                id={`so-how-t${i}`}
                aria-selected={i === at}
                aria-controls="so-how-p"
                tabIndex={i === at ? 0 : -1}
                className={i < at ? 'is-past' : undefined}
                onClick={() => pick(i)}
              >
                <span className="so-pipe-no">{i + 1}</span>
                <b>{st.title}</b>
                {play.auto && i === at && (
                  <span className="so-prog" aria-hidden="true"><i style={{ '--dur': `${STEP_MS}ms` }} onAnimationEnd={play.onProgressEnd} /></span>
                )}
              </button>
            ))}
          </div>
          <div className="so-pipe-panel" id="so-how-p" role="tabpanel" aria-labelledby={`so-how-t${at}`}>
            <div className="so-pipe-copy" key={at}>
              <p className="so-pipe-step">Step {at + 1} of {how.steps.length}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.href !== '#how-it-works' && <a className="so-link" href={s.href}>See this step in detail<Icon name="arr" /></a>}
            </div>
            <div className="so-pipe-scene" key={`v${at}`} aria-hidden="true"><Scene i={at} /></div>
          </div>
        </div>
        {play.auto && <AutoplayToggle className="so-auto" stopped={play.stopped} onToggle={play.toggle} />}
        <LiveNote text={play.said} />
      </div>
    </section>
  );
}
