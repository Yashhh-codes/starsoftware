import React, { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion, useInView } from '../../hooks/useHomeMotion';
import { TRAILS } from '../Breadcrumb';
import ProductHero, { HeroChip, HeroWindow } from '../product-hero/ProductHero';
import { Chip } from './parts';

// The page's opening, in the site's one hero (ProductHero, matched to the
// Star team's procurement hero): the first words of the promise as the
// headline and the rest as the tagline, with the Star team's three proof
// lines as figures; on the right their sample supply chain inbox, a new
// supplier document arriving every couple of seconds ("Reading…", then its
// result), with one exception at a time called out in the dark panel at
// its foot. Under the hero, their one-line strip.
const ACCENT = 'supplier problems';

const KEYS = [1, 2, 3, 4, 5, 6]; // the side rail's document types that tick up
const fmt = (v) => (typeof v === 'number' ? v.toLocaleString('en-US') : v);

function useFeed(feed, side, run) {
  const [rows, setRows] = useState(() => [3, 2, 1, 0].map((i) => ({ k: i, i, done: true })));
  const [counts, setCounts] = useState(() => side.map((s) => s[1]));
  const [erp, setErp] = useState(0);
  const next = useRef(4);
  useEffect(() => {
    if (!run) return undefined;
    let settle;
    const add = () => {
      const k = next.current; next.current += 1;
      setRows((r) => [{ k, i: k % feed.length, done: false }, ...r].slice(0, 5));
      setCounts((c) => {
        const out = [...c]; out[0] += 1;
        const j = KEYS[(k * 5) % KEYS.length]; out[j] += 1;
        return out;
      });
      setErp((e) => e + 1);
      settle = setTimeout(() => setRows((r) => r.map((x) => (x.k === k ? { ...x, done: true } : x))), 900);
    };
    const t = setInterval(add, 1800);
    return () => { clearInterval(t); clearTimeout(settle); };
  }, [run, feed.length]);
  return { rows, counts, erp };
}

export default function PsHero({ hero, strip }) {
  const { dash } = hero;
  const media = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(media, { threshold: 0.2 });
  const run = !reduce && onScreen;
  const { rows, counts, erp } = useFeed(dash.feed, dash.side, run);
  const [alert, setAlert] = useState(0);
  useEffect(() => {
    if (!run) return undefined;
    const t = setInterval(() => setAlert((a) => (a + 1) % dash.alerts.length), 4600);
    return () => clearInterval(t);
  }, [run, dash.alerts.length]);

  const [t0, t1] = hero.title;
  const head = t0.trim();
  const [pre, post] = head.includes(ACCENT) ? head.split(ACCENT) : [head, null];
  const primaryLabel = hero.ctas[0][0].replace(/ →$/, '');
  const released = dash.feed.find((f) => f[3] === 'Released to ERP');

  return (
    <ProductHero
      className="ps-ph"
      trail={TRAILS.team('Procurement & Supplier Management')}
      eyebrow={hero.kicker}
      title={post === null ? head : <>{pre}<em>{ACCENT}</em>{post}</>}
      tagline={t1}
      lead={hero.lead}
      ctas={[[primaryLabel, hero.ctas[0][1]], hero.ctas[1]]}
      figures={hero.proof}
      visual={(
        <div ref={media}>
          <HeroWindow className="ps-dash" title={dash.title} status={dash.live} label={dash.label}>
            <div className="ps-dash-body">
              <ul className="ps-dash-side">
                {dash.side.map(([t], i) => (
                  <li key={t} className={i === 0 ? 'is-on' : undefined}>{t} <em>{fmt(counts[i])}</em></li>
                ))}
              </ul>
              <div className="ps-dash-main">
                <dl className="ps-kpis">
                  {dash.kpis.map(([t, v]) => (
                    <div key={t}><dt>{t}</dt><dd>{fmt(typeof v === 'number' ? v + erp : v)}</dd></div>
                  ))}
                </dl>
                <ul className="ps-feed">
                  {rows.map((r) => {
                    const [d, s, cls, lab] = dash.feed[r.i];
                    return (
                      <li key={r.k}>
                        <span><b>{d}</b><small>{s}</small></span>
                        <small className="ps-feed-by">{dash.agent}</small>
                        {r.done ? <Chip tone={cls} dot>{lab}</Chip> : <Chip tone="gray" className="is-reading">{dash.reading}</Chip>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
            <div className="ps-alerts">
              {dash.alerts.map((a, i) => (
                <div key={a.b} className={`ps-alert${i === alert ? ' is-on' : ''}`} aria-hidden={i !== alert}>
                  <Chip tone={a.cls} dot>{a.chip}</Chip>
                  <p><b>{a.b}</b>{a.text}</p>
                </div>
              ))}
            </div>
          </HeroWindow>
          {released && <HeroChip at="bottom" tone="ok" icon="check" title={released[3]} note={released[0]} />}
        </div>
      )}
      after={(
        <div className="wrap">
          <p className="ps-strip"><b>{strip.b}</b>{strip.text}</p>
        </div>
      )}
    />
  );
}
