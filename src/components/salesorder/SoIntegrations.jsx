import React, { useRef } from 'react';
import Icon from '../home/Icon';
import { useFinalLoop } from './ssr';
import { Head, Html } from './parts';

// Integrations as a hub. The Star order bot sits in the middle with the
// Star team's validated order; the ERPs they list sit on the rim, with
// their logos where the site has them. The order posts to each ERP in
// turn: its spoke lights up and the ERP gets a tick. Beside it, the three
// ways Star connects (from the Star team's answer) and the CRM and inbox
// systems; below, the customers, by logo where the site has one.

const ring = (i, n) => {
  const a = (-90 + (360 / n) * i) * (Math.PI / 180);
  return { x: 50 + 38 * Math.cos(a), y: 50 + 37 * Math.sin(a) };
};

function Logo({ t }) {
  return (
    <span className="so-hub-logo">
      {t.logo ? <img src={t.logo} alt={t.alt} loading="lazy" /> : <b>{t.name}</b>}
    </span>
  );
}

export default function SoIntegrations({ integrations }) {
  const ref = useRef(null);
  const { anim, groups } = integrations;
  const erps = groups[0].tiles.filter((t) => !t.more);
  const more = groups[0].tiles.find((t) => t.more);
  const [n] = useFinalLoop(ref, erps.length * 2, { gap: 700, hold: 3400 });
  const now = Math.floor((n - 1) / 2);
  const posted = (i) => i < now || (i === now && n % 2 === 0);
  const spots = erps.map((_, i) => ring(i, erps.length));

  return (
    <section className="sec so-int" id="integrations">
      <div className="wrap">
        <Head kicker={integrations.eyebrow} heading={integrations.heading} lede={integrations.lede} />
        <div className="so-int-grid">
          <figure ref={ref} className="so-hub" role="group" aria-label={anim.label}>
            <svg className="so-hub-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {spots.map(({ x, y }, i) => (
                <line key={erps[i].name} x1="50" y1="50" x2={x} y2={y} className={i === now ? 'is-now' : posted(i) ? 'is-posted' : undefined} />
              ))}
            </svg>
            <div className="so-hub-core">
              <img src="/home/img/favicon-star.png" alt="" width="30" height="30" />
              <b>{integrations.hub[0]}</b>
              <small>{integrations.hub[1]}</small>
            </div>
            <ul className="so-hub-nodes">
              {erps.map((t, i) => (
                <li
                  key={t.name}
                  className={`so-hub-node${i === now ? ' is-now' : ''}${posted(i) ? ' is-posted' : ''}`}
                  style={{ '--x': `${spots[i].x}%`, '--y': `${spots[i].y}%` }}
                >
                  <Logo t={t} />
                  {t.logo && <span className="sr-only">{t.name}</span>}
                  <small>{t.sub}</small>
                  <em aria-hidden="true"><Icon name="check" /></em>
                </li>
              ))}
            </ul>
            {more && <p className="so-hub-more">{more.name}: {more.sub}</p>}
          </figure>

          <div className="so-int-side">
            <h3>{integrations.waysTitle}</h3>
            <ul className="so-ways">
              {integrations.ways.map(([icon, title, text]) => (
                <li key={title}><Icon name={icon} /><b>{title}</b><p>{text}</p></li>
              ))}
            </ul>
            <h3>{integrations.crmTitle}</h3>
            <ul className="so-crm-logos">
              {groups[1].tiles.map((t) => (
                <li key={t.name}>
                  <Logo t={t} />
                  {t.logo && <span className="sr-only">{t.name}</span>}
                  <small>{t.sub}</small>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="so-trust">
          <ul aria-label="Customers">
            {integrations.trustLogos.map(([src, name]) => <li key={name}><img src={src} alt={name} loading="lazy" /></li>)}
          </ul>
          <Html html={integrations.trust} />
        </div>
      </div>
    </section>
  );
}
