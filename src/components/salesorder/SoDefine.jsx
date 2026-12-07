import React, { useRef } from 'react';
import useLoop from '../coa/useLoop';
import { Checks, Head } from './parts';

// What sales order automation is: the definition and the Star team's key
// takeaways, beside why it matters and who it is for; then an example order
// book drawn as a bar. Today only the EDI slice reaches the ERP by itself
// and the rest is typed by hand; with Star the whole bar arrives as orders.

const fmt = (n) => n.toLocaleString('en-US');

function OrderBook({ define }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, 1, { hold: 4200 });
  const { mix } = define;
  const total = mix.reduce((sum, [, , v]) => sum + v, 0);
  const edi = mix.find(([k]) => k === 'EDI')[2];
  const row = (star) =>
    mix.map(([k, name, v], i) => {
      const auto = star || k === 'EDI';
      return (
        <li
          key={k}
          className={`${auto ? 'is-auto' : 'is-hand'}${star ? ' is-star' : ''}`}
          style={{ '--w': v / total, '--d': `${i * 120}ms` }}
          title={`${name}: ${v} a month`}
        >
          <b>{k}</b>
          <small>{v}</small>
        </li>
      );
    });

  return (
    <figure ref={ref} className={`so-mix${n >= 1 ? ' is-on' : ''}`}>
      <div className="so-mix-head">
        <p>{define.mixTitle}</p>
        <ul aria-hidden="true">
          <li className="is-auto">Arrives as an order</li>
          <li className="is-hand">Typed by hand</li>
        </ul>
      </div>
      <div className="so-mix-row">
        <div className="so-mix-lab"><b>Today</b><small>Only EDI reaches the ERP by itself</small></div>
        <ol aria-label={`Today: ${edi} of ${total} purchase orders arrive as orders; the rest are typed by hand`}>{row(false)}</ol>
        <p className="so-mix-end is-hand"><b>{fmt(edi)}</b> of {fmt(total)} automatic</p>
      </div>
      <div className="so-mix-row">
        <div className="so-mix-lab"><b>With Star</b><small>Every channel read and booked</small></div>
        <ol aria-label={`With Star: all ${total} purchase orders arrive as orders`}>{row(true)}</ol>
        <p className="so-mix-end is-auto"><b>{fmt(total)}</b> of {fmt(total)} automatic</p>
      </div>
      <ul className="so-mix-key">
        {mix.map(([k, name]) => <li key={k}><b>{k}</b> {name}</li>)}
      </ul>
      <figcaption>{define.mixNote}</figcaption>
    </figure>
  );
}

export default function SoDefine({ define }) {
  return (
    <section className="sec so-def" id="what-is">
      <div className="wrap">
        <div className="so-def-top">
          <div>
            <Head kicker={define.eyebrow} heading={define.heading} />
            <p className="so-lede">{define.paras[0]}</p>
          </div>
          <aside className="so-def-side">
            <h3>{define.whyTitle}</h3>
            <p>{define.paras[1]}</p>
            <h3>{define.whoTitle}</h3>
            <p>{define.who}</p>
          </aside>
        </div>
        <div className="so-def-take">
          <h3>{define.takeawaysTitle}</h3>
          <Checks items={define.takeaways} />
        </div>
        <OrderBook define={define} />
      </div>
    </section>
  );
}
