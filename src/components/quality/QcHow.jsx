import React, { useRef } from 'react';
import Icon from '../home/Icon';
import AutoplayToggle, { LiveNote } from '../AutoplayToggle';
import { useAutoSteps } from '../../hooks/useAutoSteps';
import keepInPlace from '../../utils/keepInPlace';
import { Head, useTabs } from './parts';

// Five steps from inbox to ERP decision. The steps run across as a rail;
// the chosen one shows its words beside a drawing of that step: the
// sources coming in, fields read with their confidence, the 3-way check,
// the three outcomes, and the record posted and archived. It plays
// through the steps by itself and starts again after the last (see
// useAutoSteps); the active step's underline fills while it shows.

const STEP_MS = 4000;

function Capture() {
  return (
    <div className="qc-hv qc-hv-cap">
      <ul>{['Email', 'Scanner', 'Supplier portal', 'SFTP', 'EDI/XML', 'Upload'].map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}</ul>
      <span className="qc-hv-pipe" />
      <div className="qc-hv-split">
        <span className="qc-hv-doc is-big">40 pp</span>
        <span className="qc-hv-arr"><Icon name="right" /></span>
        <span className="qc-hv-docs">{['Heat A', 'Heat B', 'Heat C'].map((h, i) => <span key={h} className="qc-hv-doc" style={{ '--i': i }}>{h}</span>)}</span>
      </div>
    </div>
  );
}

function Extract() {
  const f = [['Heat', 'K71542', 99], ['Grade', 'A36', 98], ['C', '0.21', 97], ['Yield', '34.1 ksi', 96], ['Revision', 'A36-19', 86]];
  return (
    <ul className="qc-hv qc-hv-ext">
      {f.map(([k, v, c], i) => (
        <li key={k} className={c < 90 ? 'is-low' : undefined} style={{ '--i': i, '--c': `${c}%` }}>
          <span>{k}</span><b>{v}</b><em><i /></em><small>{c}%</small>
        </li>
      ))}
    </ul>
  );
}

function Verify() {
  return (
    <div className="qc-hv qc-hv-ver">
      <span className="qc-hv-doc is-cert">Certificate</span>
      <ul>{['PO', 'ASTM / ASME / API / USP', "Customer's spec"].map((s, i) => <li key={s} style={{ '--i': i }}><i><Icon name="check" /></i>{s}</li>)}</ul>
    </div>
  );
}

function Decide() {
  return (
    <ul className="qc-hv qc-hv-dec">
      <li className="is-ok"><b>Pass</b><Icon name="right" /><span>release</span></li>
      <li className="is-bad"><b>Fail</b><Icon name="right" /><span>hold receipt</span></li>
      <li className="is-warn"><b>&lt;90%</b><Icon name="right" /><span>human review</span></li>
    </ul>
  );
}

function Integrate() {
  return (
    <div className="qc-hv qc-hv-int">
      <div className="qc-hv-erp"><b>ERP · INVEX QDS</b><span>Heat K71542</span><span>Receipt · inventory</span></div>
      <div className="qc-hv-arch"><b>Archive</b>{['created', 'verified', 'approved'].map((s, i) => <span key={s} style={{ '--i': i }}><Icon name="clock" />{s}</span>)}</div>
    </div>
  );
}

const VIS = [Capture, Extract, Verify, Decide, Integrate];

export default function QcHow({ how }) {
  const ref = useRef(null);
  const t = useTabs(how.steps.length, 'qc-how');
  const play = useAutoSteps(ref, { count: how.steps.length, setAt: t.setOn });
  const pick = (i) => play.pick(i, `Step ${i + 1} of ${how.steps.length}: ${how.steps[i][0]}. ${how.steps[i][1]}`);
  const [name, text] = how.steps[t.on];
  const Vis = VIS[t.on];
  return (
    <section className="sec qc-how" id="how" ref={ref} data-auto={play.running ? 'run' : 'hold'} {...play.focusProps}>
      <div className="wrap">
        <Head kicker={how.kicker} heading={how.heading} />
        <div className="qc-how-stage" {...play.hoverProps}>
          <div className="qc-how-rail" role="tablist" aria-label="Steps">
            {how.steps.map(([n], i) => (
              <button key={n} {...t.tab(i)} onClick={(e) => { keepInPlace(e.currentTarget); pick(i); }} className={i < t.on ? 'is-done' : undefined}>
                <i>{i + 1}</i><span>{n}</span>
                {play.auto && i === t.on && (
                  <b className="qc-prog" aria-hidden="true"><em style={{ '--dur': `${STEP_MS}ms` }} onAnimationEnd={play.onProgressEnd} /></b>
                )}
              </button>
            ))}
          </div>
          <div className="qc-how-panel" {...t.panel} key={t.on}>
            <div className="qc-how-copy">
              <p className="qc-how-n">{String(t.on + 1).padStart(2, '0')} / 05</p>
              <h3>{name}</h3>
              <p>{text}</p>
              <div className="qc-how-nav">
                <button type="button" className="qc-round" onClick={() => pick(Math.max(0, t.on - 1))} disabled={t.on === 0} aria-label="Previous step"><Icon name="left" /></button>
                <button type="button" className="qc-round" onClick={() => pick(Math.min(how.steps.length - 1, t.on + 1))} disabled={t.on === how.steps.length - 1} aria-label="Next step"><Icon name="right" /></button>
              </div>
            </div>
            <div className="qc-how-vis" aria-hidden="true"><Vis /></div>
          </div>
        </div>
        {play.auto && <AutoplayToggle className="qc-auto" stopped={play.stopped} onToggle={play.toggle} />}
        <LiveNote text={play.said} />
      </div>
    </section>
  );
}
