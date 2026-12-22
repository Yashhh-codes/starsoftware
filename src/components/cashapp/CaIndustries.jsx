import React, { useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head } from './parts';
import keepInPlace from '../../utils/keepInPlace';

// Cash application by industry, as an expanding photo gallery: the four
// industries stand side by side as tall photo panels; the open one widens to
// show its photo with how that industry pays (channels, what gets coded,
// where it posts; every item taken from the Star team's paragraph) and the
// full paragraph beside it, the others fold to a narrow strip with their
// name. On phones the strips stack and the open one unfolds in place. The
// two further industries follow as link cards. Every panel's text stays in
// the page.
const PHOTOS = [
  ['ca-ind-steel', 'A slitting line cutting a steel coil into strips at a service center'],
  ['ca-ind-mfg', 'Hot billets on a conveyor in a steel forging plant'],
  ['ca-ind-pharma', 'A technician inspecting cartons on a pharmaceutical packaging line'],
  ['ca-ind-dist', 'A contractor collecting an order at a wholesale supply counter'],
];

// How each industry pays, in the words of its own paragraph.
const PROFILES = [
  [
    ['Paid through', ['Lockbox', 'ACH CTX', 'Emailed remittances']],
    ['Differences coded', ['Weight', 'Surcharge', 'Drop or remnant']],
    ['Posts to', ['Stratix', 'eSTELPLAN', 'INVEX']],
  ],
  [
    ['Paid through', ['Wires', 'EDI 820']],
    ['Netted from payments', ['Retainage', 'Progress-billing holdbacks', 'Price-escalation adjustments']],
    ['Posts to', ['SAP', 'Epicor', 'Infor', 'Dynamics 365']],
  ],
  [
    ['Paid by', ['McKesson', 'Cencora', 'Cardinal Health']],
    ['Deductions', ['Chargebacks', 'Rebates', 'GPO fees', 'Returns']],
    ['Checked against', ['EDI 844', 'EDI 849', 'WAC', 'Contract price']],
  ],
  [
    ['Paid through', ['AP portals', 'Autopay', 'Lockbox', 'Emailed remittances']],
    ['Deductions coded', ['Rebate', 'Return', 'Freight', 'Pricing']],
    ['Posts to', ['Epicor Prophet 21', 'Eclipse', 'Infor CloudSuite Distribution', 'NetSuite']],
  ],
];

// "Cash application for steel service centers" -> "Steel service centers"
const tabName = (title) => {
  const s = title.replace(/^Cash application for\s+/i, '');
  return s.charAt(0).toUpperCase() + s.slice(1);
};

const pad = (n) => String(n).padStart(2, '0');

export default function CaIndustries({ industries }) {
  const [on, setOn] = useState(0);
  const n = industries.items.length;
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.2, once: true });
  const shown = SERVER || reduce || seen;
  return (
    <section className="sec ca-ind" id="industries">
      <div className="wrap">
        <Head kicker={industries.kicker} heading={industries.heading} lede={industries.lede} />
        <div className={`ca-ix${shown ? ' is-in' : ''}`} style={{ '--n': n }} ref={ref}>
          {industries.items.map((it, i) => {
            const [photo, alt] = PHOTOS[i] || [];
            const open = i === on;
            return (
              <article key={it.title} className={`ca-ix-p${open ? ' is-on' : ''}`} style={{ '--i': i }}>
                <button
                  type="button"
                  className="ca-ix-face"
                  aria-expanded={open}
                  aria-controls={`ca-ix-${i}`}
                  onClick={(e) => { keepInPlace(e.currentTarget); setOn(i); }}
                >
                  {photo && <img src={`/cashapp/img/${photo}.webp`} alt="" width="1088" height="608" loading="lazy" />}
                  <span className="ca-ix-num">{pad(i + 1)}</span>
                  <span className="ca-ix-name">{tabName(it.title)}</span>
                  <span className="ca-ix-plus" aria-hidden="true"><Icon name="plus" /></span>
                </button>
                <div className="ca-ix-in" id={`ca-ix-${i}`}>
                  <figure className="ca-ix-fig">
                    {photo && <img src={`/cashapp/img/${photo}.webp`} alt={alt} width="1088" height="608" loading="lazy" />}
                    <dl>
                      {(PROFILES[i] || []).map(([k, vals], r) => (
                        <div key={k} style={{ '--r': r }}>
                          <dt>{k}</dt>
                          <dd>{vals.map((v, j) => <span key={v} style={{ '--j': r * 4 + j }}>{v}</span>)}</dd>
                        </div>
                      ))}
                    </dl>
                  </figure>
                  <div className="ca-ix-copy">
                    <p className="ca-ix-count" aria-hidden="true">{pad(i + 1)} <span>/ {pad(n)}</span></p>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                    <Link className="ca-more" to={it.link[1]}>{it.link[0].replace(/\s*→$/, '')}<Icon name="arr" /></Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="ca-ix-more">
          {industries.more.map((m) => (
            <Link key={m.title} to={m.href}>
              <b>{m.title}</b>
              <span>{m.text}</span>
              <em>{m.more.replace(/\s*→$/, '')}<i aria-hidden="true"><Icon name="arr" /></i></em>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
