import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';

// The close: "Send us 20 of last month's RFQs" on a light card, the button to
// the contact form, and what the pilot hands back drawn as the report it
// is, each line ticked. The related pages underneath.
export default function EsPilot({ pilot }) {
  return (
    <section className="sec es-pilot" id="pilot">
      <div className="wrap">
        <div className="es-pilot-card">
          <div className="es-pilot-copy">
            <h2>{pilot.heading}</h2>
            <p>{pilot.text}</p>
            <a className="btn btn-primary btn-lg es-pilot-btn" href={pilot.cta[1]}>{pilot.cta[0]}</a>
          </div>
          <div className="es-report">
            <div className="es-report-top" aria-hidden="true"><i /><i /><i /></div>
            <ul>
              {pilot.items.map((x) => <li key={x}><span aria-hidden="true"><Icon name="check" /></span>{x}</li>)}
            </ul>
          </div>
        </div>
        <p className="es-related">
          <span>{pilot.relatedLabel}</span>
          {pilot.related.map(([label, to]) => <Link key={to} to={to}>{label}<Icon name="arr" /></Link>)}
        </p>
      </div>
    </section>
  );
}
