import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Head, Pill, useTabs } from './parts';

// Customer-facing quality, outbound or inbound. Each side shows its words
// beside a drawing of the flow: the cert pack being built step by step as
// the order ships, or the complaint being traced to its heat and answered.

function Flow({ steps }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, steps.length, { gap: 750, hold: 2800 });
  return (
    <ol className="qc-cu-flow" ref={ref}>
      {steps.map((s, i) => (
        <li key={s} className={i < n ? 'is-in' : undefined}><i>{i < n ? <Icon name="check" /> : i + 1}</i>{s}</li>
      ))}
    </ol>
  );
}

function Trace({ lines }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, lines.length, { gap: 1000, hold: 3200 });
  return (
    <ol className="qc-cu-trace" ref={ref}>
      {lines.map((parts, i) => (
        <li key={i} className={`${i < n ? 'is-in' : ''} is-${parts[0][1] || 'n'}`}>
          {parts.map(([t]) => t).join('')}
        </li>
      ))}
    </ol>
  );
}

export default function QcCustomer({ customer }) {
  const t = useTabs(customer.items.length, 'qc-cu');
  const it = customer.items[t.on];
  return (
    <section className="sec qc-cu" id="customer">
      <div className="wrap">
        <Head kicker={customer.kicker} heading={customer.heading} />
        <p className="qc-cu-sub"><b>{customer.sub}</b></p>
        <p className="qc-lede">{customer.lede}</p>
        <div className="qc-seg qc-cu-tabs" role="tablist" aria-label={customer.kicker}>
          {customer.items.map((x, i) => <button key={x.level} {...t.tab(i)}>{x.level}</button>)}
        </div>
        <div className="qc-cu-panel" {...t.panel} key={t.on}>
          <article className="qc-case">
            <Pill tone={it.tone}>{it.level}</Pill>
            <h3>{it.title}</h3>
            <dl>
              {it.pairs.map(([dt, dd], i) => (
                <div key={dt} className={i === 0 ? 'is-problem' : 'is-bot'}><dt>{dt}</dt><dd>{dd}</dd></div>
              ))}
            </dl>
          </article>
          <div className="qc-cu-vis">
            {it.flow ? <Flow steps={it.flow} /> : <Trace lines={it.mini} />}
            <p className="qc-num"><span aria-hidden="true" />{it.num}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
