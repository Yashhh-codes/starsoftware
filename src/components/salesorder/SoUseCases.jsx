import React from 'react';
import Icon from '../home/Icon';
import { Html, Tabs } from './parts';

// Under the distributor and metals examples: two views behind tabs, what
// the bot handles (the Star team's list) and their six use cases, so only
// one block of text shows at a time.
export default function SoUseCases({ id, checksLabel, checks, title, cases }) {
  return (
    <Tabs id={id} className="so-uc" listClass="is-line" labels={[checksLabel, title]}>
      <ul className="so-uc-checks">
        {checks.map((c) => <li key={c}><Icon name="check" />{c}</li>)}
      </ul>
      <div>
        <h3 className="sr-only">{title}</h3>
        <ol className="so-uc-cases">
          {cases.map((c, i) => (
            <li key={c.title}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h4>{c.title}</h4>
              <Html html={c.text} />
            </li>
          ))}
        </ol>
      </div>
    </Tabs>
  );
}
