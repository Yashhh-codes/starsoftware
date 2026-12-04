import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { Head, tabKeys } from './parts';

// From document to done: the five steps as a stepper along a rail. The
// chosen step shows its sentence beside a drawing of that step on the
// page's own examples (the coil mill's packing list, SO 51902, load 4471).
// It walks through the steps by itself while on screen until someone picks
// one; with reduced motion it waits on the first.

function Capture() {
  const from = ['Inbox', 'Scanner', 'Portal', 'SFTP', 'ERP'];
  return (
    <div className="op-v op-v-capture">
      <ul>{from.map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul>
      <span className="op-v-arrow" />
      <div className="op-v-tray">
        {['packing list', 'ASN 856', 'MTR', 'PO'].map((d, i) => <span key={d} style={{ '--i': i }}><Icon name="doc" />{d}</span>)}
      </div>
    </div>
  );
}

function Understand() {
  return (
    <div className="op-v op-v-understand">
      <div className="op-v-doc">
        <b>MTR · 3 heats</b>
        {['2-1-8508', '4B221', 'K71542'].map((h, i) => <span key={h} style={{ '--i': i }}>heat {h}</span>)}
      </div>
      <div className="op-v-map">
        <span>HR PL 1/2 x 96 x 240 A36</span>
        <Icon name="right" />
        <b>PL-A36-0500-96240</b>
      </div>
    </div>
  );
}

function Check() {
  const rows = [['Item', 1], ['Quantity', 0], ['Price', 1], ['Heat', 1], ['Date', 1], ['Credit', 1], ['Spec', 1]];
  return (
    <div className="op-v op-v-check">
      <p>PO 77455 · line 4</p>
      <ul>
        {rows.map(([r, ok], i) => (
          <li key={r} className={ok ? 'ok' : 'warn'} style={{ '--i': i }}>
            {r}<span>{ok ? <Icon name="check" /> : <Icon name="alert" />}</span>
          </li>
        ))}
      </ul>
      <p className="op-v-ex">18 ≠ 20 · exception card</p>
    </div>
  );
}

function Act() {
  const made = [['Pre-receipt', 'RC-88120'], ['Sales order', 'SO 51902'], ['BOL', 'Load 4471'], ['Serials', 'SN-26-0441']];
  return (
    <div className="op-v op-v-act">
      {made.map(([k, v], i) => <div key={k} style={{ '--i': i }}><small>{k}</small><b>{v}</b><Icon name="check" /></div>)}
    </div>
  );
}

function Track() {
  const to = ['ERP', 'TMS', 'MES', 'CRM'];
  return (
    <div className="op-v op-v-track">
      <span className="op-v-hub">Star</span>
      <ul>{to.map((x, i) => <li key={x} className={x === 'TMS' ? 'retry' : undefined} style={{ '--i': i }}>{x}<i>{x === 'TMS' ? '↻ resent' : 'posted'}</i></li>)}</ul>
    </div>
  );
}

const VISUALS = [Capture, Understand, Check, Act, Track];

export default function OpHow({ how }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.4 });
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  const pick = (i) => { setHeld(true); setAt(typeof i === 'function' ? i(at) : i); };
  const key = tabKeys(at, pick, how.steps.length);

  useEffect(() => {
    if (reduce || held || !seen) return undefined;
    const t = setTimeout(() => setAt((v) => (v + 1) % how.steps.length), 4200);
    return () => clearTimeout(t);
  }, [at, reduce, held, seen, how.steps.length]);

  return (
    <section className="sec op-how" id="how" ref={ref}>
      <div className="wrap">
        <Head kicker={how.kicker} heading={how.heading} lede={how.lede} />
        <div className="op-steps" role="tablist" aria-label={how.heading} style={{ '--at': at }}>
          {how.steps.map(([name], i) => (
            <button
              key={name}
              type="button"
              role="tab"
              id={`op-how-t${i}`}
              aria-selected={i === at}
              aria-controls={`op-how-p${i}`}
              tabIndex={i === at ? 0 : -1}
              className={i < at ? 'is-done' : undefined}
              onClick={() => pick(i)}
              onKeyDown={key}
            >
              <span className="op-step-n">{i + 1}</span>{name}
            </button>
          ))}
        </div>
        {how.steps.map(([name, text], i) => {
          const V = VISUALS[i];
          return (
            <div key={name} className="op-step-panel" id={`op-how-p${i}`} role="tabpanel" aria-labelledby={`op-how-t${i}`} hidden={i !== at}>
              <div className="op-step-copy">
                <p className="op-step-k">0{i + 1} / 0{how.steps.length}</p>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              <div className="op-step-vis" aria-hidden="true">{i === at && <V />}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
