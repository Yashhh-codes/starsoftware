import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head, useTabs } from './parts';

// Cash application by industry: the four industries as tabs, one wide
// photo panel at a time with how that industry gets paid; then the two
// further industries as short links.
const PHOTOS = [
  ['ca-ind-steel', 'A slitting line cutting a steel coil into strips at a service center'],
  ['ca-ind-mfg', 'Hot billets on a conveyor in a steel forging plant'],
  ['ca-ind-pharma', 'A technician inspecting cartons on a pharmaceutical packaging line'],
  ['ca-ind-dist', 'A contractor collecting an order at a wholesale supply counter'],
];

// "Cash application for steel service centers" -> "Steel service centers"
const tabName = (title) => {
  const s = title.replace(/^Cash application for\s+/i, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export default function CaIndustries({ industries }) {
  const t = useTabs(industries.items.length, 'ca-ind');
  const it = industries.items[t.on];
  const [photo, alt] = PHOTOS[t.on] || [];
  return (
    <section className="sec ca-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} lede={industries.lede} />
        <div className="ca-ind-tabs ca-chips" role="tablist" aria-label={industries.heading}>
          {industries.items.map((x, i) => <button key={x.title} {...t.tab(i)}>{tabName(x.title)}</button>)}
        </div>
        <article className="ca-ind-item" {...t.panel} key={t.on}>
          {photo && <img src={`/cashapp/img/${photo}.webp`} alt={alt} width="1088" height="608" loading="lazy" />}
          <div>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            <Link className="ca-more" to={it.link[1]}>{it.link[0].replace(/\s*→$/, '')}<Icon name="arr" /></Link>
          </div>
        </article>
        <div className="ca-ind-more">
          {industries.more.map((m) => (
            <Link key={m.title} to={m.href}>
              <b>{m.title}</b>
              <span>{m.text}</span>
              <em>{m.more.replace(/\s*→$/, '')}<Icon name="arr" /></em>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
