import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { Head } from '../industry/parts';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';

// "Data lands where your team already works." The words on the left; on the
// right a hub: STAR AI BOTS in the middle with a spoke out to each ERP the
// page names (their own logos, the name under each), and to "+ API / SFTP /
// email" for the rest. Data runs out along the spokes and each ERP takes a
// tick as its record is posted. On a phone the hub sits on top of the logos
// in two columns. The ticks land once as the hub comes into view; the build
// writes them landed.

const LOGO = {
  SAP: ['/home/img/systems/sap.svg', 512, 254],
  'Oracle NetSuite': ['/home/img/systems/netsuite.png', 219, 80],
  'Oracle Fusion': ['/home/img/systems/oracle.svg', 512, 67],
  'Microsoft Dynamics 365': ['/home/img/systems/dynamics365.svg', 1017, 355],
  Acumatica: ['/home/img/systems/acumatica.svg', 546, 132],
  Sage: ['/home/img/systems/sage.svg', 57, 32],
  'SAP Business One': ['/home/img/systems/sap.svg', 512, 254],
};

// the hub's frame (the spokes are drawn in it) and the ring's radii
const W = 630;
const H = 372;
const RX = 240;
const RY = 132;

export default function SxErps({ s, band = false }) {
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.3, once: true });
  const on = SERVER || reduce || seen;
  const spots = [...s.names, s.more];
  const at = spots.map((_, i) => {
    const a = (-90 + (i * 360) / spots.length) * (Math.PI / 180);
    return { x: W / 2 + RX * Math.cos(a), y: H / 2 + RY * Math.sin(a) };
  });

  return (
    <section className={`sec sx-erps-sec${band ? ' is-band' : ''}`}>
      <div className="wrap sx-erps-grid">
        <Head eyebrow={s.eyebrow} heading={s.heading} lede={s.lede} className="sx-erps-copy" />

        <div className={`sx-hub${on ? ' is-on' : ''}`} ref={ref}>
          <svg className="sx-hub-spokes" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {at.map((p, i) => <line key={i} x1={W / 2} y1={H / 2} x2={p.x} y2={p.y} />)}
          </svg>
          <p className="sx-hub-core" aria-hidden="true"><Icon name="pulse" /><b>STAR AI BOTS</b></p>
          <ul className="sx-hub-list">
            {spots.map((n, i) => {
              const l = LOGO[n];
              const more = i === spots.length - 1;
              return (
                <li
                  key={n}
                  className={more ? 'is-more' : undefined}
                  style={{ '--x': `${(at[i].x / W) * 100}%`, '--y': `${(at[i].y / H) * 100}%`, '--i': i }}
                >
                  <span className="sx-hub-tile">
                    {l ? <img src={l[0]} width={l[1]} height={l[2]} alt="" loading="lazy" decoding="async" /> : <Icon name="layers" />}
                    {!more && <i className="sx-hub-tick" aria-hidden="true"><Icon name="check" /></i>}
                  </span>
                  <span className="sx-hub-name">{n}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
