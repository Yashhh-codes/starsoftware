import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Head, tabKeys } from './parts';

// The six problems, as the words teams actually say: the quotes are the
// tabs, and the chosen one opens as a support ticket (what goes wrong
// today), closed by its resolution (how the bots solve it) and the gain.

export default function OpProblems({ problems }) {
  const [at, setAt] = useState(0);
  const key = tabKeys(at, setAt, problems.items.length);
  return (
    <section className="sec op-problems" id="problems">
      <div className="wrap">
        <Head kicker={problems.kicker} heading={problems.heading} lede={problems.lede} />
        <div className="op-pr">
          <div className="op-pr-quotes" role="tablist" aria-label={problems.kicker}>
            {problems.items.map((p, i) => (
              <button
                key={p.title}
                type="button"
                role="tab"
                id={`op-pr-t${i}`}
                aria-selected={i === at}
                aria-controls={`op-pr-p${i}`}
                tabIndex={i === at ? 0 : -1}
                onClick={() => setAt(i)}
                onKeyDown={key}
              >
                <span className="op-pr-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {p.q}
              </button>
            ))}
          </div>
          {problems.items.map((p, i) => (
            <article key={p.title} className="op-ticket" id={`op-pr-p${i}`} role="tabpanel" aria-labelledby={`op-pr-t${i}`} hidden={i !== at}>
              <div className="op-ticket-top" aria-hidden="true">
                <span className="op-ticket-id">#{String(i + 1).padStart(2, '0')}</span>
                <span className="op-ticket-open"><i />Open</span>
              </div>
              <h3>{p.title}</h3>
              <p className="op-ticket-p">{p.text}</p>
              <div className="op-ticket-fix">
                <span className="op-ticket-ic"><Icon name="check" /></span>
                <p><b>{problems.fixLabel}</b> {p.fix}</p>
              </div>
              <p className="op-ticket-gain"><Icon name="pulse" />{p.gain}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
