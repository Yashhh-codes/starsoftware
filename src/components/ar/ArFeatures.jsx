import React, { useEffect, useRef, useState } from 'react';
import Icon from '../home/Icon';
import { Head, Html, Console, Go, ShowAll } from './parts';

// The five AR agents. A numbered track picks one; its panel pairs the
// person who uses it (photo) with the Star team's live example playing on
// top, beside their description, its three figures and the first of its
// checks (the rest a "Show all" away). Their table (a flow of steps, or
// manual against Star) opens from a single row underneath.
// Every panel stays in the page (hidden when not chosen); an address such
// as #collections, or a jump link in the hero, opens that tab.
const PHOTOS = {
  'payment-request': ['ar-f-request', 'A steel distributor sales rep sending a payment request from his phone beside a loaded truck'],
  'cash-application': ['ar-f-cash', 'A cash application analyst with a remittance and the ERP side by side'],
  collections: ['ar-f-collect', 'A collections specialist on a call, her prioritised worklist on screen'],
  'payment-portal': ['ar-f-portal', 'An AP clerk at a fabrication shop paying invoices on a laptop'],
  deductions: ['ar-f-deduct', 'A steel coil on a floor scale, its weight checked against the scale ticket'],
};

const FIRST_CHECKS = 2;

function Panel({ f, shown, anim }) {
  const [allChecks, setAllChecks] = useState(false);
  const [table, setTable] = useState(false);
  const [photo, alt] = PHOTOS[f.id];
  const checks = allChecks ? f.checks : f.checks.slice(0, FIRST_CHECKS);
  return (
    <div className="ar-fpanel" role="tabpanel" id={f.id} aria-labelledby={`tab-${f.id}`} hidden={!shown}>
      <div className="ar-fpanel-top">
        <div className="ar-fvis">
          <img src={`/ar/img/${photo}.webp`} alt={alt} width="1088" height="608" loading="lazy" />
          {shown && <Console anim={anim} className="ar-con-feat" />}
        </div>
        <div className="ar-fcopy">
          <h3>{f.title}</h3>
          <p>{f.text}</p>
          <dl className="ar-figs">
            {f.stats.map(([b, s]) => <div key={b}><dt>{b}</dt><dd>{s}</dd></div>)}
          </dl>
          <ul className="ar-checks" id={`${f.id}-checks`}>{checks.map((c) => <Html as="li" key={c} html={c} />)}</ul>
          {f.checks.length > FIRST_CHECKS && (
            <ShowAll open={allChecks} onToggle={() => setAllChecks((v) => !v)} count={f.checks.length} controls={`${f.id}-checks`} />
          )}
        </div>
      </div>

      <div className="ar-fbottom">
        <div className="ar-fbottom-bar">
          <button type="button" className="ar-disclose" aria-expanded={table} aria-controls={`${f.id}-table`} onClick={() => setTable((v) => !v)}>
            {f.tableTitle}<Icon name="plus" />
          </button>
          {f.more && <Go label={f.more[0]} href={f.more[1]} />}
        </div>
        <div className="ar-ftable" id={`${f.id}-table`} hidden={!table}>
          {f.tableHead ? (
            <div className="ar-cmp-wrap">
              <table className="ar-cmp" aria-label={f.tableTitle}>
                <thead><tr>{f.tableHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{f.rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
              </table>
            </div>
          ) : (
            <ol className="ar-flow" aria-label={f.tableTitle}>
              {f.rows.map(([k, v]) => <li key={k}><b>{k}</b><span>{v}</span></li>)}
            </ol>
          )}
          {f.note && <p className="ar-fnote"><Icon name="alert" />{f.note}</p>}
        </div>
      </div>
    </div>
  );
}

export default function ArFeatures({ features, anims }) {
  const ids = features.items.map((f) => f.id);
  const [pick, setPick] = useState(0);
  const tabs = useRef([]);
  const sec = useRef(null);

  useEffect(() => {
    const open = () => {
      const i = ids.indexOf(window.location.hash.slice(1));
      if (i < 0) return;
      setPick(i);
      requestAnimationFrame(() => sec.current?.scrollIntoView({ block: 'start' }));
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const key = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let j;
    if (step) j = (pick + step + ids.length) % ids.length;
    else if (e.key === 'Home') j = 0;
    else if (e.key === 'End') j = ids.length - 1;
    else return;
    e.preventDefault();
    setPick(j);
    tabs.current[j]?.focus();
  };

  return (
    <section className="sec ar-feat" id="features" ref={sec}>
      <div className="wrap">
        <Head kicker={features.kicker} heading={features.heading} lede={features.lede} className="is-center" />

        <div className="ar-track" role="tablist" aria-label={features.tabsLabel} onKeyDown={key}>
          {features.tabs.map((t, i) => (
            <button
              key={t} type="button" role="tab" id={`tab-${ids[i]}`} aria-controls={ids[i]} aria-selected={i === pick}
              tabIndex={i === pick ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => setPick(i)}
              className={i < pick ? 'is-past' : undefined}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>{t}
            </button>
          ))}
        </div>

        {features.items.map((f, i) => (
          <Panel key={f.id} f={f} shown={i === pick} anim={anims[f.anim]} />
        ))}
      </div>
    </section>
  );
}
