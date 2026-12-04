import React, { useEffect, useMemo, useState } from 'react';
import { Head, Html, Tabs } from './parts';

// The business case in three parts behind tabs: the worked example as a
// calculator tape with its three values stacked into the total; why
// discounts matter, drawn as the 2/10 net 30 timeline; and the savings
// estimator (the Star team's sliders and formula, unchanged), which the
// hero's "Estimate your savings" link opens directly.

const TABS = ['Worked example', 'Why discounts matter', 'Your numbers'];

const money = (n) => (n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : `$${Math.round(n).toLocaleString('en-US')}`);
const show = (fmt, v) => ({ n: v.toLocaleString('en-US'), $: `$${v}`, $M: `$${v}M`, '%': `${v}%` }[fmt]);

// The three values in the Star team's example, for the stacked bar.
const PARTS = [288000, 240000, 67200];

function Example({ ex }) {
  const total = PARTS.reduce((a, b) => a + b, 0);
  return (
    <div className="cf-roi-two">
      <div>
        <h3>{ex.heading}</h3>
        <div className="cf-tape">
          {ex.blocks.map((b) => (
            <div key={b.title} className="cf-tape-b">
              <b>{b.title}</b>
              {b.lines.map((l, i) => (
                <p key={l}>{l}{i === b.lines.length - 1 && <strong>{b.result}</strong>}</p>
              ))}
            </div>
          ))}
          <p className="cf-tape-tot">{ex.total}</p>
        </div>
      </div>
      <div className="cf-roi-side">
        <div className="cf-stackbar" aria-hidden="true">
          {ex.blocks.map((b, i) => (
            <div key={b.title} className={`p${i}`} style={{ flexGrow: PARTS[i] / total }}>
              <span>{b.result}</span>
              <small>{b.title.replace(/^\d\.\s*/, '')}</small>
            </div>
          ))}
        </div>
        <p className="cf-note">{ex.note}</p>
      </div>
    </div>
  );
}

function Discounts({ d }) {
  return (
    <div className="cf-roi-two">
      <div>
        <h3>{d.heading}</h3>
        {d.paras.map((p) => <Html key={p.slice(0, 20)} className="cf-body" html={p} />)}
      </div>
      <div className="cf-roi-side">
        <div className="cf-terms" aria-hidden="true">
          <div className="cf-terms-line">
            <i className="cf-terms-win" />
            <span className="t0">0</span><span className="t10">10</span><span className="t30">30</span>
          </div>
          <div className="cf-terms-lbl">
            <span className="a">2%</span>
            <span className="b">20</span>
          </div>
          <p className="cf-terms-big">37%</p>
          <p className="cf-terms-f">2/98 × 365/20</p>
        </div>
        <p className="cf-note">{d.note}</p>
      </div>
    </div>
  );
}

function Calc({ c }) {
  const [v, setV] = useState(() => Object.fromEntries(c.sliders.map((s) => [s.id, s.value])));
  const out = useMemo(() => {
    const ap = v.inv * 12 * Math.max(v.cpi - 2, 0);
    const disc = v.sp * 1e6 * 0.02 * Math.max(85 - v.cap, 0) / 100;
    const hrs = v.pay * 12 * 6 / 60 * 0.8;
    return { ap, disc, hrs, total: ap + disc + hrs * 35 };
  }, [v]);
  const share = (x) => (out.total > 0 ? Math.round((x / out.total) * 100) : 0);
  return (
    <div className="cf-calc">
      <div className="cf-calc-in">
        <h3>{c.heading}</h3>
        {c.sliders.map((s) => (
          <label key={s.id} className="cf-slider">
            <span>{s.label} <output>{show(s.fmt, v[s.id])}</output></span>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={v[s.id]}
              style={{ '--p': `${((v[s.id] - s.min) / (s.max - s.min)) * 100}%` }}
              onChange={(e) => setV((o) => ({ ...o, [s.id]: +e.target.value }))}
            />
          </label>
        ))}
        <p className="cf-note">{c.assumptions}</p>
      </div>
      <div className="cf-calc-out" aria-live="polite">
        <span>{c.outLabel}</span>
        <p className="cf-calc-big">{money(out.total)}</p>
        <div className="cf-calc-split" aria-hidden="true">
          <i style={{ width: `${share(out.ap)}%` }} />
          <i style={{ width: `${share(out.disc)}%` }} />
          <i style={{ width: `${share(out.hrs * 35)}%` }} />
        </div>
        <div className="cf-calc-kv">
          <div><b>{money(out.ap)}</b><span>{c.outs.ap}</span></div>
          <div><b>{money(out.disc)}</b><span>{c.outs.disc}</span></div>
          <div><b>{Math.round(out.hrs).toLocaleString('en-US')}</b><span>{c.outs.hrs}</span></div>
          <div><b>{(out.hrs / 1800).toFixed(1)}</b><span>{c.outs.fte}</span></div>
        </div>
        <p className="cf-note">{c.outNote}</p>
        <a className="btn btn-lg btn-primary" href={c.cta[1]}>{c.cta[0]}</a>
      </div>
    </div>
  );
}

export default function CfRoi({ roi }) {
  const [at, setAt] = useState(0);
  // The hero's "Estimate your savings" (#roi) opens the estimator.
  useEffect(() => {
    const open = () => { if (window.location.hash === '#roi') setAt(2); };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []);
  const ids = (i) => ({ tab: `cf-roi-t${i}`, panel: `cf-roi-p${i}` });
  const panels = [<Example ex={roi.example} />, <Discounts d={roi.discounts} />, <Calc c={roi.calc} />];
  return (
    <section className="sec cf-roi" id="roi">
      <div className="wrap">
        <Head kicker={roi.kicker} heading={roi.heading} lede={roi.lede} />
        <Tabs className="cf-roi-tabs" label={roi.heading} items={TABS} value={at} onChange={setAt} ids={ids} render={(t, i) => <><em>{i + 1}</em>{t}</>} />
        {panels.map((p, i) => (
          <div key={TABS[i]} className="cf-roi-panel" role="tabpanel" id={ids(i).panel} aria-labelledby={ids(i).tab} hidden={i !== at}>{p}</div>
        ))}
      </div>
    </section>
  );
}
