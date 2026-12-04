import React from 'react';
import Icon from '../home/Icon';
import { Html } from './parts';

// "What is sales and estimating automation?": the one photo on the page
// (an estimator over a drawing, the quote spreadsheet beside him), the Star
// team's definition, and their six takeaways as a short checklist.
export default function EsAnswer({ answer }) {
  return (
    <section className="sec es-answer" id="what">
      <div className="wrap es-answer-grid">
        <figure className="es-answer-media">
          <img
            src="/team/img/sales-estimating-hero.webp"
            alt="An estimator marking up an engineering drawing beside a machined steel ring, with a quote spreadsheet open on the monitor behind"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <svg className="es-answer-dim" viewBox="0 0 200 40" aria-hidden="true">
            <path d="M6 20h188M6 10v20M194 10v20" />
            <circle cx="100" cy="20" r="3" />
          </svg>
        </figure>
        <div className="es-answer-copy">
          <h2>{answer.heading}</h2>
          <Html className="es-answer-p" html={answer.html} />
          <ul className="es-takeaways">
            {answer.takeaways.map((t) => <li key={t}><Icon name="check" />{t}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
