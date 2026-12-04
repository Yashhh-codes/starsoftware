import React from 'react';
import Icon from '../home/Icon';

// Integrations as a two-way exchange: what Star reads from the ERP comes
// in on the left, what it writes goes out on the right, either side of
// the supported systems. The direction arrows carry the Star team's two
// points ("Reads" and "Writes").
export default function ObIntegrations({ integrations }) {
  const [reads, writes] = integrations.points;
  return (
    <section className="sec ob-int" id="integrations">
      <div className="wrap">
        <div className="ob-int-copy">
          <p className="ob-kicker">{integrations.kicker}</p>
          <h2>{integrations.heading}</h2>
          <p className="ob-lede">{integrations.lede}</p>
        </div>
        <div className="ob-sync">
          <p className="ob-dir is-in"><span><Icon name="left" /></span><b>{reads[0]}</b> {reads[1]}</p>
          <ul className="ob-erps" aria-label={integrations.label}>
            {integrations.systems.map(([name, note, logo]) => (
              <li key={name}>
                <span className="ob-erp-lg">{logo ? <img src={logo} alt={`${name} logo`} loading="lazy" /> : <b>{name === 'Anything else' ? '</>' : name}</b>}</span>
                <strong>{name}</strong>
                <small>{note}</small>
              </li>
            ))}
          </ul>
          <p className="ob-dir is-out"><span><Icon name="right" /></span><b>{writes[0]}</b> {writes[1]}</p>
        </div>
      </div>
    </section>
  );
}
