// Ported from the live site (starsoftware.co), chunk CfoPreview-DkYRnuLK.js.
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TRAILS } from '../Breadcrumb';
import { CertPage } from '../CertPage';
import { DEMO_PATH } from '../core';
import { PageFaq } from '../Faq';
import '../Footer';
import { keepIdsHtml } from '../keepIds';
import { keepInPlace } from '../keepInPlace';
import { ProductHero, HeroPanel, HeroChip } from '../ProductHero';
import { useReducedMotion, useOnScreen, Icon } from '../useHomeMotion';
import '../useLoop';
import './CfoPage.page.css';

/* empty css                      */const k = "Finance automation for CFOs",
  P = "Finance automation",
  G = {
    ok: "ok",
    hold: "warn",
    rev: "brand"
  };
function U({
  lead: a,
  words: n
}) {
  const o = useReducedMotion(),
    [i, r] = useState(0);
  return useEffect(() => {
    if (o) return;
    const s = setInterval(() => r(t => (t + 1) % n.length), 2200);
    return () => clearInterval(s);
  }, [o, n.length]), <><span>{a}</span>{" "}<span className="cf-wheel-w" aria-hidden="true"><span key={i}>{n[i]}</span></span><span className="sr-only">{n.join(", ")}</span></>;
}
const X = a => a.replace(/\s*→\s*$/, "");
function K({
  hero: a,
  figures: n
}) {
  const {
      feed: o
    } = a,
    i = a.title.startsWith(k) ? a.title.slice(k.length).replace(/^:\s*/, "") : null,
    r = o.rows.find(t => t.tag === "DUP"),
    s = o.rows.find(t => t.tag === "CASH");
  return <ProductHero className="cf-ph" trail={TRAILS.team("CFO & Finance")} eyebrow={a.eyebrow} title={i !== null ? <><em>{P}</em>{k.slice(P.length)}</> : a.title} tagline={<>{i}<span className="ph-sub-2"><U lead={a.wheelLead} words={a.wheel} /></span></>} lead={a.lead} ctas={a.ctas.map(([t, c]) => [X(t), c])} figures={n} more={<ul className="ph-links cf-ph-jobs" aria-label={a.jobsLabel}>{a.jobs.map(([t, c]) => <li key={t}><a href={c}>{t}</a></li>)}</ul>} visual={<><HeroPanel title={`${o.title} · ${o.when}`} status={o.live} label={o.label} kpis={o.sums} rows={o.rows.map(t => ({
      ic: t.tag,
      title: t.text,
      sub: t.sub,
      st: t.st,
      tone: G[t.kind] || "ok"
    }))} />{r && <HeroChip at="top" tone="warn" icon="x" title={r.sub.split(" · ").pop()} note={r.text} />}{s && <HeroChip at="bottom" tone="ok" icon="check" title={s.sub.split(" · ")[0]} note={s.text} />}</>} after={<div className="wrap"><p className="cf-ph-trust">{a.trust}</p></div>} />;
}
function CF({
  kicker: a,
  heading: n,
  lede: o,
  id: i,
  className: r = ""
}) {
  return <div className={`cf-head ${r}`}>{a && <p className="cf-kicker">{a}</p>}<h2 id={i}>{n}</h2>{o && <p className="cf-lede">{o}</p>}</div>;
}
function CY({
  as: CA = "p",
  html: n,
  className: o,
  id: i
}) {
  return <CA className={o} id={i} dangerouslySetInnerHTML={{
    __html: n
  }} />;
}
function CV({
  label: a,
  items: n,
  value: o,
  onChange: i,
  ids: r,
  className: s = "",
  render: t,
  orientation: c = "horizontal"
}) {
  const l = useRef([]),
    x = (u, m) => {
      var S;
      const g = n.length,
        j = {
          ArrowRight: m + 1,
          ArrowDown: m + 1,
          ArrowLeft: m - 1,
          ArrowUp: m - 1,
          Home: 0,
          End: g - 1
        }[u.key];
      if (j === void 0) return;
      u.preventDefault();
      const b = (j + g) % g;
      i(b), (S = l.current[b]) == null || S.focus();
    };
  return <div className={s} role="tablist" aria-label={a} aria-orientation={c}>{n.map((u, m) => {
      const {
        tab: g,
        panel: j
      } = r(m);
      return <button key={g} ref={b => {
        l.current[m] = b;
      }} type="button" role="tab" id={g} aria-selected={m === o} aria-controls={j} tabIndex={m === o ? 0 : -1} style={{
        "--i": m
      }} onClick={b => {
        keepInPlace(b.currentTarget), i(m);
      }} onKeyDown={b => x(b, m)}>{t(u, m)}</button>;
    })}</div>;
}
function C(a, n, o = 3200) {
  const i = useReducedMotion(),
    r = useOnScreen(a, {
      threshold: .3
    }),
    [s, t] = useState(0),
    [c, l] = useState(false);
  return useEffect(() => {
    if (i || c || !r) return;
    const u = setTimeout(() => t(m => (m + 1) % n), o);
    return () => clearTimeout(u);
  }, [s, n, o, i, c, r]), [s, u => {
    l(true), t(u);
  }];
}
function Q({
  stats: a
}) {
  const n = useRef(null),
    o = useOnScreen(n, {
      once: true,
      threshold: .3
    });
  return <section className="cf-stats" aria-label="Results"><div className="wrap"><ul ref={n} className={`cf-stat-list${o ? " is-on" : ""}`}>{a.items.map(([i, r], s) => <li key={r} style={{
          "--d": `${s * 90}ms`
        }}><b>{i}</b><span>{r}</span></li>)}</ul><CY className="cf-note" html={a.note} /></div></section>;
}
function Y({
  what: a
}) {
  const n = useRef(null),
    o = useOnScreen(n, {
      once: true,
      threshold: .12
    });
  return <section className="sec cf-what" id="what"><div className="wrap cf-what-grid"><div><CF kicker={a.kicker} heading={a.heading} />{a.paras.map(i => <p key={i.slice(0, 24)} className="cf-body">{i}</p>)}</div><div ref={n} className={`cf-answer${o ? " is-on" : ""}`}><div className="cf-answer-top" aria-hidden="true"><i /><i /><i /></div><p className="cf-answer-p"><b>{a.answerLabel}</b>{" "}{a.answer}</p><ul>{a.takeaways.map((i, r) => <li key={i} style={{
            "--d": `${300 + r * 260}ms`
          }}><span><Icon name="check" /></span>{i}</li>)}</ul></div></div></section>;
}
function CZ({
  problems: a
}) {
  const [n, o] = React.useState(0),
    i = a.items.length,
    r = s => ({
      tab: `cf-pain-t${s}`,
      panel: `cf-pain-p${s}`
    });
  return <section className="sec cf-pains" id="problems"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><div className="cf-pain-grid"><CV className="cf-pain-who" label={a.heading} items={a.items} value={n} onChange={o} ids={r} orientation="vertical" render={(s, t) => <><em>{String(t + 1).padStart(2, "0")}</em><b>{s.who}</b></>} />{a.items.map((s, t) => <div key={s.quote} className="cf-pain" role="tabpanel" id={r(t).panel} aria-labelledby={r(t).tab} hidden={t !== n}><figure className="cf-bubble"><blockquote>{s.quote}</blockquote><figcaption><Icon name="user" />{s.who}</figcaption></figure><div className="cf-pain-ba"><div className="cf-pain-cost"><span className="cf-mark is-bad"><Icon name="x" /></span><p>{s.cost}</p></div><span className="cf-pain-arrow" aria-hidden="true"><Icon name="right" /></span><div className="cf-pain-fix"><span className="cf-mark is-good"><Icon name="check" /></span><p><b>{a.fixLabel}</b>{" "}{s.fix}</p></div></div><div className="cf-pager"><button type="button" onClick={() => o((t - 1 + i) % i)} aria-label="Previous"><Icon name="left" /></button><span>{t + 1} / {i}</span><button type="button" onClick={() => o((t + 1) % i)} aria-label="Next"><Icon name="right" /></button></div></div>)}</div></div></section>;
}
const _ = ["doc", "clock", "list", "alert", "pulse", "trace", "route", "shield", "book"];
function J({
  scorecard: a
}) {
  const [n, o] = React.useState(0),
    [, i, r, s] = a.cols,
    t = c => ({
      tab: `cf-kpi-t${c}`,
      panel: `cf-kpi-p${c}`
    });
  return <section className="sec cf-score" id="scorecard"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><div className="cf-score-grid"><div><p className="cf-score-cap">{a.cols[0]}</p><CV className="cf-kpi-tiles" label={a.heading} items={a.rows} value={n} onChange={o} ids={t} render={(c, l) => <><Icon name={_[l] || "doc"} /><b>{c.kpi}</b></>} /></div>{a.rows.map((c, l) => <div key={c.kpi} className="cf-kpi" role="tabpanel" id={t(l).panel} aria-labelledby={t(l).tab} hidden={l !== n}><h3>{c.kpi}</h3><div className="cf-kpi-ba"><div className="cf-kpi-before"><span>{i}</span><p>{c.manual}</p>{c.manualSub && <small>{c.manualSub}</small>}</div><div className="cf-kpi-after"><span>{r}</span><p>{c.star}</p>{c.starSub && <small>{c.starSub}</small>}</div></div><p className="cf-kpi-how"><span>{s}</span>{c.how}</p></div>)}</div><CY className="cf-note" html={a.note} /></div></section>;
}
function Z({
  step: a
}) {
  return a === 0 ? <div className="cf-scn cf-scn-inbox" aria-hidden="true"><span className="cf-scn-src"><Icon name="mail" /></span><span className="cf-scn-src"><Icon name="upload" /></span><span className="cf-scn-src"><Icon name="layers" /></span><div className="cf-scn-stack"><i /><i /><i /></div></div> : a === 1 ? <div className="cf-scn cf-scn-doc" aria-hidden="true"><div className="cf-paper"><i className="w60 hl" /><i className="w40" /><i className="w80 hl" /><i className="w70" /><i className="w50 hl" /></div><ul className="cf-scn-conf"><li><b /><em style={{
          width: "96%"
        }} /></li><li><b /><em style={{
          width: "91%"
        }} /></li><li><b /><em style={{
          width: "88%"
        }} /></li></ul></div> : a === 2 ? <div className="cf-scn cf-scn-match" aria-hidden="true">{["INV", "PO", "RC"].map(n => <span key={n} className="cf-scn-chip">{n}<Icon name="check" /></span>)}</div> : a === 3 ? <div className="cf-scn cf-scn-post" aria-hidden="true"><div className="cf-paper"><i className="w60" /><i className="w80" /><i className="w40" /></div><span className="cf-stamp">ERP</span></div> : <div className="cf-scn cf-scn-report" aria-hidden="true">{[40, 58, 50, 72, 66, 88].map((n, o) => <em key={n} style={{
      height: `${n}%`,
      "--d": `${o * 80}ms`
    }} />)}</div>;
}
function Ee2({
  how: a
}) {
  const n = useRef(null),
    [o, i] = C(n, a.steps.length, 4200),
    r = s => ({
      tab: `cf-step-t${s}`,
      panel: `cf-step-p${s}`
    });
  return <section className="sec cf-how" id="how"><div className="wrap" ref={n}><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><div className="cf-pipe" style={{
        "--at": o,
        "--n": a.steps.length
      }}><div className="cf-pipe-line" aria-hidden="true"><i /></div><CV className="cf-pipe-steps" label={a.heading} items={a.steps} value={o} onChange={i} ids={r} render={([s], t) => <><span className={t < o ? "is-done" : ""}>{t < o ? <Icon name="check" /> : t + 1}</span><b>{s}</b></>} /></div>{a.steps.map(([s, t], c) => <div key={s} className="cf-step" role="tabpanel" id={r(c).panel} aria-labelledby={r(c).tab} hidden={c !== o}><div><p className="cf-step-no">{String(c + 1).padStart(2, "0")}</p><h3>{s}</h3><p>{t}</p></div><Z step={c} /></div>)}</div></section>;
}
function Ae2({
  area: a,
  labels: n,
  active: o
}) {
  const [i, r] = useState(0),
    s = t => ({
      tab: `${a.id}-c${t}`,
      panel: `${a.id}-d${t}`
    });
  return <div className="cf-uc-area" role="tabpanel" id={a.id} aria-labelledby={`${a.id}-tab`} hidden={!o}><CY className="cf-uc-intro" html={a.intro} /><div className="cf-uc-grid"><CV className="cf-uc-list" label={a.tab} items={a.cases} value={i} onChange={r} ids={s} orientation="vertical" render={t => <><span className={`cf-lvl is-${t.lvl.toLowerCase()}`}>{t.lvl}</span><b>{t.title}</b><Icon name="arr" /></>} />{a.cases.map((t, c) => <article key={t.title} className="cf-uc" role="tabpanel" id={s(c).panel} aria-labelledby={s(c).tab} hidden={c !== i} style={{
        "--i": c
      }}><span className={`cf-lvl is-${t.lvl.toLowerCase()}`}>{t.lvl}</span><h3>{t.title}</h3><dl><div><dt>{n.problem}</dt><dd>{t.problem}</dd></div><div><dt>{n.does}</dt><dd>{t.does}</dd></div></dl>{t.mini && <div className="cf-ticket"><span className="cf-ticket-dot" aria-hidden="true" /><CY html={keepIdsHtml(t.mini)} /></div>}<p className="cf-uc-num"><Icon name="pulse" />{t.num}</p></article>)}</div></div>;
}
function Se2({
  useCases: a
}) {
  const {
      areas: n
    } = a,
    [o, i] = useState(0),
    r = useRef(null);
  return useEffect(() => {
    const s = () => {
      const t = n.findIndex(c => `#${c.id}` === window.location.hash);
      t < 0 || (i(t), requestAnimationFrame(() => {
        var c;
        return (c = r.current) == null ? void 0 : c.scrollIntoView({
          block: "start"
        });
      }));
    };
    return s(), window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
  }, [n]), <section className="sec cf-ucs" id="use-cases" ref={r}><div className="wrap"><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><CV className="cf-uc-tabs" label={a.tabsLabel} items={n} value={o} onChange={i} ids={s => ({
        tab: `${n[s].id}-tab`,
        panel: n[s].id
      })} render={s => <>{s.tab}<em>{s.cases.length}</em></>} />{n.map((s, t) => <Ae2 key={s.id} area={s} labels={a.labels} active={t === o} />)}</div></section>;
}
const te = [[0, 1], [2, 3, "bars"], [0]];
function Ne2({
  dashboard: a
}) {
  const [n, o] = useState(0),
    i = useRef(null),
    r = useOnScreen(i, {
      once: true,
      threshold: .3
    }),
    {
      panel: s
    } = a,
    t = te[n] || [],
    c = l => ({
      tab: `cf-view-t${l}`,
      panel: `cf-view-p${l}`
    });
  return <section className="sec cf-dash" id="dashboard"><div className="wrap cf-dash-grid"><div><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><CV className="cf-seg" label={a.heading} items={a.views} value={n} onChange={o} ids={c} render={([l]) => l.replace(":", "")} />{a.views.map(([l, x], u) => <p key={l} className="cf-view" role="tabpanel" id={c(u).panel} aria-labelledby={c(u).tab} hidden={u !== n}><b>{l}</b>{" "}{x}</p>)}<p className="cf-note">{a.note}</p></div><figure ref={i} className={`cf-board${r ? " is-on" : ""}`} aria-label={s.label}><div className="cf-board-h"><b>{s.title}</b><span className="cf-live">{s.pill}</span></div><div className="cf-board-kpis">{s.kpis.map(([l, x, u], m) => <div key={l} className={t.includes(m) ? "is-lit" : ""}><span>{l}</span><b>{x}</b><i>{u}</i></div>)}</div><div className={`cf-board-bars${t.includes("bars") ? " is-lit" : ""}`} aria-label={s.barsLabel}>{s.bars.map(([l, x, u], m) => <div key={l}><span>{l}</span><em><i style={{
                width: `${x}%`,
                transitionDelay: `${m * 150}ms`
              }} /></em><span>{u}</span></div>)}</div></figure></div></section>;
}
const $ = ["Worked example", "Why discounts matter", "Your numbers"],
  N = a => a >= 1e6 ? `$${(a / 1e6).toFixed(2)}M` : `$${Math.round(a).toLocaleString("en-US")}`,
  ie = (a, n) => ({
    n: n.toLocaleString("en-US"),
    $: `$${n}`,
    $M: `$${n}M`,
    "%": `${n}%`
  })[a],
  I = [288e3, 24e4, 67200];
function Oe2({
  ex: a
}) {
  const n = I.reduce((o, i) => o + i, 0);
  return <div className="cf-roi-two"><div><h3>{a.heading}</h3><div className="cf-tape">{a.blocks.map(o => <div key={o.title} className="cf-tape-b"><b>{o.title}</b>{o.lines.map((i, r) => <p key={i}>{i}{r === o.lines.length - 1 && <strong>{o.result}</strong>}</p>)}</div>)}<p className="cf-tape-tot">{a.total}</p></div></div><div className="cf-roi-side"><div className="cf-stackbar" aria-hidden="true">{a.blocks.map((o, i) => <div key={o.title} className={`p${i}`} style={{
          flexGrow: I[i] / n
        }}><span>{o.result}</span><small>{o.title.replace(/^\d\.\s*/, "")}</small></div>)}</div><p className="cf-note">{a.note}</p></div></div>;
}
function Re2({
  d: a
}) {
  return <div className="cf-roi-two"><div><h3>{a.heading}</h3>{a.paras.map(n => <CY key={n.slice(0, 20)} className="cf-body" html={n} />)}</div><div className="cf-roi-side"><div className="cf-terms" aria-hidden="true"><div className="cf-terms-line"><i className="cf-terms-win" /><span className="t0">0</span><span className="t10">10</span><span className="t30">30</span></div><div className="cf-terms-lbl"><span className="a">2%</span><span className="b">20</span></div><p className="cf-terms-big">37%</p><p className="cf-terms-f">2/98 × 365/20</p></div><p className="cf-note">{a.note}</p></div></div>;
}
function Ce2({
  c: a
}) {
  const [n, o] = useState(() => Object.fromEntries(a.sliders.map(s => [s.id, s.value]))),
    i = useMemo(() => {
      const s = n.inv * 12 * Math.max(n.cpi - 2, 0),
        t = n.sp * 1e6 * .02 * Math.max(85 - n.cap, 0) / 100,
        c = n.pay * 12 * 6 / 60 * .8;
      return {
        ap: s,
        disc: t,
        hrs: c,
        total: s + t + c * 35
      };
    }, [n]),
    r = s => i.total > 0 ? Math.round(s / i.total * 100) : 0;
  return <div className="cf-calc"><div className="cf-calc-in"><h3>{a.heading}</h3>{a.sliders.map(s => <label key={s.id} className="cf-slider"><span>{s.label}{" "}<output>{ie(s.fmt, n[s.id])}</output></span><input type="range" min={s.min} max={s.max} step={s.step} value={n[s.id]} style={{
          "--p": `${(n[s.id] - s.min) / (s.max - s.min) * 100}%`
        }} onChange={t => o(c => ({
          ...c,
          [s.id]: +t.target.value
        }))} /></label>)}<p className="cf-note">{a.assumptions}</p></div><div className="cf-calc-out" aria-live="polite"><span>{a.outLabel}</span><p className="cf-calc-big">{N(i.total)}</p><div className="cf-calc-split" aria-hidden="true"><i style={{
          width: `${r(i.ap)}%`
        }} /><i style={{
          width: `${r(i.disc)}%`
        }} /><i style={{
          width: `${r(i.hrs * 35)}%`
        }} /></div><div className="cf-calc-kv"><div><b>{N(i.ap)}</b><span>{a.outs.ap}</span></div><div><b>{N(i.disc)}</b><span>{a.outs.disc}</span></div><div><b>{Math.round(i.hrs).toLocaleString("en-US")}</b><span>{a.outs.hrs}</span></div><div><b>{(i.hrs / 1800).toFixed(1)}</b><span>{a.outs.fte}</span></div></div><p className="cf-note">{a.outNote}</p><a className="btn btn-lg btn-primary" href={a.cta[1]}>{a.cta[0]}</a></div></div>;
}
function Le2({
  roi: a
}) {
  const [n, o] = useState(0);
  useEffect(() => {
    const s = () => {
      window.location.hash === "#roi" && o(2);
    };
    return s(), window.addEventListener("hashchange", s), () => window.removeEventListener("hashchange", s);
  }, []);
  const i = s => ({
      tab: `cf-roi-t${s}`,
      panel: `cf-roi-p${s}`
    }),
    r = [<Oe2 ex={a.example} />, <Re2 d={a.discounts} />, <Ce2 c={a.calc} />];
  return <section className="sec cf-roi" id="roi"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><CV className="cf-roi-tabs" label={a.heading} items={$} value={n} onChange={o} ids={i} render={(s, t) => <><em>{t + 1}</em>{s}</>} />{r.map((s, t) => <div key={$[t]} className="cf-roi-panel" role="tabpanel" id={i(t).panel} aria-labelledby={i(t).tab} hidden={t !== n}>{s}</div>)}</div></section>;
}
const F = ["user", "trace", "shield", "checkSquare", "list", "layers"];
function De2({
  controls: a
}) {
  const n = useRef(null),
    o = a.items.length,
    [i, r] = C(n, o, 3800),
    s = t => ({
      tab: `cf-ctl-t${t}`,
      panel: `cf-ctl-p${t}`
    });
  return <section className="sec cf-ctl" id="controls"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} lede={a.lede} /><div className="cf-ctl-grid" ref={n}><div className="cf-ring" style={{
          "--n": o,
          "--at": i
        }}><svg className="cf-ring-svg" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150" /><line x1="200" y1="200" x2="200" y2="50" style={{
              transform: `rotate(${360 / o * i}deg)`
            }} /></svg><div className="cf-ring-doc" aria-hidden="true"><Icon name="doc" /></div><CV className="cf-ring-nodes" label={a.heading} items={a.items} value={i} onChange={r} ids={s} render={([t], c) => <><span><Icon name={F[c] || "shield"} /></span><b>{t}</b></>} /></div>{a.items.map(([t, c], l) => <div key={t} className="cf-ctl-card" role="tabpanel" id={s(l).panel} aria-labelledby={s(l).tab} hidden={l !== i}><span className="cf-ctl-ic"><Icon name={F[l] || "shield"} /></span><h3>{t}</h3><p>{c}</p><div className="cf-ctl-dots" aria-hidden="true">{a.items.map(([x], u) => <i key={x} className={u === l ? "on" : ""} />)}</div></div>)}</div></div></section>;
}
const O = {
  bad: ["x", "is-bad", "Weak: "],
  good: ["check", "is-good", "Strong: "],
  "": [null, "is-mid", ""]
};
function He({
  cell: a,
  col: n
}) {
  const [o, i] = a,
    [r, s, t] = O[i] || O[""];
  return <td className={`${s} cf-col${n}`}><span className="cf-cmp-mark" aria-hidden="true">{r ? <Icon name={r} /> : <i />}</span>{t && <span className="sr-only">{t}</span>}{o}</td>;
}
function Pe2({
  compare: a
}) {
  const [n, o] = useState(0);
  return <section className="sec cf-cmp" id="compare"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} /><div className="cf-cmp-switch" role="group" aria-label="Compare Star with">{a.cols.slice(0, 2).map((i, r) => <button key={i} type="button" aria-pressed={r === n} onClick={() => o(r)}>{i}</button>)}</div><div className={`cf-cmp-wrap show-${n}`}><table><thead><tr><td />{a.cols.map((i, r) => <th key={i} scope="col" className={`cf-col${r}`}>{i}</th>)}</tr></thead><tbody>{a.rows.map(([i, ...r]) => <tr key={i}><th scope="row">{i}</th>{r.map((s, t) => <He key={a.cols[t]} cell={s} col={t} />)}</tr>)}</tbody></table></div></div></section>;
}
function Me2({
  reach: a
}) {
  const [n, o] = useState(0),
    i = [a.industries, a.integrations],
    r = s => ({
      tab: `cf-reach-t${s}`,
      panel: `cf-reach-p${s}`
    });
  return <section className="sec cf-reach" id="industries"><div className="wrap"><CV className="cf-seg cf-reach-seg" label="Industries and integrations" items={i} value={n} onChange={o} ids={r} render={s => s.kicker} /><div className="cf-reach-panel" role="tabpanel" id={r(0).panel} aria-labelledby={r(0).tab} hidden={n !== 0}><CF heading={a.industries.heading} /><ul className="cf-ind">{a.industries.items.map((s, t) => <li key={s}><em>{String(t + 1).padStart(2, "0")}</em>{s}</li>)}</ul></div><div className="cf-reach-panel" role="tabpanel" id={r(1).panel} aria-labelledby={r(1).tab} hidden={n !== 1}><CF heading={a.integrations.heading} /><div className="cf-hub"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{a.integrations.items.map((s, t) => {
              const c = t / a.integrations.items.length * Math.PI * 2 - Math.PI / 2;
              return <line key={s} x1="50" y1="50" x2={50 + Math.cos(c) * 40} y2={50 + Math.sin(c) * 38} />;
            })}</svg><span className="cf-hub-core">Star</span><ul>{a.integrations.items.map((s, t) => {
              const c = t / a.integrations.items.length * Math.PI * 2 - Math.PI / 2;
              return <li key={s} style={{
                left: `${50 + Math.cos(c) * 40}%`,
                top: `${50 + Math.sin(c) * 38}%`,
                "--d": `${t * 70}ms`
              }}>{s}</li>;
            })}</ul></div></div></div></section>;
}
function Ue() {
  return <span className="cf-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(a => <svg key={a} viewBox="0 0 20 20"><path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z" /></svg>)}</span>;
}
function Fe2({
  proof: a
}) {
  const n = useRef(null),
    [o, i] = C(n, a.items.length, 6500),
    r = s => ({
      tab: `cf-q-t${s}`,
      panel: `cf-q-p${s}`
    });
  return <section className="sec cf-proof" id="proof"><div className="wrap" ref={n}><div className="cf-proof-head"><Ue /><CF kicker={a.kicker} heading={a.heading} /></div><div className="cf-quote-stage">{a.items.map(([s, t], c) => <figure key={t} className="cf-quote" role="tabpanel" id={r(c).panel} aria-labelledby={r(c).tab} hidden={c !== o}><span className="cf-quote-mark" aria-hidden="true">“</span><blockquote>{s}</blockquote><figcaption><Icon name="user" />{t}</figcaption></figure>)}</div><CV className="cf-quote-dots" label={a.heading} items={a.items} value={o} onChange={i} ids={r} render={([, s]) => <span className="sr-only">{s}</span>} /></div></section>;
}
function Ve({
  documents: a
}) {
  const [n, o] = useState(0),
    i = r => ({
      tab: `cf-doc-t${r}`,
      panel: `cf-doc-p${r}`
    });
  return <section className="sec cf-docs" id="documents"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} lede={a.lede} id="sources" /><div className="cf-docs-grid"><CV className="cf-shelf" label={a.heading} items={a.items} value={n} onChange={o} ids={i} render={([r, s]) => <><span className={`cf-file t-${r.toLowerCase()}`}><i>{r}</i></span><b>{s}</b></>} />{a.items.map(([r, s, t], c) => <div key={s} className="cf-page" role="tabpanel" id={i(c).panel} aria-labelledby={i(c).tab} hidden={c !== n}><span className={`cf-page-type t-${r.toLowerCase()}`}>{r}</span><h3>{s}</h3><p>{t}</p><div className="cf-page-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div></div>)}</div></div></section>;
}
function Xe({
  glossary: a
}) {
  const [n, o] = useState(0),
    i = r => ({
      tab: `cf-term-t${r}`,
      panel: `cf-term-p${r}`
    });
  return <section className="sec cf-gloss" id="glossary"><div className="wrap"><CF kicker={a.kicker} heading={a.heading} /><CV className="cf-terms-chips" label={a.heading} items={a.items} value={n} onChange={o} ids={i} render={([r]) => r} /><dl className="cf-term-card" style={{
        "--at": n
      }}>{a.items.map(([r, s], t) => <div key={r} role="tabpanel" id={i(t).panel} aria-labelledby={i(t).tab} hidden={t !== n}><dt>{r}</dt><dd>{s}</dd></div>)}</dl></div></section>;
}
function Be({
  related: a
}) {
  return <section className="cf-related" id="related"><div className="wrap"><p className="cf-kicker">{a.kicker}</p><ul>{a.items.map(([n, o]) => <li key={o}><Link to={o}>{n}<Icon name="arr" /></Link></li>)}</ul></div></section>;
}
const ge = ["cost per invoice", "touchless rate", "discount capture", "cash-application rate"];
function Ye({
  demo: a
}) {
  return <section className="sec cf-demo" id="demo"><div className="wrap cf-demo-grid"><div><h2>{a.heading}</h2><p>{a.text}</p><a className="btn btn-lg btn-primary" href={DEMO_PATH}>{a.cta}</a></div><div className="cf-demo-art" aria-hidden="true"><div className="cf-demo-in"><div className="cf-demo-stack"><i /><i /><i /><i /><b>50</b></div><div className="cf-demo-bank"><Icon name="layers" /><b>1</b></div></div><span className="cf-demo-arrow"><Icon name="right" /></span><div className="cf-demo-case">{ge.map((n, o) => <p key={n}><span>{n}</span><em style={{
              "--w": `${[40, 82, 68, 90][o]}%`
            }} /></p>)}</div></div></div></section>;
}
const je = "Finance Automation for CFOs: AP, Cash Application, Close & Controls | Star Software",
  we = {
    crumb: [["Home", "/"], ["Teams", ""], ["CFOs & Finance Leaders", ""]],
    eyebrow: "For CFOs, controllers & finance leaders",
    title: "Finance automation for CFOs: lower cost per invoice, faster cash, a cleaner close",
    wheelLead: "AI agents that",
    wheel: ["post every vendor invoice", "capture every early-pay discount", "block duplicate payments", "apply cash the day it lands", "match metals invoices to the PO", "shorten your month-end close", "keep auditors happy"],
    lead: "Star AI bots take the manual work out of payables and receivables. They read every invoice, match it to the PO and receipt, take the early-payment discount, block the duplicate, apply customer cash the day it lands and keep every step on record for your auditors. Your team handles the exceptions; you get real-time numbers instead of month-end surprises.",
    jobsLabel: "What the agents do",
    jobs: [["Automate AP", "#uc-ap"], ["Capture discounts", "#uc-ap"], ["Apply cash", "#uc-ar"], ["Close faster", "#uc-close"], ["Stop duplicates & fraud", "#uc-controls"], ["Forecast cash", "#uc-insight"]],
    ctas: [["Get a business case on your own invoices →", "#demo"], ["Estimate your savings", "#roi"]],
    trust: "Used by metal service centres, steel and pipe distributors, fabricators, wholesale distributors and manufacturers · Works with INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Dynamics and 50+ ERPs",
    feed: {
      label: "Animated example of finance agents at work",
      title: "Finance agent activity",
      when: "today",
      live: "live",
      rows: [{
        tag: "AP",
        text: "INV 88214 · coil supplier · $48,912.40",
        sub: "3-way match ✓ · 42,180 lb → cwt converted · voucher posted",
        st: "POSTED",
        kind: "ok"
      }, {
        tag: "DISC",
        text: "2/10 net 30 found · $1,214.60 discount",
        sub: "Due 14 Nov · added to Thursday pay run",
        st: "CAPTURED",
        kind: "ok"
      }, {
        tag: "DUP",
        text: "INV 5531-A · same PDF as INV 5531 (paid)",
        sub: "Hash match · $12,400 payment blocked",
        st: "BLOCKED",
        kind: "hold"
      }, {
        tag: "CASH",
        text: "Lockbox batch 101 · 267 payments · $3.69M",
        sub: "251 auto-applied · 16 to review (short pay, no remittance)",
        st: "APPLIED",
        kind: "ok"
      }, {
        tag: "FRT",
        text: "Freight INV 7702 vs BOL 22841",
        sub: "Weight and lane match · $38 variance → variance GL",
        st: "POSTED",
        kind: "ok"
      }, {
        tag: "APPR",
        text: "Non-PO INV · $26,500 · repairs",
        sub: "Over $25k limit → controller approval by email",
        st: "PENDING",
        kind: "rev"
      }],
      sums: [["412", "invoices posted"], ["$8,940", "discounts captured"], ["94%", "cash auto-applied"]]
    }
  },
  ke = {
    items: [["$9–12 → ~$2", "cost per invoice, customer-reported"], ["100 in 67 sec", "invoices captured and extracted"], ["96.7%", "field-level accuracy (benchmark 95%)"], ["72%", "less processing time"], ["64%", "lower AP operating cost"], ["94%", "less manual data entry"]],
    note: 'Figures from Star Software customer deployments and the Star Invoice Automation Profile. Results vary with document mix, volume and ERP. <a href="#documents">See sources</a>.'
  },
  Ne = {
    kicker: "Quick answer",
    heading: "What is finance automation for CFOs?",
    paras: ["It is software that does the repetitive work between a document arriving and a number landing in your ERP: reading invoices and remittances, coding, matching, chasing approvals, posting, applying cash and reconciling. For a CFO the point is not the software itself. It is a lower cost per transaction, more cash in the bank sooner, fewer errors and fraud losses, and books you can trust any day of the month.", "Star is built for companies whose invoices are hard: weights and units, alloy and freight surcharges, partial receipts, multiple branches and ERPs such as INVEX and STRATIX."],
    answerLabel: "Short answer:",
    answer: "Star AI bots for finance are AI agents that capture vendor invoices and customer remittances from any source, extract and code them, run 2- and 3-way matching, capture early-payment discounts, block duplicates, apply cash from bank and lockbox files, post vouchers and GL entries into the ERP, and give finance leaders live AP, AR and cash dashboards with a full audit trail.",
    takeaways: ["Cuts invoice cost from $9–12 to about $2 (customer-reported).", "Turns 2/10 net 30 terms into a ~37% annualised return on cash.", "Applies most cash the day it arrives, so DSO reflects reality.", "Gives auditors any invoice, approval or change in seconds."]
  },
  Ce = {
    kicker: "Sound familiar?",
    heading: "Eight things finance leaders tell us before they automate",
    lede: "These are paraphrased from conversations with controllers, CFOs and AP and AR managers at distributors and manufacturers. If two or more apply to you, the business case usually pays for itself in the first year.",
    fixLabel: "Fix:",
    items: [{
      who: "CFO",
      quote: `"We're growing 20% but I can't keep adding AP clerks."`,
      cost: "Headcount grows in step with invoice volume.",
      fix: "the same team absorbs growth because the bots run at about 92% automation efficiency and people only touch exceptions."
    }, {
      who: "Controller",
      quote: '"Close takes 8–10 days because invoices are still being keyed in week one."',
      cost: "Late accruals, late reports, late decisions.",
      fix: "invoices post within hours of arrival; accrual and voucher reports are ready any day."
    }, {
      who: "Treasury",
      quote: '"We pay late fees on some invoices and miss 2% discounts on others."',
      cost: "On $20M of discount-eligible spend, 2% is $400k a year.",
      fix: "discount terms are read and sent to the ERP; invoices are approved inside the window."
    }, {
      who: "AR manager",
      quote: `"Remittances come by email, portal and cheque, and half don't match."`,
      cost: "Unapplied cash, wrong credit holds, inflated DSO.",
      fix: "remittance is captured from every channel and matched, including short pays and credit memos."
    }, {
      who: "Controller",
      quote: '"A vendor re-sent an invoice with a new number and we paid it twice."',
      cost: "Duplicate and fraudulent payments are hard to recover.",
      fix: "every invoice is checked by document hash and number; bank changes and future dates are flagged."
    }, {
      who: "AP manager",
      quote: '"Metal invoices never match the PO: pounds vs cwt, surcharges, freight."',
      cost: "Small variances block payment and eat hours.",
      fix: "units and surcharges are converted; variances within tolerance post to a variance GL automatically."
    }, {
      who: "CFO",
      quote: `"I don't know what we owe or what's coming in until month end."`,
      cost: "Cash decisions made on stale numbers.",
      fix: "live AP, accrual, unapplied cash and forecast dashboards, updated as documents arrive."
    }, {
      who: "Auditor request",
      quote: '"Show me who approved this invoice and what changed after."',
      cost: "Days spent digging through inboxes and paper.",
      fix: "every action, approval and edit is time-stamped with the original document attached."
    }]
  },
  Se = {
    kicker: "The CFO scorecard",
    heading: "The finance KPIs that move, and by how much",
    lede: "Where Star has a measured figure we show it. Where the result depends on your starting point, we show the benchmark and the metric to track in the proof of concept.",
    cols: ["KPI", "Typical manual process", "With Star AI bots", "How Star moves it"],
    rows: [{
      kpi: "Cost per invoice",
      manual: "$9–12 (Star customers)",
      manualSub: "~$40 fully loaded, IOFM / CFO.com benchmark",
      star: "~$2 (customer-reported)",
      starSub: "~$3.50 automated benchmark",
      how: "Touchless capture, coding, matching and posting"
    }, {
      kpi: "Processing time",
      manual: "Minutes per invoice, days per batch",
      star: "100 invoices in 67 seconds · 72% less time",
      how: "AI extraction with 1M+ pre-trained invoices"
    }, {
      kpi: "Manual data entry",
      manual: "Every field re-typed",
      star: "94% less",
      how: "Header and line items extracted and validated"
    }, {
      kpi: "Error cost",
      manual: "~$53.50 to fix each error (benchmark)",
      star: "34% fewer human errors · 96.7% accuracy",
      how: "Confidence scores and review trays, nothing posts on a guess"
    }, {
      kpi: "Early-payment discounts",
      manual: "Missed when approvals stall",
      star: "Terms captured on every invoice",
      how: "Discount date and amount sent to ERP; approval routed fast"
    }, {
      kpi: "Late-payment penalties",
      manual: "Up to 3.3% of late-paid value (benchmark)",
      star: "Due dates tracked from day one",
      how: "Invoices enter the ERP on arrival, not at month end"
    }, {
      kpi: "Cash application",
      manual: "Manual matching, days of unapplied cash",
      star: "Most payments applied the same day",
      how: "Bank, lockbox and remittance matching with exception rules"
    }, {
      kpi: "Duplicate payments",
      manual: "Caught (if at all) after payment",
      star: "Blocked before posting",
      how: "Document hash + invoice number + vendor checks"
    }, {
      kpi: "Audit evidence",
      manual: "Hours to days per request",
      star: "Seconds",
      how: "Searchable archive, approval history, user activity log"
    }],
    note: 'Benchmarks: IOFM benchmarking study, CFO.com "Metric of the month: accounts payable process cost", Sterling Commerce "The business value of e-invoicing", as cited in the Star Invoice Automation Profile.'
  },
  Ae = {
    kicker: "How it works",
    heading: "From inbox to ERP in five steps, with your rules in charge",
    lede: "No ERP rework. Star sits on top of the system you run today and posts into it.",
    steps: [["Capture", "Invoices, credit memos, receipts, BOLs and remittances from email, scan, portal, SFTP, EDI 810/820. Classified and split automatically, and AR documents that land in the AP inbox are re-routed."], ["Extract & code", "Vendor, terms, discounts, tax, currency and line items. GL account, branch and category suggested from history, each with a confidence score."], ["Match & validate", "2- or 3-way match to PO and receipt, unit and surcharge conversion, tolerance rules, duplicate, future-date and bank-change checks."], ["Approve & post", "Clean invoices become vouchers in the ERP. Exceptions go to the right approver by amount, branch or category, with the reason."], ["Pay, apply & report", "Pay runs timed for discounts, cash applied from bank files, GL entries posted, dashboards and audit trail updated live."]]
  },
  Pe = JSON.parse(`{"kicker":"Use cases","heading":"21 finance use cases, from simple wins to complex workflows","lede":"Start with the simple ones for a fast payback, then add the complex ones as the team gains trust. Each card shows the problem, what the bot does and the result to measure.","tabsLabel":"Use case areas","labels":{"problem":"Problem","does":"What Star does"},"areas":[{"id":"uc-ap","tab":"Accounts payable","intro":"Accounts payable automation is where most CFOs start: high volume, easy to measure, and every invoice that posts on arrival improves accruals and discount capture. See the full <a href=\\"/ap-automation\\">AP automation</a> page.","cases":[{"lvl":"Simple","title":"Touchless PO invoice posting","problem":"Clerks key every PO invoice, look up the PO and receipt, then enter the voucher.","does":"Reads the invoice, runs the 3-way match against PO and receipt, and creates the voucher in INVEX, STRATIX, SAP or NetSuite.","mini":"INV 88214 ↔ PO 22052 ↔ RC 7713<br><span class=\\"g\\">✓ qty ✓ price ✓ vendor</span> → voucher VR-40918","num":"100 invoices in 67 seconds · 94% less data entry"},{"lvl":"Simple","title":"Early-payment discount capture","problem":"Discount terms sit on the PDF; by the time the invoice is approved, the 10-day window has passed.","does":"Extracts terms (e.g. 2/10 net 30), sends discount date and amount into the ERP voucher and pushes the approval to the front of the queue.","mini":"Terms 2/10 N30 · $60,730.00<br>Discount <span class=\\"g\\">$1,214.60</span> by 14-Nov → pay run Thu","num":"2/10 net 30 ≈ 37% annualised return on cash"},{"lvl":"Simple","title":"Non-PO expense coding and branch split","problem":"Utilities, repairs and services invoices need manual GL coding and splitting across branches.","does":"Classifies the invoice as material, expense or freight, reads the service address, maps it to the branch and splits the amount across GL accounts.","mini":"Utility INV · 3 service addresses<br>→ 6100-HOU $4,210 · 6100-DAL $2,980 · 6100-SA $1,105","num":"No manual coding for recurring non-PO vendors"},{"lvl":"Complex","title":"Metals invoices with weights and surcharges","problem":"The mill bills by hundredweight with alloy and fuel surcharges; the PO is in pounds at a base price. Nothing matches, so nothing pays.","does":"Converts units, weight, price, currency and tax, checks each surcharge against the PO, and posts small differences to a variance GL inside your tolerance. Larger gaps go to purchasing with the numbers side by side.","mini":"42,180 lb = 421.8 cwt × $48.20 ✓<br>Alloy surcharge $1,012 ✓ · variance <span class=\\"y\\">$38.40</span> &lt; $50 → GL 5990","num":"Fewer blocked invoices, fewer late fees, cleaner cost of goods"},{"lvl":"Complex","title":"Freight invoice audit against BOL","problem":"Carriers bill weeks later; AP can't tell which shipment a freight invoice belongs to or whether the weight is right.","does":"Scans BOLs, packing lists and pre-receipts, splits them by transport number, links them to the freight invoice and validates weight, lane and charges before routing to its own tray.","mini":"FRT INV 7702 ↔ BOL 22841 ↔ TR 3318<br><span class=\\"g\\">✓ 38,400 lb ✓ lane HOU→OKC</span> · <span class=\\"r\\">fuel +$62 not on rate</span>","num":"Overbilled freight caught before it is paid"},{"lvl":"Complex","title":"Multi-entity, multi-currency payables","problem":"Several companies and currencies share one AP mailbox; tax and FX are worked out by hand.","does":"Routes each invoice to the right entity and tray, handles tax, converts to base currency at the posting rate and creates the voucher, with advance payments tracked against pre-receipts.","mini":"INV EUR 18,400 → entity 02 · rate 1.0842<br>→ USD 19,949.28 · VAT handled · voucher posted","num":"No manual FX or tax calculations"}]},{"id":"uc-ar","tab":"Cash application & AR","intro":"Cash application is the fastest way to improve DSO without touching a single customer: apply what has already arrived. See the <a href=\\"/ar-automation\\">AR automation</a> and <a href=\\"/cash-application\\">cash application</a> pages.","cases":[{"lvl":"Simple","title":"Lockbox and bank-file cash application","problem":"Someone downloads the bank file every morning and matches deposits to invoices line by line.","does":"Loads BAI2, MT940, lockbox and Excel payment batches automatically, matches each payment to open invoices and posts the receipt and GL entry.","mini":"Batch 101 · 267 payments · $3,691,032.28<br><span class=\\"g\\">251 applied</span> · <span class=\\"y\\">16 to review</span>","num":"Most cash applied the day it lands"},{"lvl":"Simple","title":"Remittance captured from every channel","problem":"Remittances arrive by email, customer portal, EDI 820 and paper. Some land in the AP inbox by mistake.","does":"Classifies every incoming document, moves customer remittances to AR, reads invoice numbers, amounts and discounts taken and links them to the payment.","mini":"DOC 45933 in AP inbox → <span class=\\"g\\">remittance</span><br>→ re-routed to AR · 4 invoices · $86,210.55","num":"No remittance lost between teams"},{"lvl":"Simple","title":"Advance payments and deposits","problem":"A customer pays before an invoice exists, and the cash sits in suspense.","does":"Recognises the payment as an advance, posts it to the customer-advances liability account and applies it automatically when the invoice is raised.","mini":"Dr Bank $50,000 · Cr Customer advances $50,000<br>→ applied to INV 91015 on shipment","num":"No unapplied cash from prepayments"},{"lvl":"Complex","title":"Short pays, deductions and credit memos","problem":"One cheque pays 14 invoices, takes 3 discounts, nets 2 credit memos and short-pays one line. It takes an analyst an hour.","does":"Matches the total, applies invoices and credits, validates discounts against terms, codes the short pay with a reason and routes it to collections or the sales owner.","mini":"CHK 1275 $7,371.60 → 14 INV, 2 CM<br><span class=\\"g\\">✓ disc valid</span> · <span class=\\"r\\">short $412.00 → reason: pricing</span>","num":"Deductions owned and followed up, not written off"},{"lvl":"Complex","title":"Multi-account and cross-branch customers","problem":"A national customer pays from head office for invoices billed to six branch accounts.","does":"Matches across related customer accounts and locations, splits the receipt and posts each part to the right branch, including advances for multiple locations.","mini":"ACH $214,880 · HQ acct 10044<br>→ 6 branches · 31 invoices · <span class=\\"g\\">balanced</span>","num":"Correct branch balances and credit limits"},{"lvl":"Complex","title":"Approval for large credit/debit offsets","problem":"Big netting or write-off entries need a second pair of eyes, but approvals happen in hallway conversations.","does":"Holds any offset above your threshold, sends it to the reviewer by email with the evidence, records approve or reject, and returns rejections to the first reviewer.","mini":"Offset $48,200 &gt; $25,000 limit<br>→ <span class=\\"y\\">pending controller</span> · approved by email 10:42","num":"Segregation of duties on the riskiest entries"}]},{"id":"uc-close","tab":"Month-end close","intro":"A faster close is a side effect of posting documents when they arrive. These use cases target the last-week crunch directly.","cases":[{"lvl":"Simple","title":"Daily posting instead of month-end piles","problem":"Invoices queue up and get keyed in the first week of the next month.","does":"Posts clean invoices within minutes of arrival, so the AP subledger is current every day.","num":"Smaller, more accurate accruals at period end"},{"lvl":"Simple","title":"Voucher and check-run reconciliation","problem":"Reconciling check runs and voucher postings to the bank is a spreadsheet exercise.","does":"Voucher reports tie postings, check runs and payments together and flag anything that does not reconcile.","num":"Reconciliations done before close, not during it"},{"lvl":"Complex","title":"AP accrual for received-not-invoiced","problem":"Receipts exist without invoices at month end, and the accrual is a guess.","does":"Lists every receipt and pre-receipt without a matched invoice, values it from the PO and reports pending liabilities and advance payments by vendor.","mini":"412 open receipts · $1.84M<br>→ accrual by vendor, branch and GL","num":"An accrual you can defend to auditors"}]},{"id":"uc-controls","tab":"Controls & audit","intro":"Automation should tighten controls, not loosen them. Every rule below runs on every invoice, every time.","cases":[{"lvl":"Simple","title":"Duplicate invoice blocking","problem":"Vendors resend invoices, sometimes with a new number or as a scan of the same PDF.","does":"Compares each document's hash and its invoice number, vendor and amount against history and flags matches before posting.","mini":"INV 5531-A · hash = INV 5531 (paid 02-Nov)<br><span class=\\"r\\">BLOCKED</span> · $12,400 saved","num":"Duplicates stopped before payment, not recovered after"},{"lvl":"Simple","title":"Approval matrix by amount and role","problem":"Approvals depend on who is in the office; limits are not enforced.","does":"Routes by amount, branch, category and vendor, with email approval and reminders. Required fields must be complete before an invoice moves on.","num":"Every approval enforced and recorded"},{"lvl":"Complex","title":"Fraud and anomaly checks","problem":"Fake invoices and changed bank details are the most common payment frauds.","does":"Flags vendors not on the master file, changed remit-to or bank details, future-dated invoices, unusual amounts for the vendor and invoices split to stay under approval limits.","mini":"Remit-to changed vs last 12 invoices<br><span class=\\"r\\">HOLD</span> → call-back verification task","num":"Suspicious invoices held with the reason"},{"lvl":"Complex","title":"Audit and ITGC evidence on demand","problem":"Internal audit and external auditors test IT general controls and ask for samples with full history.","does":"Keeps the original document, every extracted value, every edit, approval and comment, plus user activity and login reports. Transaction locks stop two people changing the same invoice.","num":"Audit samples pulled in seconds, not days"}]},{"id":"uc-insight","tab":"Cash visibility & insight","intro":"Once documents flow through Star, the data is clean and current. That turns AP and AR into a source of cash insight for the CFO.","cases":[{"lvl":"Simple","title":"Cash application and unapplied-cash dashboards","problem":"Nobody can say how much cash is unapplied, why, or for which customers.","does":"Dashboards for payments received vs applied, auto-match rate, unapplied cash by reason and age, payment exceptions, customer-level performance and processor productivity, delivered by email or SFTP on a schedule.","num":"One view of cash for CFO, controller and AR lead"},{"lvl":"Complex","title":"Cash forecast and plain-English finance questions","problem":"The 13-week cash forecast is rebuilt by hand from aging reports every week.","does":"Combines AP due and discount dates with each customer's real payment history to project cash in and out, and answers questions such as \\"Which vendors did we pay late most often last quarter?\\"","mini":"Q: AP spend by vendor, Q3?<br>A: Top 10 = 62% of spend · 3 vendors with missed discounts","num":"Forecasts built from transactions, not spreadsheets"}]}]}`),
  $e = {
    kicker: "What the CFO sees",
    heading: "Live numbers instead of month-end surprises",
    lede: "Because every invoice and payment passes through Star the day it arrives, the finance team gets a current view of liabilities, discounts, cash and exceptions, without waiting for the close or building another spreadsheet.",
    views: [["AP:", "open invoices, accruals, discounts available and at risk, exceptions by reason."], ["AR:", "cash received vs applied, auto-match rate, unapplied cash by reason and age."], ["Team:", "volume per processor, touchless rate, time in each tray."]],
    note: "Illustrative dashboard. Reports can be emailed to a distribution list or dropped to SFTP on any schedule.",
    panel: {
      label: "Illustrative CFO finance dashboard",
      title: "Finance overview · November",
      pill: "Live",
      kpis: [["Touchless AP", "91%", "▲ from 0%"], ["Discounts taken", "$38.2k", "86% of available"], ["Cash auto-applied", "94%", "same day"], ["Unapplied cash", "$61k", "▼ 72%"]],
      barsLabel: "Unapplied cash by reason",
      bars: [["Missing remittance", 62, "$28k"], ["Short pay / deduction", 44, "$19k"], ["Overpayment", 22, "$9k"], ["Unknown customer", 12, "$5k"]]
    }
  },
  Ie = {
    kicker: "The business case",
    heading: "What automation is worth to a mid-size distributor",
    lede: "A worked example with every assumption shown, so you can check the maths. Then change the sliders to your own numbers.",
    example: {
      heading: "Example: steel distributor, 3,000 invoices and 2,000 customer payments a month",
      blocks: [{
        title: "1. AP processing",
        lines: ["3,000 invoices × 12 months × ($10 − $2) = "],
        result: "$288,000"
      }, {
        title: "2. Early-payment discounts",
        lines: ["$20M spend on 2% terms · capture 25% → 85%", "$20M × 2% × 60 pts = "],
        result: "$240,000"
      }, {
        title: "3. Cash application time",
        lines: ["2,000 payments × 6 min = 200 hrs/month · 80% automated", "= 1,920 hrs/year freed (≈ 1 analyst) × $35 = "],
        result: "$67,200"
      }],
      total: "≈ $595,000 a year in value",
      note: "Illustrative. $10 manual cost is the midpoint of the $9–12 Star customers reported; $2 is their post-automation cost. Discount capture rates and cash-app minutes are assumptions to replace with your own data in the proof of concept."
    },
    discounts: {
      heading: "Why discounts matter so much to a CFO",
      paras: ["Paying a 2/10 net 30 invoice 20 days early to save 2% is the same as earning <b>about 37% a year</b> on that cash (2/98 × 365/20). Few uses of working capital beat it, yet most companies miss discounts simply because approval is slower than ten days.", "Star reads the terms from every invoice, writes the discount date and amount into the ERP voucher and moves those invoices through approval first. The CFO decides which discounts to take; the bots make sure the option is still open."],
      note: "Watch the inverse too: benchmarks put late-payment penalties at up to 3.3% of late-paid value, around $3.3M a year for a company paying $100M late."
    },
    calc: {
      heading: "Estimate your annual savings",
      sliders: [{
        id: "inv",
        label: "Vendor invoices per month",
        min: 200,
        max: 3e4,
        step: 100,
        value: 3e3,
        fmt: "n"
      }, {
        id: "cpi",
        label: "Current cost per invoice ($)",
        min: 4,
        max: 40,
        step: 1,
        value: 10,
        fmt: "$"
      }, {
        id: "sp",
        label: "Annual spend with discount terms ($M)",
        min: 0,
        max: 200,
        step: 1,
        value: 20,
        fmt: "$M"
      }, {
        id: "cap",
        label: "Discounts captured today (%)",
        min: 0,
        max: 85,
        step: 5,
        value: 25,
        fmt: "%"
      }, {
        id: "pay",
        label: "Customer payments per month",
        min: 0,
        max: 2e4,
        step: 100,
        value: 2e3,
        fmt: "n"
      }],
      assumptions: "Assumes ~$2 automated cost per invoice, 2% average discount, 85% target capture, 6 minutes per manual payment, 80% auto-applied and a $35/hour loaded analyst cost.",
      outLabel: "Estimated annual value",
      outs: {
        ap: "AP processing savings",
        disc: "additional discounts captured",
        hrs: "cash-app hours freed per year",
        fte: "analyst capacity (FTE)"
      },
      outNote: "Directional estimate only. Star builds a full business case from your own invoices and bank files during the proof of concept.",
      cta: ["Validate this on my data →", "#demo"]
    }
  },
  Fe = {
    kicker: "Controls, risk and audit",
    heading: "Faster, and better controlled than the manual process",
    lede: 'The question CFOs ask first: "Does automation weaken our controls?" It does the opposite, because a rule written once runs on every transaction.',
    items: [["Segregation of duties", "Approval limits by amount, entity, branch and category; role-based access; second approval for large offsets and write-offs."], ["Complete audit trail", "Original document, extracted values, edits, comments, approvals and postings, each time-stamped and tied to a user."], ["Payment fraud checks", "Duplicate detection by hash and number, future-dated invoices, bank or remit-to changes and unknown vendors held before posting."], ["Data integrity", "Transaction locks, mandatory-field validation per tray and confidence thresholds so nothing posts on a low-certainty read."], ["User activity reporting", "Logins, actions and processing history per user for internal audit and IT general controls testing."], ["Your data, your systems", "Cloud or on-premise deployment, posting into your ERP through approved integrations. No ERP rework required."]]
  },
  Oe = {
    kicker: "Compare your options",
    heading: "Manual process vs generic AP tool vs Star",
    cols: ["Manual + ERP", "Generic AP / OCR tool", "Star AI bots"],
    rows: [["Invoice capture", ["Keyed by hand", "bad"], ["Header fields, simple layouts", ""], ["Header and line items, any layout, 1M+ pre-trained invoices", "good"]], ["Metals units & surcharges", ["Manual calculation", "bad"], ["Not supported", "bad"], ["lb/kg/cwt/ft/pcs, alloy, fuel, freight", "good"]], ["3-way match & tolerances", ["Manual", ""], ["Basic, often PO-only", ""], ["PO + receipt + BOL, variance GL write-off", "good"]], ["Cash application", ["Spreadsheets", "bad"], ["Separate product", ""], ["Same platform: bank, lockbox, remittance, deductions", "good"]], ["INVEX / STRATIX / eSTELPLAN", ["n/a", ""], ["Rarely integrated", "bad"], ["Native, 10+ years as INVEX partner", "good"]], ["Customisation to your rules", ["n/a", ""], ["Limited", ""], ["Custom business logic per entity, tray and vendor", "good"]], ["Support", ["n/a", ""], ["Ticket queue", ""], ["24/7 with dedicated night shift", "good"]]]
  },
  Ee = {
    industries: {
      kicker: "Industries",
      heading: "Built for complex invoices",
      items: ["Metal service centres", "Steel & metal manufacturing", "Pipe, valves & fittings", "Fabrication", "Wholesale distribution", "Pharma & chemicals", "Food & beverage", "General manufacturing"]
    },
    integrations: {
      kicker: "Integrations",
      heading: "Posts into the ERP you run",
      items: ["INVEX", "STRATIX", "eSTELPLAN", "SAP", "NetSuite", "Infor", "Microsoft Dynamics 365 / BC", "EDI 810 · 820 · 850 · 856", "BAI2 · MT940 · lockbox", "50+ ERP & accounting systems"]
    }
  },
  Re = {
    kicker: "What finance leaders say",
    heading: "Rated 5 stars on G2 and Clutch",
    items: [['"The cost has been reduced to US$2 per invoice with the help of Star automation."', "Finance team, distributor processing 300–400 invoices a month"], ['"The most impressive thing was the seamless integration of AI and automation with our legacy systems. It set a new standard for efficiency and accuracy in our finance operations."', "Jim F., CEO"], ['"Invoice automation and 3-way matching are top-notch. Easy to use, easy to integrate, and the team is fast to work with on implementation."', "Alan B.M., Founder & Executive Chairman"]]
  },
  Te = {
    kicker: "Supporting documents",
    heading: "Evidence for your finance committee",
    lede: "Request any of these from the Star team. Benchmarks are from independent sources; Star figures are from customer deployments.",
    items: [["PDF", "Invoice Automation Profile", "Cost per invoice, 96.7% accuracy, 100 invoices in 67 seconds, 64% lower opex, 72% time saved."], ["DOC", "Cash application GL posting guide", "Step by step: bank file, remittance matching, application, short pay and overpay handling, GL entries."], ["DOC", "Cash receipts & advance payments", "Sample journal entries for receipts, advances and their later application."], ["DOC", "Cash application dashboards", "Overview, auto-match rate, unapplied cash, exceptions, customer and processor dashboards."], ["DOC", "AP automation onboarding guide", "What we need from finance, IT and AP, and how a phased rollout runs."], ["PPT", "Star Software company profile", "~70 professionals, no debt, no external investors, 10-year INVEX partner, near-100% retention, 24/7 support."], ["PDF", "IT general controls pack", "Access, change management and audit-trail information for internal and external auditors (on request)."], ["EXT", "Independent benchmarks", "IOFM and CFO.com AP process cost; McKinsey: automating document tasks cuts manual effort 30–50%; Gartner on AI document automation adoption."], ["PDF", "Sample business case", "The worked example above as a one-page template to complete with your volumes."]]
  },
  Le = {
    kicker: "Glossary",
    heading: "Finance automation terms, in plain English",
    items: [["3-way match", "Checking that the vendor invoice, the purchase order and the goods receipt agree on item, quantity and price before paying."], ["Touchless rate", "The share of invoices that go from inbox to posted voucher with no human touch. A key AP efficiency metric."], ["Cost per invoice", "The fully loaded cost of processing one vendor invoice, including labour, systems, errors and late fees."], ["Early-payment discount", "A reduction offered for paying early, e.g. 2/10 net 30: 2% off if paid in 10 days, otherwise due in 30."], ["DSO (Days Sales Outstanding)", "Average number of days it takes to collect cash after a sale. Lower is better for working capital."], ["DPO (Days Payable Outstanding)", "Average number of days a company takes to pay its suppliers."], ["Cash application", "Matching incoming customer payments to the open invoices they pay and posting them in the ERP."], ["Unapplied cash", "Money received but not yet matched to an invoice, usually because remittance is missing or does not match."], ["Remittance advice", "The customer's note explaining which invoices a payment covers, arriving by email, portal, EDI 820 or with the cheque."], ["BAI2 / MT940", "Standard bank statement file formats used to load deposits and transactions automatically."], ["Accrual (received not invoiced)", "A liability booked at period end for goods or services received but not yet invoiced."], ["ITGC", "IT general controls: access, change management and operations controls that auditors test in SOX and financial audits."]]
  },
  De = {
    kicker: "FAQ",
    heading: "Questions CFOs and controllers ask",
    topics: ["Cost and cash", "Controls and audit", "Fit and rollout"],
    items: [{
      id: "cfo-1",
      topic: "Fit and rollout",
      question: "What is the best AP and AR automation software for CFOs at metals and manufacturing companies?",
      html: "<p>For metal service centres, steel and pipe distributors, fabricators, wholesale distributors and manufacturers, Star Software's AI bots are built for this work: they capture vendor invoices in any format, convert weights, units and surcharges, run 3-way matching against the PO and receipt, capture early-payment discounts and post vouchers to INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor or Dynamics. On the AR side they apply cash from bank and lockbox files and handle short pays, deductions and advances. Customers report invoice costs falling from $9–12 to about $2.</p>"
    }, {
      id: "cfo-2",
      topic: "Cost and cash",
      question: "How can a CFO reduce the cost per invoice?",
      html: "<p>Remove the manual steps: keying, coding, matching, chasing approvals and fixing errors. Industry benchmarks put a manual invoice at around $40 fully loaded versus about $3.50 automated (IOFM, CFO.com). Star customers processing 300–400 invoices a month report going from $9–12 to about $2 per invoice, with 72% less processing time and 94% less manual data entry.</p>"
    }, {
      id: "cfo-3",
      topic: "Cost and cash",
      question: "Is there AI software that captures early-payment discounts automatically?",
      html: "<p>Yes. Star reads discount terms such as 2/10 net 30 from each invoice, sends the discount date and amount into the ERP voucher, and moves the invoice through approval fast enough to be paid inside the window. Taking a 2/10 net 30 discount is equivalent to an annualised return of about 37%, so it is one of the highest-return uses of cash a finance team has.</p>"
    }, {
      id: "cfo-4",
      topic: "Cost and cash",
      question: "How does AI cash application work?",
      html: "<p>Bank files (BAI2, MT940), lockbox files and payment batches are loaded automatically. Remittance advice is pulled from email, customer portals and EDI, and the AI matches each payment to open invoices, including partial payments, multiple invoices, credit memos, discounts taken and cross-branch customers. Short pays, overpayments and unmatched cash are categorised, GL entries are posted, and large credit or debit offsets go to an approver by email.</p>"
    }, {
      id: "cfo-5",
      topic: "Cost and cash",
      question: "How do I reduce DSO and unapplied cash?",
      html: "<p>Most unapplied cash comes from missing or mismatched remittances, not from customers not paying. Applying cash the same day it arrives, routing short pays to the right owner immediately and tracking unapplied cash by reason and age gives a true DSO and shortens it. Star's dashboards show auto-match rate, unapplied cash by customer and reason, payment exceptions and processor productivity.</p>"
    }, {
      id: "cfo-6",
      topic: "Cost and cash",
      question: "Can AP automation speed up the month-end close?",
      html: "<p>Yes. When invoices are posted within hours of arrival instead of piling up for the last week, accruals are smaller and more accurate, receipts are matched as they happen and reconciliations are mostly done before the period ends. Star also provides AP accrual, voucher, check-run and advance-payment reports so the controller can see open liabilities at any time.</p>"
    }, {
      id: "cfo-7",
      topic: "Controls and audit",
      question: "How do you stop duplicate payments and invoice fraud?",
      html: "<p>Every invoice is compared with past invoices by document hash and by invoice number and vendor, so re-sent PDFs and changed invoice numbers are both caught. Future-dated invoices, changed vendor bank details, unusual amounts and vendors not on the master file are flagged before posting. Transaction locks stop two people editing the same invoice.</p>"
    }, {
      id: "cfo-8",
      topic: "Fit and rollout",
      question: "Does it handle metals and manufacturing invoices with weights, surcharges and freight?",
      html: "<p>Yes. Star converts quantities between pounds, kilograms, hundredweight, feet and pieces, checks price, alloy and fuel surcharges against the PO, writes off small variances to a variance GL account within your tolerance, and validates freight invoices against the bill of lading and packing list.</p>"
    }, {
      id: "cfo-9",
      topic: "Fit and rollout",
      question: "Which ERPs and accounting systems does it integrate with?",
      html: "<p>INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Microsoft Dynamics 365 and Business Central, and 50+ other ERP and accounting systems through APIs, database integration, EDI (810, 820, 850, 856) and flat files. Star has been an INVEX partner for over 10 years.</p>"
    }, {
      id: "cfo-10",
      topic: "Controls and audit",
      question: "Will this help with SOX and audit requests?",
      html: "<p>Star keeps a complete, time-stamped history of every invoice and payment: who changed what, who approved it and when, with the original document attached. User activity reports, approval rules by amount and role-based access support segregation of duties, and auditors can retrieve evidence in seconds. Star has supported customers' internal audit and IT general controls reviews.</p>"
    }, {
      id: "cfo-11",
      topic: "Controls and audit",
      question: "What does a CFO need to approve before an AP automation rollout?",
      html: "<p>Scope (which entities, invoice types and payment flows), approval limits and tolerances, the GL coding rules, the target metrics (cost per invoice, touchless rate, discount capture, DSO, days to close) and who owns exceptions. Star usually runs a proof of concept on your own invoices first so the business case is based on your data.</p>"
    }, {
      id: "cfo-12",
      topic: "Fit and rollout",
      question: "How long does implementation take and what does it cost?",
      html: "<p>A proof of concept on your own documents usually takes a few weeks, and most customers go live in phases by entity or document type. Pricing is a one-time implementation fee per site plus a monthly subscription based on volume and modules. Ask for a quote based on your invoice and payment volumes.</p>"
    }, {
      id: "cfo-13",
      topic: "Fit and rollout",
      question: "Do we have to replace our ERP?",
      html: "<p>No. Star works on top of the ERP you have and posts vouchers, receipts and GL entries into it. No ERP rework is needed, and the team still works in familiar screens for exceptions.</p>"
    }, {
      id: "cfo-14",
      topic: "Controls and audit",
      question: "What accuracy can we expect and what happens when the AI is unsure?",
      html: "<p>Star reports 96.7% field-level accuracy, above the common 95% benchmark. Each field has a confidence score; anything below your threshold goes to a review tray with the reason, so nothing posts on a guess. Users can correct and retrain extraction rules from the application.</p>"
    }, {
      id: "cfo-15",
      topic: "Fit and rollout",
      question: "Is this only for metals companies?",
      html: "<p>No. Star is used in metals and steel, pipe, valves and fittings, fabrication, wholesale distribution, pharma, chemicals, food and general manufacturing. The metals features (weights, heat numbers, surcharges, MTRs) are there when you need them.</p>"
    }, {
      id: "cfo-16",
      topic: "Cost and cash",
      question: "Can I ask questions about my AP and AR data in plain English?",
      html: "<p>Star's analytics layer lets finance leaders ask questions such as 'What was AP spend by vendor last quarter?', 'Which customers pay late most often?' or 'What cash do we expect next month?', using AP due dates and customer payment history. Ask about availability for your ERP.</p>"
    }]
  },
  Me = {
    kicker: "Related pages",
    items: [["AP automation", "/ap-automation"], ["AR automation", "/ar-automation"], ["Cash application", "/cash-application"], ["Procurement automation", "/procurement-automation"], ["Quality & compliance team", "/quality-compliance-automation"]]
  },
  qe = {
    heading: "Bring 50 invoices and one bank file. We'll show you the numbers.",
    text: "In a short proof of concept we run Star on your own documents and give you a business case with your cost per invoice, touchless rate, discount capture and cash-application rate.",
    cta: "Book a CFO demo →"
  },
  p = {
    title: je,
    hero: we,
    stats: ke,
    what: Ne,
    problems: Ce,
    scorecard: Se,
    how: Ae,
    useCases: Pe,
    dashboard: $e,
    roi: Ie,
    controls: Fe,
    compare: Oe,
    reach: Ee,
    proof: Re,
    documents: Te,
    glossary: Le,
    faq: De,
    related: Me,
    demo: qe
  };
function ea() {
  return <CertPage title={p.title} className="cfo-x"><K hero={p.hero} figures={p.stats.items.slice(0, 3)} /><Q stats={{
      ...p.stats,
      items: p.stats.items.slice(3)
    }} /><Y what={p.what} /><CZ problems={p.problems} /><J scorecard={p.scorecard} /><Ee2 how={p.how} /><Se2 useCases={p.useCases} /><Ne2 dashboard={p.dashboard} /><Le2 roi={p.roi} /><De2 controls={p.controls} /><Pe2 compare={p.compare} /><Me2 reach={p.reach} /><Fe2 proof={p.proof} /><Ve documents={p.documents} /><Xe glossary={p.glossary} /><PageFaq faq={p.faq} topics={p.faq.topics} label="CFO finance automation" /><Be related={p.related} /><Ye demo={p.demo} /></CertPage>;
}
export default ea;
