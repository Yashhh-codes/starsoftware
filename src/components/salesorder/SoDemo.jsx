import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { ctaHref } from './SoHero';

// The closing offer. On the left, the Star team's heading and offer, the
// three steps it describes and the two calls to action. On the right, the
// offer itself as an example run: ten POs in their own formats are read one
// by one, and a sales order appears for each (one held for price), ending
// with the totals.

// Steps: the ten POs in turn (1-10), the totals (11).
export default function SoDemo({ demo }) {
  const ref = useRef(null);
  const [n] = useLoop(ref, demo.pos.length + 1, { gap: 520, hold: 4800 });
  const [primary, secondary] = demo.ctas;

  return (
    <section className="sec so-demo" id="demo">
      <div className="wrap so-cta">
        <div className="so-cta-copy">
          <h2>{demo.heading}</h2>
          <p>{demo.text}</p>
          <ol className="so-cta-steps">
            {demo.steps.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}
          </ol>
          <div className="so-cta-btns" id="sample">
            <Link className="is-primary" to={ctaHref(primary[1])}>{primary[0].replace(/\s*→$/, '')}<Icon name="arr" /></Link>
            <Link className="is-ghost" to={ctaHref(secondary[1])}>{secondary[0]}</Link>
          </div>
        </div>

        <figure ref={ref} className="so-run" role="group" aria-label={`${demo.inTitle} become ${demo.outTitle}: ${demo.summary.join(', ')}.`}>
          <div className="so-run-cols" aria-hidden="true">
            <div>
              <p className="so-run-k">{demo.inTitle}</p>
              <ul className="so-run-pos">
                {demo.pos.map(([fmt, who], i) => (
                  <li key={who} className={n > i ? 'is-done' : undefined}>
                    <i>{fmt}</i>
                    <small>{who}</small>
                    <em><Icon name="check" /></em>
                  </li>
                ))}
              </ul>
            </div>
            <div className="so-run-mid"><span><img src="/home/img/logo-star-white.png" alt="" /></span></div>
            <div>
              <p className="so-run-k">{demo.outTitle}</p>
              <ol className="so-run-sos">
                {demo.pos.map(([, who, so, detail], i) => {
                  const held = i === demo.held;
                  return (
                    <li key={so} className={`${n > i ? 'is-in' : ''}${held ? ' is-held' : ''}`}>
                      <b>{so} <span>· {who}</span></b>
                      <em>{held ? detail : 'Booked'}</em>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <p className={`so-run-sum${n > demo.pos.length ? ' is-in' : ''}`}>
            {demo.summary.map((t) => <span key={t}>{t}</span>)}
          </p>
          <figcaption>{demo.note}</figcaption>
        </figure>
      </div>
    </section>
  );
}
