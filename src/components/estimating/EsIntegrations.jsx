import React from 'react';
import { Head } from './parts';

// "Works with your ERP and CRM": the flow in one picture. Where requests
// come in on the left, Star in the middle, and the systems of record it
// writes quotes and orders into on the right (the ERPs, then the CRMs).
export default function EsIntegrations({ integrations }) {
  return (
    <section className="sec es-int" id="integrations">
      <div className="wrap">
        <Head kicker={integrations.kicker} heading={integrations.heading} lede={integrations.lede} />
        <div className="es-flow">
          <ul className="es-flow-in">
            {integrations.inputs.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <div className="es-flow-wire" aria-hidden="true"><i /></div>
          <div className="es-flow-core" aria-hidden="true"><span>★</span></div>
          <div className="es-flow-wire is-out" aria-hidden="true"><i /></div>
          <div className="es-flow-out">
            <div>
              <p>ERP</p>
              <ul>{integrations.erp.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <p>CRM</p>
              <ul>{integrations.crm.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
