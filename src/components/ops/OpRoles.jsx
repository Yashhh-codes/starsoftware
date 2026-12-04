import React, { useState } from 'react';
import { Head, tabKeys } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// Who uses it: the six roles as tabs beside a drawn plan of the plant. The
// chosen role's place on the floor lights up (the dock for receiving, the
// line for production, the server room for IT), and one sentence says what
// changes for them.

// Zones on the plan: x, y, width, height (viewBox 640 x 380).
const ZONES = {
  dock: [20, 40, 150, 300],
  line: [190, 40, 250, 130],
  ship: [460, 40, 160, 180],
  office: [190, 180, 120, 160],
  desk: [330, 180, 110, 160],
  erp: [460, 240, 160, 100],
};

function Plan({ on }) {
  const z = (key) => `op-zone${key === on ? ' is-on' : ''}`;
  return (
    <svg className="op-plan" viewBox="0 0 640 380" aria-hidden="true">
      <rect x="8" y="28" width="624" height="324" rx="14" className="op-plan-wall" />
      {/* receiving dock: doors, a truck backing in, pallets */}
      <g className={z('dock')}>
        <rect {...rect(ZONES.dock)} rx="10" />
        {[60, 110, 160].map((y) => <rect key={y} x="10" y={y} width="10" height="34" rx="2" className="op-plan-door" />)}
        <rect x="-60" y="113" width="74" height="30" rx="4" className="op-plan-truck" />
        {[[44, 70], [80, 70], [44, 150], [80, 150], [116, 110], [44, 230], [80, 230]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="26" height="26" rx="3" className="op-plan-item" />)}
      </g>
      {/* production line: machines on a conveyor */}
      <g className={z('line')}>
        <rect {...rect(ZONES.line)} rx="10" />
        <line x1="206" y1="110" x2="424" y2="110" className="op-plan-belt" />
        {[214, 284, 354].map((x) => <rect key={x} x={x} y="76" width="52" height="34" rx="5" className="op-plan-item" />)}
        {[236, 306, 376].map((x) => <circle key={x} cx={x} cy="132" r="9" className="op-plan-coil" />)}
      </g>
      {/* shipping: loads staged at the doors */}
      <g className={z('ship')}>
        <rect {...rect(ZONES.ship)} rx="10" />
        {[60, 110, 160].map((y) => <rect key={y} x="620" y={y} width="10" height="34" rx="2" className="op-plan-door" />)}
        {[[486, 66], [530, 66], [486, 116], [530, 116], [486, 166], [530, 166]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="34" height="30" rx="3" className="op-plan-item" />)}
      </g>
      {/* operations office: one desk with a wall of screens */}
      <g className={z('office')}>
        <rect {...rect(ZONES.office)} rx="10" />
        <rect x="210" y="200" width="80" height="12" rx="3" className="op-plan-item" />
        <rect x="222" y="250" width="56" height="34" rx="4" className="op-plan-item" />
        <circle cx="250" cy="304" r="10" className="op-plan-coil" />
      </g>
      {/* customer service: desks with headsets */}
      <g className={z('desk')}>
        <rect {...rect(ZONES.desk)} rx="10" />
        {[[346, 204], [392, 204], [346, 270], [392, 270]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width="36" height="40" rx="4" className="op-plan-item" />)}
      </g>
      {/* ERP / IT: the server rack */}
      <g className={z('erp')}>
        <rect {...rect(ZONES.erp)} rx="10" />
        {[480, 520, 560].map((x) => <rect key={x} x={x} y="254" width="30" height="52" rx="3" className="op-plan-item" />)}
        {[480, 520, 560].map((x) => <line key={x} x1={x + 6} y1="272" x2={x + 24} y2="272" className="op-plan-led" />)}
      </g>
      {/* zone names */}
      {Object.entries(LABELS).map(([k, t]) => (
        <text key={k} x={ZONES[k][0] + 12} y={ZONES[k][1] + ZONES[k][3] - 12} className={`op-plan-name${k === on ? ' is-on' : ''}`}>{t}</text>
      ))}
      {/* the pin over the chosen zone */}
      {on && (
        <g className="op-plan-pin" transform={`translate(${ZONES[on][0] + ZONES[on][2] - 18} ${ZONES[on][1] + 18})`}>
          <circle r="14" className="op-plan-ring" />
          <circle r="6" />
        </g>
      )}
    </svg>
  );
}

const LABELS = { dock: 'RECEIVING', line: 'PRODUCTION', ship: 'SHIPPING', office: 'OPS OFFICE', desk: 'ORDERS', erp: 'ERP / IT' };

const rect = ([x, y, width, height]) => ({ x, y, width, height });

export default function OpRoles({ roles }) {
  const [at, setAt] = useState(0);
  const r = roles.items[at];
  const key = tabKeys(at, setAt, roles.items.length);

  return (
    <section className="sec op-roles" id="roles">
      <div className="wrap op-roles-grid">
        <div>
          <Head kicker={roles.kicker} heading={roles.heading} />
          <div className="op-roles-tabs" role="tablist" aria-label={roles.heading}>
            {roles.items.map((x, i) => (
              <button
                key={x.ic}
                type="button"
                role="tab"
                id={`op-role-${x.ic}`}
                aria-selected={i === at}
                aria-controls={`op-role-panel-${x.ic}`}
                tabIndex={i === at ? 0 : -1}
                style={{ '--i': i }}
                onClick={(e) => { keepInPlace(e.currentTarget); setAt(i); }}
                onKeyDown={key}
              >
                <span className="op-role-ic">{x.ic}</span>{x.title}
              </button>
            ))}
          </div>
        </div>
        <div className="op-roles-view" style={{ '--at': at }}>
          <Plan on={r.zone} />
          {roles.items.map((x, i) => (
            <div key={x.ic} className="op-role-card" id={`op-role-panel-${x.ic}`} role="tabpanel" aria-labelledby={`op-role-${x.ic}`} hidden={i !== at}>
              <span className="op-role-ic">{x.ic}</span>
              <p>{x.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
