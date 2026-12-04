import React from 'react';
import Icon from '../home/Icon';
import { Head, Tabs } from './parts';

// What sales order automation is. The definition on the left; on the right
// one card with two views: the order book (EDI covers part of it, the rest
// arrives by email and is re-typed) and the Star team's key takeaways.

const FORMATS = ['PDF', 'XLS', 'SCAN', 'EMAIL'];

export default function SoDefine({ define }) {
  return (
    <section className="sec so-def" id="what-is">
      <div className="wrap so-split">
        <div>
          <Head kicker={define.eyebrow} heading={define.heading} />
          <p className="so-lede">{define.paras[0]}</p>
        </div>

        <Tabs id="so-def" className="so-card so-def-card" labels={['The order book', define.takeawaysTitle]}>
          <div className="so-book">
            <div className="so-book-bar" aria-hidden="true">
              <div className="so-book-edi">
                <b>EDI</b>
                <span className="so-book-flow"><i /><i /><i /></span>
                <em><Icon name="check" />ERP</em>
              </div>
              <div className="so-book-mail">
                <span className="so-book-fmts">{FORMATS.map((f) => <i key={f}>{f}</i>)}</span>
                <span className="so-book-key"><Icon name="user" />re-typed</span>
              </div>
            </div>
            <p>{define.paras[1]}</p>
          </div>
          <div className="so-take">
            <h3 className="sr-only">{define.takeawaysTitle}</h3>
            <ol>
              {define.takeaways.map((t, i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>)}
            </ol>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
