import React, { useRef, useState } from 'react';
import Icon from '../home/Icon';
import AutoplayToggle, { LiveNote } from '../AutoplayToggle';
import { useAutoSteps } from '../../hooks/useAutoSteps';
import { Head, Tabs } from './parts';

// "From RFQ to sent quote in five steps": a numbered rail of the five
// steps; the chosen one shows its words beside a drawing of that step done
// to the hero's own RFQ (the buyer's plate line, its item, its quote).
// It plays through the steps by itself and starts again after the last
// (see useAutoSteps); a line fills from the current step to the next.

const STEP_MS = 4000;

function Stage({ n }) {
  if (n === 0) {
    // capture: sources feed one queue
    return (
      <div className="es-st es-st-cap" aria-hidden="true">
        <div className="es-st-src">
          <span><Icon name="mail" /></span><span><Icon name="doc" /></span><span><Icon name="list" /></span><span><Icon name="upload" /></span>
        </div>
        <svg viewBox="0 0 120 160" preserveAspectRatio="none"><path d="M0 20C60 20 60 80 120 80M0 60C60 60 60 80 120 80M0 100C60 100 60 80 120 80M0 140C60 140 60 80 120 80" /></svg>
        <div className="es-st-queue"><i /><i /><i /></div>
      </div>
    );
  }
  if (n === 1) {
    // understand: one shorthand line split into its parts
    return (
      <div className="es-st es-st-und" aria-hidden="true">
        <p className="es-st-line">10 pcs 1/2 x 48 x 96 A36 PL</p>
        <div className="es-st-fields">
          <span><em>quantity</em>10 pcs</span>
          <span><em>size</em>1/2 x 48 x 96</span>
          <span><em>grade</em>A36</span>
          <span><em>PL</em>Plate</span>
        </div>
      </div>
    );
  }
  if (n === 2) {
    // match: the line to its item, with confidence; an uncertain line flagged
    return (
      <div className="es-st es-st-match" aria-hidden="true">
        <div className="es-st-m"><span>1/2 x 48 x 96 A36 PL</span><Icon name="right" /><b>PL-A36-0500-4896</b><i style={{ '--w': 0.98 }} /><em>98%</em></div>
        <div className="es-st-m is-flag"><span>2x2x1/4 angle galv</span><Icon name="right" /><b>ANG-2X2X025-G</b><i style={{ '--w': 0.7 }} /><em><Icon name="alert" /></em></div>
      </div>
    );
  }
  if (n === 3) {
    // price: the build-up, with the margin floor line
    return (
      <div className="es-st es-st-price" aria-hidden="true">
        <div className="es-st-stack">
          <i className="p1" /><i className="p2" /><i className="p3" /><i className="p4" />
          <hr />
        </div>
        <p><b>Margin 22.4% ✓</b></p>
      </div>
    );
  }
  // review and send: the quote approved, out to ERP, CRM and the customer
  return (
    <div className="es-st es-st-send" aria-hidden="true">
      <div className="es-st-quote"><b>Q-10482</b><i /><i /><i /><strong>$3,358.70</strong><span><Icon name="check" /></span></div>
      <div className="es-st-out"><span>ERP</span><span>CRM</span><span><Icon name="mail" /></span></div>
    </div>
  );
}

export default function EsHow({ how }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const play = useAutoSteps(ref, { count: how.steps.length, setAt });
  const pick = (i) => play.pick(i, `Step ${i + 1} of ${how.steps.length}: ${how.steps[i].title}. ${how.steps[i].text}`);
  const s = how.steps[at];

  return (
    <section className="sec es-how" id="how" ref={ref} data-auto={play.running ? 'run' : 'hold'} {...play.focusProps}>
      <div className="wrap">
        <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />
        <div className="es-how-stage" {...play.hoverProps}>
          <Tabs
            id="es-how"
            label={how.kicker}
            items={how.steps}
            active={at}
            onChange={pick}
            className="es-rail"
            render={(x, i) => (
              <>
                <i className={i < at ? 'is-done' : undefined}>{i < at ? <Icon name="check" /> : i + 1}</i>
                <span>{x.title}</span>
                {play.auto && i === at && (
                  <b className="es-prog" aria-hidden="true"><em style={{ '--dur': `${STEP_MS}ms` }} onAnimationEnd={play.onProgressEnd} /></b>
                )}
              </>
            )}
          />
          <div className="es-panel es-how-panel" role="tabpanel" id="es-how-panel" aria-labelledby={`es-how-tab-${at}`} key={at}>
            <div className="es-how-copy">
              <p className="es-how-n">{String(at + 1).padStart(2, '0')} / {String(how.steps.length).padStart(2, '0')}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="es-how-nav">
                <button type="button" onClick={() => pick(Math.max(0, at - 1))} disabled={at === 0} aria-label="Previous step"><Icon name="left" /></button>
                <button type="button" onClick={() => pick(Math.min(how.steps.length - 1, at + 1))} disabled={at === how.steps.length - 1} aria-label="Next step"><Icon name="right" /></button>
              </div>
            </div>
            <Stage n={at} />
          </div>
        </div>
        {play.auto && <AutoplayToggle className="es-auto" stopped={play.stopped} onToggle={play.toggle} />}
        <LiveNote text={play.said} />
      </div>
    </section>
  );
}
