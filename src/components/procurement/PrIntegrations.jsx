import React from 'react';
import Icon from '../home/Icon';
import { Html } from './parts';

// ERP integrations on a plain dark band: the copy and the three directions
// of integration, beside the supported systems as an open grid of logos.
export default function PrIntegrations({ integrations }) {
  return (
    <section className="sec pr-int" id="integrations">
      <div className="wrap pr-int-grid">
        <div>
          <p className="pr-kicker">{integrations.kicker}</p>
          <h2>{integrations.heading}</h2>
          <p className="pr-lede">{integrations.lede}</p>
          <ul className="pr-int-points">{integrations.points.map((p) => <Html as="li" key={p} html={p} />)}</ul>
          <a className="btn btn-white" href={integrations.cta[1]}>{integrations.cta[0]}<Icon name="arr" /></a>
        </div>
        <ul className="pr-erp-grid" aria-label="Supported ERP systems">
          {integrations.systems.map(([name, note, logo]) => (
            <li key={name}>
              <span className="pr-erp-lg">{logo ? <img src={logo} alt={`${name} logo`} loading="lazy" /> : <b>{name === 'Anything else' ? '</>' : name}</b>}</span>
              <strong>{name}</strong>
              <small>{note}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
