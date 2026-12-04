import React, { useRef } from 'react';
import Icon from '../home/Icon';
import useLoop from '../coa/useLoop';
import { Chip, Head, Tabs, Win } from './parts';

// Integrations. On the left, the Star team's one validated order posting
// into each ERP in turn; on the right, the systems themselves behind two
// tabs (ERP, CRM and inbox), with the vendors' logos where the site has
// them and the name set in type where it doesn't.

export default function SoIntegrations({ integrations }) {
  const ref = useRef(null);
  const { anim, groups } = integrations;
  const [n] = useLoop(ref, anim.erps.length * 2, { gap: 800, hold: 3400 });
  const now = Math.floor((n - 1) / 2);
  const posted = (i) => (i < now || (i === now && n % 2 === 0));

  return (
    <section className="sec so-int" id="integrations">
      <div className="wrap">
        <Head kicker={integrations.eyebrow} heading={integrations.heading} lede={integrations.lede} />
        <div className="so-split is-top">
          <Win ref={ref} bar={anim.bar} live={anim.live} label={`Animation: ${anim.label}`} caption={anim.caption}>
            <div className="so-hub-src">
              <span><b>{anim.order}</b><small>{anim.orderSub}</small></span>
              <Chip kind="ac">{anim.orderPill}</Chip>
            </div>
            <div className="so-hub-pipe"><i key={now} /></div>
            <ul className="so-erps">
              {anim.erps.map(([name, sub], i) => (
                <li key={name} className={`${i === now ? 'is-now' : ''}${posted(i) ? ' is-posted' : ''}`}>
                  <b>{name}</b>
                  <small>{sub}</small>
                  <Chip kind="ok" className={posted(i) ? 'is-on' : 'is-wait'}>{anim.posted}</Chip>
                </li>
              ))}
            </ul>
          </Win>

          <div>
            <Tabs id="so-int" listClass="is-pill" labels={groups.map((g) => g.title)}>
              {groups.map((g) => (
                <ul key={g.title} className="so-logos">
                  {g.tiles.map((t) => (
                    <li key={t.name} className={t.more ? 'is-more' : undefined}>
                      <span className="so-logo-box">
                        {t.logo ? <img src={t.logo} alt={t.alt} loading="lazy" /> : <span className="so-logo-wm">{t.more ? <Icon name="plus" /> : null}{t.name.replace(/^\+\s*/, '')}</span>}
                      </span>
                      <b className={t.logo ? undefined : 'sr-only'}>{t.name}</b>
                      <small>{t.sub}</small>
                    </li>
                  ))}
                </ul>
              ))}
            </Tabs>
          </div>
        </div>
        <p className="so-trust">{integrations.trust}</p>
      </div>
    </section>
  );
}
