import React from 'react';
import Icon from '../home/Icon';

// The quick answer: the definition on the left; on the right the short
// answer as a clipped work order, its four takeaways as the order's lines,
// each with the area it belongs to (receiving, orders, shipping, reports).
const AREA_ICONS = ['upload', 'list', 'doc', 'chat'];

export default function OpWhat({ what }) {
  return (
    <section className="sec op-what" id="what">
      <div className="wrap op-what-grid">
        <div>
          <p className="op-kicker">{what.kicker}</p>
          <h2>{what.heading}</h2>
          {what.paras.map((p) => <p key={p} className="op-lede">{p}</p>)}
          <p className="op-what-best"><b>{what.bestLabel}</b> {what.best}</p>
        </div>
        <div className="op-order">
          <div className="op-order-clip" aria-hidden="true" />
          <p className="op-order-p"><b>{what.answerLabel}</b> {what.answer}</p>
          <ul className="op-order-lines">
            {what.takeaways.map((t, i) => (
              <li key={t}><span><Icon name={AREA_ICONS[i]} /></span>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
