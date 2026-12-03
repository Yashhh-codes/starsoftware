// Ported from the live site (starsoftware.co), chunk QualityPreview-eqaMjOq7.js.
import React, { useState, useEffect, useRef, createElement } from 'react';
import { Link } from 'react-router-dom';
import { TRAILS } from '../Breadcrumb';
import { CertPage } from '../CertPage';
import { DEMO_PATH } from '../core';
import { PageFaq, toFaqItems } from '../Faq';
import '../Footer';
import { keepInPlace } from '../keepInPlace';
import { ProductHero, HeroPanel, HeroChip } from '../ProductHero';
import { useAutoSteps, AutoStepsToggle, LiveRegion } from '../useAutoSteps';
import { useReducedMotion, Icon } from '../useHomeMotion';
import { useLoop } from '../useLoop';
import '../useMotion';
import './QualityPage.page.css';

/* empty css                      */const j = "Quality and compliance automation",
  k = "Quality and compliance",
  H = {
    ok: "ok",
    hold: "warn",
    rev: "brand"
  },
  N = t => t.charAt(0) + t.slice(1).toLowerCase();
function CC({
  lead: t,
  words: s
}) {
  const a = useReducedMotion(),
    [i, r] = useState(0);
  return useEffect(() => {
    if (a) return;
    const n = setInterval(() => r(c => (c + 1) % s.length), 2200);
    return () => clearInterval(n);
  }, [a, s.length]), <><span>{t}</span>{" "}<span className="qc-wheel-w" aria-hidden="true"><span key={i}>{s[i]}</span></span><span className="sr-only">{s.join(", ")}</span></>;
}
function B({
  hero: t,
  figures: s
}) {
  const {
      feed: a
    } = t,
    i = t.title.startsWith(j) ? t.title.slice(j.length).replace(/^,\s*/, "") : null,
    r = t.ctas.map(([o, m]) => [o.replace(/\s*→$/, ""), m]),
    [n] = a.rows,
    c = a.rows.find(o => o.tone === "hold");
  return <ProductHero className="qc-ph" trail={TRAILS.team("Quality & Compliance")} eyebrow={t.eyebrow} title={i !== null ? <><em>{k}</em>{j.slice(k.length)}</> : t.title} tagline={<>{i}<span className="ph-sub-2"><CC lead={t.wheelLead} words={t.wheel} /></span></>} lead={t.lead} ctas={r} figures={s} more={<div className="ph-links" aria-label={t.jobsLabel} role="group">{t.jobs.map(([o, m]) => <a key={o} href={m}>{o}</a>)}</div>} visual={<><HeroPanel title={`${a.title} · ${a.when}`} status={a.live} label={a.label} kpis={a.sum} rows={a.rows.map(o => ({
      ic: o.tag,
      title: o.text,
      sub: o.small,
      st: o.status,
      tone: H[o.tone] || "ok"
    }))} /><HeroChip at="top" tone="ok" icon="check" title={N(n.status)} note={n.text} />{c && <HeroChip at="bottom" tone="warn" icon="alert" title={N(c.status)} note={c.text} />}</>} after={<div className="wrap"><p className="qc-trust">{t.trust}</p></div>} />;
}
function U({
  stats: t
}) {
  return <section className="qc-stats" aria-label="Results in numbers"><div className="wrap"><ul className="qc-stats-row">{t.items.map(([s, a]) => {
          const [i, r] = s.split(" → ");
          return <li key={a}>{r ? <b><s>{i}</s>{" "}<span aria-hidden="true">→</span>{" "}{r}</b> : <b>{s}</b>}<span>{a}</span></li>;
        })}</ul><p className="qc-stats-note">{t.note}{" "}<a href={t.noteLink[1]}>{t.noteLink[0]}</a>.</p></div></section>;
}
function CP({
  kicker: t,
  heading: s,
  lede: a,
  id: i,
  className: r = ""
}) {
  return <div className={`qc-head ${r}`}>{t && <p className="qc-kicker">{t}</p>}<h2 id={i}>{s}</h2>{a && <p className="qc-lede">{a}</p>}</div>;
}
function f(t, s, a = 0) {
  const [i, r] = useState(a),
    n = useRef([]),
    c = u => {
      var g;
      r(u), (g = n.current[u]) == null || g.focus();
    },
    o = u => {
      const g = {
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        ArrowLeft: i - 1,
        ArrowUp: i - 1,
        Home: 0,
        End: t - 1
      };
      u.key in g && (u.preventDefault(), c((g[u.key] + t) % t));
    },
    m = u => ({
      id: `${s}-t${u}`,
      type: "button",
      role: "tab",
      "aria-selected": u === i,
      "aria-controls": `${s}-p`,
      tabIndex: u === i ? 0 : -1,
      style: {
        "--i": u
      },
      onClick: g => {
        keepInPlace(g.currentTarget), r(u);
      },
      onKeyDown: o,
      ref: g => {
        n.current[u] = g;
      }
    }),
    x = {
      id: `${s}-p`,
      role: "tabpanel",
      "aria-labelledby": `${s}-t${i}`,
      tabIndex: 0,
      style: {
        "--at": i
      }
    };
  return {
    on: i,
    setOn: r,
    tab: m,
    panel: x
  };
}
function V({
  lines: t,
  className: s = ""
}) {
  return <p className={`qc-mini ${s}`}>{t.map((a, i) => <React.Fragment key={i}>{i > 0 && <br />}{a.map(([r, n], c) => n ? <span key={c} className={`qc-${n}`}>{r}</span> : <React.Fragment key={c}>{r}</React.Fragment>)}</React.Fragment>)}</p>;
}
function CY({
  tone: t,
  children: s
}) {
  return <span className={`qc-pill${t ? ` is-${t}` : ""}`}>{s}</span>;
}
function X({
  item: t
}) {
  return <article className="qc-case"><CY tone={t.tone}>{t.level}</CY><h3>{t.title}</h3><dl>{t.pairs.map(([s, a], i) => <div key={s} className={i === 0 ? "is-problem" : "is-bot"}><dt>{s}</dt><dd>{a}</dd></div>)}</dl>{t.mini && <V lines={t.mini} />}<p className="qc-num"><span aria-hidden="true" />{t.num}</p></article>;
}
function R({
  items: t,
  id: s,
  label: a
}) {
  const i = f(t.length, s);
  return <div className="qc-picker"><div className="qc-picker-list" role="tablist" aria-label={a} aria-orientation="vertical">{t.map((r, n) => <button key={r.title} {...i.tab(n)}><small>{r.level}</small><b>{r.title}</b></button>)}</div>{createElement("div", {
      className: "qc-picker-panel",
      ...i.panel,
      key: i.on
    }, <X item={t[i.on]} />)}</div>;
}
const G = [["C", "0.21", "≤ 0.30"], ["Mn", "0.92", "0.29–1.06"], ["Yield", "34.1 ksi", "≥ 36"], ["Tensile", "62 ksi", "58–80"], ["Elong.", "27%", "≥ 22"]];
function Y({
  on: t
}) {
  return <div className={`qc-cert is-s${t}`} aria-hidden="true"><div className="qc-cert-sheet"><p className="qc-cert-h"><b>MILL TEST REPORT</b><span>Heat K71542 · A36</span></p><ul>{G.map(([s, a, i], r) => <li key={s} className={r === 2 ? "is-fail" : void 0} style={{
          "--i": r
        }}><span>{s}</span><b>{a}</b><em>{i}</em><i>{r === 2 ? <Icon name="x" /> : <Icon name="check" />}</i></li>)}</ul><p className="qc-cert-count"><b>100+</b> fields</p><span className="qc-cert-stamp">ON HOLD</span><p className="qc-cert-audit"><Icon name="user" />Approved · QA · 09:42</p></div><ul className="qc-cert-trace"><li>Receipt RCV 55190</li><li>3 bins</li><li>SO 44812 · 44830 · 44877</li></ul></div>;
}
function CZ({
  what: t
}) {
  const s = f(t.takeaways.length, "qc-what");
  return <section className="sec qc-what" id="what"><div className="wrap qc-what-grid"><div><CP kicker={t.kicker} heading={t.heading} lede={t.text} /><p className="qc-answer"><b>{t.answerLabel}</b>{" "}{t.answer}</p></div><div className="qc-what-vis"><div className="qc-what-panel" {...s.panel} tabIndex={-1}><Y on={s.on} /><p className="sr-only">{t.takeaways[s.on]}</p></div><div className="qc-take" role="tablist" aria-label="Takeaways" aria-orientation="vertical">{t.takeaways.map((a, i) => <button key={a} {...s.tab(i)}><i>{i + 1}</i>{a}</button>)}</div></div></div></section>;
}
function K({
  problems: t
}) {
  const s = f(t.items.length, "qc-prob"),
    a = t.items[s.on];
  return <section className="sec qc-prob" id="problems"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} lede={t.lede} /><div className="qc-prob-grid"><div className="qc-prob-quotes" role="tablist" aria-label="Problems" aria-orientation="vertical">{t.items.map((i, r) => <button key={i.title} {...s.tab(r)}>{i.quote}</button>)}</div>{createElement("div", {
          className: "qc-prob-panel",
          ...s.panel,
          key: s.on
        }, <div className="qc-prob-before"><p className="qc-prob-q">{a.quote}</p><h3>{a.title}</h3><p>{a.text}</p></div>, <span className="qc-prob-arrow" aria-hidden="true"><Icon name="right" /></span>, <div className="qc-prob-after"><span className="qc-prob-ic" aria-hidden="true"><Icon name="check" /></span><p><b>{t.fixLabel}</b>{" "}{a.fix}</p></div>)}</div></div></section>;
}
function J({
  ba: t
}) {
  const [s, a, i] = t.cols;
  return <section className="sec qc-ba" id="before-after"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><table className="qc-ba-table"><thead><tr><th scope="col">{s}</th><th scope="col">{a}</th><th scope="col">{i}</th></tr></thead><tbody>{t.rows.map(([r, n, c]) => <tr key={r}><th scope="row">{r}</th><td className="is-bad" data-label={a}><i aria-hidden="true"><Icon name="x" /></i>{n}</td><td className="is-good" data-label={i}><i aria-hidden="true"><Icon name="check" /></i>{c}</td></tr>)}</tbody></table></div></section>;
}
const _ = 4e3;
function Z() {
  return <div className="qc-hv qc-hv-cap"><ul>{["Email", "Scanner", "Supplier portal", "SFTP", "EDI/XML", "Upload"].map((t, s) => <li key={t} style={{
        "--i": s
      }}>{t}</li>)}</ul><span className="qc-hv-pipe" /><div className="qc-hv-split"><span className="qc-hv-doc is-big">40 pp</span><span className="qc-hv-arr"><Icon name="right" /></span><span className="qc-hv-docs">{["Heat A", "Heat B", "Heat C"].map((t, s) => <span key={t} className="qc-hv-doc" style={{
          "--i": s
        }}>{t}</span>)}</span></div></div>;
}
function ee() {
  const t = [["Heat", "K71542", 99], ["Grade", "A36", 98], ["C", "0.21", 97], ["Yield", "34.1 ksi", 96], ["Revision", "A36-19", 86]];
  return <ul className="qc-hv qc-hv-ext">{t.map(([s, a, i], r) => <li key={s} className={i < 90 ? "is-low" : void 0} style={{
      "--i": r,
      "--c": `${i}%`
    }}><span>{s}</span><b>{a}</b><em><i /></em><small>{i}%</small></li>)}</ul>;
}
function te() {
  return <div className="qc-hv qc-hv-ver"><span className="qc-hv-doc is-cert">Certificate</span><ul>{["PO", "ASTM / ASME / API / USP", "Customer's spec"].map((t, s) => <li key={t} style={{
        "--i": s
      }}><i><Icon name="check" /></i>{t}</li>)}</ul></div>;
}
function se() {
  return <ul className="qc-hv qc-hv-dec"><li className="is-ok"><b>Pass</b><Icon name="right" /><span>release</span></li><li className="is-bad"><b>Fail</b><Icon name="right" /><span>hold receipt</span></li><li className="is-warn"><b>{"<90%"}</b><Icon name="right" /><span>human review</span></li></ul>;
}
function ae() {
  return <div className="qc-hv qc-hv-int"><div className="qc-hv-erp"><b>ERP · INVEX QDS</b><span>Heat K71542</span><span>Receipt · inventory</span></div><div className="qc-hv-arch"><b>Archive</b>{["created", "verified", "approved"].map((t, s) => <span key={t} style={{
        "--i": s
      }}><Icon name="clock" />{t}</span>)}</div></div>;
}
const ie = [Z, ee, te, se, ae];
function Re2({
  how: t
}) {
  const s = useRef(null),
    a = f(t.steps.length, "qc-how"),
    i = useAutoSteps(s, {
      count: t.steps.length,
      setAt: a.setOn
    }),
    r = m => i.pick(m, `Step ${m + 1} of ${t.steps.length}: ${t.steps[m][0]}. ${t.steps[m][1]}`),
    [n, c] = t.steps[a.on],
    CO = ie[a.on];
  return <section className="sec qc-how" id="how" ref={s} data-auto={i.running ? "run" : "hold"} {...i.focusProps}><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><div className="qc-how-stage" {...i.hoverProps}><div className="qc-how-rail" role="tablist" aria-label="Steps">{t.steps.map(([m], x) => <button key={m} {...a.tab(x)} onClick={u => {
            keepInPlace(u.currentTarget), r(x);
          }} className={x < a.on ? "is-done" : void 0}><i>{x + 1}</i><span>{m}</span>{i.auto && x === a.on && <b className="qc-prog" aria-hidden="true"><em style={{
                "--dur": `${_}ms`
              }} onAnimationEnd={i.onProgressEnd} /></b>}</button>)}</div>{createElement("div", {
          className: "qc-how-panel",
          ...a.panel,
          key: a.on
        }, <div className="qc-how-copy"><p className="qc-how-n">{String(a.on + 1).padStart(2, "0")} / 05</p><h3>{n}</h3><p>{c}</p><div className="qc-how-nav"><button type="button" className="qc-round" onClick={() => r(Math.max(0, a.on - 1))} disabled={a.on === 0} aria-label="Previous step"><Icon name="left" /></button><button type="button" className="qc-round" onClick={() => r(Math.min(t.steps.length - 1, a.on + 1))} disabled={a.on === t.steps.length - 1} aria-label="Next step"><Icon name="right" /></button></div></div>, <div className="qc-how-vis" aria-hidden="true"><CO /></div>)}</div>{i.auto && <AutoStepsToggle className="qc-auto" stopped={i.stopped} onToggle={i.toggle} />}<LiveRegion text={i.said} /></div></section>;
}
function Ne2({
  uc: t
}) {
  const s = f(t.groups.length, "qc-uc"),
    a = t.groups[s.on];
  return <section className="sec qc-uc" id="use-cases"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} lede={t.lede} /><div className="qc-seg" role="tablist" aria-label={t.tabsLabel}>{t.groups.map((i, r) => <button key={i.label} {...s.tab(r)}>{i.label}</button>)}</div>{createElement("div", {
        ...s.panel,
        key: s.on,
        className: "qc-uc-panel"
      }, <R items={a.items} id={`qc-uc-${s.on}`} label={a.label} />, a.note && <p className="qc-note">{a.note}</p>)}</div></section>;
}
function Ce2({
  loop: t
}) {
  const s = useRef(null),
    [a] = useLoop(s, t.timeline.length, {
      gap: 1e3,
      hold: 4e3
    });
  return <section className="sec qc-loop" id="ncr-scar-capa"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} lede={t.lede} className="is-wide" /><div className="qc-loop-grid"><div><p className="qc-answer"><b>{t.answerLabel}</b>{" "}{t.answer}</p><ul className="qc-loop-keys">{t.takeaways.map(([i, r]) => <li key={i}><b>{i}</b>{" "}{r}</li>)}</ul></div><ol className="qc-loop-tl" ref={s} aria-label={t.timelineLabel}>{t.timeline.map((i, r) => <li key={i.title} className={`${r < a ? "is-in" : ""}${i.tone ? ` is-${i.tone}` : ""}`}><span className="qc-loop-dot" aria-hidden="true" /><div><b>{i.title}</b><small>{i.small}</small></div><em>{i.when}</em></li>)}</ol></div></div></section>;
}
function Oe2({
  triggers: t
}) {
  const s = f(t.rows.length, "qc-trg"),
    a = t.rows[s.on],
    [i, r, n, c] = t.cols;
  return <section className="sec qc-trg" id="ncr-records" aria-labelledby="qc-trg-h"><div className="wrap"><div className="qc-head"><h2 id="qc-trg-h">{t.heading}</h2></div><div className="qc-trg-grid"><div className="qc-trg-list" role="tablist" aria-label={i} aria-orientation="vertical"><p className="qc-trg-cap" aria-hidden="true">{i}</p>{t.rows.map((o, m) => <button key={o.trigger} {...s.tab(m)}><i className={`is-${o.tone || "n"}`} />{o.trigger}</button>)}</div>{createElement("div", {
          className: "qc-trg-flow",
          ...s.panel,
          key: s.on
        }, <div className="qc-trg-step is-trigger"><small>{i}</small><p>{a.trigger}</p></div>, <span className="qc-trg-arr" aria-hidden="true"><Icon name="right" /></span>, <div className="qc-trg-step is-creates"><small>{r}</small><p><CY tone={a.tone}>{a.creates}</CY></p></div>, <span className="qc-trg-arr" aria-hidden="true"><Icon name="right" /></span>, <div className="qc-trg-step is-filled"><small>{n}</small><p>{a.filled}</p></div>, <div className="qc-trg-step is-person"><span className="qc-trg-ic" aria-hidden="true"><Icon name="user" /></span><div><small>{c}</small><p>{a.person}</p></div></div>)}</div></div></section>;
}
function Le2({
  records: t
}) {
  const s = f(t.items.length, "qc-rec"),
    a = t.items[s.on];
  return <section className="sec qc-rec" aria-labelledby="qc-rec-h"><div className="wrap"><div className="qc-head qc-rec-head"><h2 id="qc-rec-h">{t.heading}</h2><div className="qc-seg" role="tablist" aria-label={t.tabsLabel}>{t.items.map((i, r) => <button key={i.tab} {...s.tab(r)}>{i.tab}</button>)}</div></div>{createElement("div", {
        className: "qc-rec-panel",
        ...s.panel,
        key: s.on
      }, <div className="qc-rec-form"><div className="qc-rec-top"><span className="qc-rec-dots" aria-hidden="true"><i /><i /><i /></span><b>{a.id}</b><CY tone={a.tone}>{a.status}</CY></div><dl className="qc-rec-fields">{a.fields.map(([i, r, n], c) => <div key={i} style={{
            "--i": c
          }}><dt>{i}</dt><dd>{r}{" "}<i>{n}</i></dd></div>)}</dl></div>, <p className="qc-rec-note">{a.note}</p>)}</div></section>;
}
function De2({
  cases: t
}) {
  return <section className="sec qc-ncrc" aria-labelledby="qc-ncrc-h"><div className="wrap"><div className="qc-head"><h2 id="qc-ncrc-h">{t.heading}</h2></div><R items={t.items} id="qc-ncrc" label={t.heading} /><p className="qc-note">{t.note}</p></div></section>;
}
function He2({
  steps: t
}) {
  const s = useRef(null),
    [a] = useLoop(s, t.length, {
      gap: 750,
      hold: 2800
    });
  return <ol className="qc-cu-flow" ref={s}>{t.map((i, r) => <li key={i} className={r < a ? "is-in" : void 0}><i>{r < a ? <Icon name="check" /> : r + 1}</i>{i}</li>)}</ol>;
}
function Me2({
  lines: t
}) {
  const s = useRef(null),
    [a] = useLoop(s, t.length, {
      gap: 1e3,
      hold: 3200
    });
  return <ol className="qc-cu-trace" ref={s}>{t.map((i, r) => <li key={r} className={`${r < a ? "is-in" : ""} is-${i[0][1] || "n"}`}>{i.map(([n]) => n).join("")}</li>)}</ol>;
}
function Ue2({
  customer: t
}) {
  const s = f(t.items.length, "qc-cu"),
    a = t.items[s.on];
  return <section className="sec qc-cu" id="customer"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><p className="qc-cu-sub"><b>{t.sub}</b></p><p className="qc-lede">{t.lede}</p><div className="qc-seg qc-cu-tabs" role="tablist" aria-label={t.kicker}>{t.items.map((i, r) => <button key={i.level} {...s.tab(r)}>{i.level}</button>)}</div>{createElement("div", {
        className: "qc-cu-panel",
        ...s.panel,
        key: s.on
      }, <article className="qc-case"><CY tone={a.tone}>{a.level}</CY><h3>{a.title}</h3><dl>{a.pairs.map(([i, r], n) => <div key={i} className={n === 0 ? "is-problem" : "is-bot"}><dt>{i}</dt><dd>{r}</dd></div>)}</dl></article>, <div className="qc-cu-vis">{a.flow ? <He2 steps={a.flow} /> : <Me2 lines={a.mini} />}<p className="qc-num"><span aria-hidden="true" />{a.num}</p></div>)}</div></section>;
}
const v = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  pe = [<g key="m" {...v}><path d="M18 84h84l-10 12H8z" /><path d="M24 70h80l-10 12H14z" /><path d="M30 56h80l-10 12H20z" /><path d="M34 24h52M34 46h52M60 24v22" /></g>, <g key="p" {...v}><path d="M8 66h36M76 66h36M8 56v20M112 56v20" /><path d="M44 52h32v28H44z" /><path d="M60 52V32" /><circle cx="60" cy="24" r="10" /><path d="M50 24h20M60 14v20" /></g>, <g key="e" {...v}><path d="M20 100V28h58" /><path d="M20 28l18 18M38 28L20 46M20 46l18 18M38 46L20 64M20 64l18 18M38 64L20 82" /><path d="M38 28v72" /><path d="M78 28v26" /><path d="M72 54h12l-2 10a4 4 0 01-8 0" /><path d="M58 100h46" /></g>, <g key="f" {...v}><path d="M48 18h24M52 18v28L28 92a6 6 0 005 9h54a6 6 0 005-9L68 46V18" /><path d="M38 74h44" /><circle cx="54" cy="86" r="3" /><circle cx="68" cy="82" r="2" /></g>, <g key="g" {...v}><circle cx="60" cy="60" r="14" /><path d="M60 22v12M60 86v12M22 60h12M86 60h12M33 33l8 8M79 79l8 8M33 87l8-8M79 41l8-8" /><circle cx="60" cy="60" r="28" /></g>];
function Fe2({
  industries: t
}) {
  const s = f(t.items.length, "qc-ind"),
    a = t.items[s.on];
  return <section className="sec qc-ind" id="industries"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><div className="qc-ind-tabs" role="tablist" aria-label={t.tabsLabel}>{t.items.map((i, r) => <button key={i.tab} {...s.tab(r)}>{i.tab}</button>)}</div>{createElement("div", {
        className: "qc-ind-panel",
        ...s.panel,
        key: s.on
      }, <svg className="qc-ind-art" viewBox="0 0 120 120" aria-hidden="true">{pe[s.on]}</svg>, <div><h3>{a.title}</h3><p>{a.text}</p></div>)}</div></section>;
}
const xe = t => `$${Math.round(t).toLocaleString("en-US")}`,
  ge = {
    n: t => t.toLocaleString("en-US"),
    m: t => `${t} min`,
    r: t => `$${t}`,
    x: t => `${t}%`
  };
function ve({
  n: t,
  m: s,
  r: a,
  x: i
}) {
  const r = i / 100,
    n = t * s / 60,
    c = (t * 1 + t * r * 10) / 60,
    o = n - c,
    m = n * a,
    x = c * a + t * 1.5;
  return {
    hrs: `${Math.round(o).toLocaleString("en-US")} hrs`,
    outs: [xe(Math.max(0, (m - x) * 12)), (o / 160).toFixed(1), `$${(s / 60 * a).toFixed(2)}`, `${Math.round(o / n * 100)}%`]
  };
}
function Ye2({
  roi: t
}) {
  const [s, a] = useState(() => Object.fromEntries(t.sliders.map(r => [r.id, r.value]))),
    i = ve(s);
  return <section className="sec qc-roi" id="roi"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} lede={t.lede} /><div className="qc-roi-grid"><div className="qc-roi-in">{t.sliders.map(r => {
            const n = (s[r.id] - r.min) / (r.max - r.min) * 100;
            return <div key={r.id} className="qc-roi-row"><label htmlFor={`qc-roi-${r.id}`}>{r.label}{" "}<b>{ge[r.id](s[r.id])}</b></label><input id={`qc-roi-${r.id}`} type="range" min={r.min} max={r.max} step={r.step} value={s[r.id]} style={{
                "--p": `${n}%`
              }} onChange={c => a(o => ({
                ...o,
                [r.id]: Number(c.target.value)
              }))} /></div>;
          })}<p className="qc-note">{t.assume}</p></div><div className="qc-roi-out" aria-live="polite"><p className="qc-roi-lbl">{t.outLabel}</p><p className="qc-roi-big">{i.hrs}</p><dl>{t.outs.map((r, n) => <div key={r}><dt>{i.outs[n]}</dt><dd>{r}</dd></div>)}</dl><p className="qc-roi-pub">{t.published}</p></div></div><ul className="qc-roi-cards">{t.cards.map(([r, n, c]) => <li key={r}><span className="qc-pill">{r}</span><h3>{n}</h3><p>{c}</p></li>)}</ul></div></section>;
}
function Je({
  compliance: t
}) {
  const s = f(t.items.length, "qc-std"),
    [a, i, r] = t.items[s.on];
  return <section className="sec qc-std" id="compliance"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} lede={t.lede} /><div className="qc-std-grid"><div className="qc-std-seals" role="tablist" aria-label={t.kicker}>{t.items.map(([n, c], o) => <button key={n} {...s.tab(o)}><span className="qc-seal" aria-hidden="true">{n}</span><small>{c}</small></button>)}</div>{createElement("div", {
          className: "qc-std-panel",
          ...s.panel,
          style: {
            "--at": Math.min(s.on | 1, t.items.length - 1)
          },
          key: s.on
        }, <span className="qc-seal is-big" aria-hidden="true">{a}</span>, <div><h3>{i}</h3><p>{r}</p></div>)}</div></div></section>;
}
function Be2({
  proof: t
}) {
  return <section className="sec qc-proof" id="proof"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><div className="qc-proof-grid">{t.quotes.map(([s, a]) => {
          const i = a.split(", ")[0];
          return <figure key={a} className="qc-quote"><span className="qc-quote-mark" aria-hidden="true">“</span><blockquote>{s}</blockquote><figcaption><span className="qc-quote-av" aria-hidden="true">{i.split(" ").map(r => r[0]).join("")}</span><cite>{a}</cite></figcaption></figure>;
        })}</div><p className="qc-proof-note">{t.note}</p></div></section>;
}
function Ce({
  sources: t
}) {
  return <section className="sec qc-src" id="sources"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><ul className="qc-src-grid">{t.items.map(([s, a, i, r, n]) => <li key={a}><span className="qc-src-cover" aria-hidden="true"><b>{s}</b><i /><i /><i /></span><div><h3>{a}</h3><p>{i}</p>{n.startsWith("/") ? <Link className="qc-link" to={n}>{r}</Link> : <a className="qc-link" href={n}>{r}</a>}</div></li>)}</ul><p className="qc-note">{t.note}</p></div></section>;
}
function CQ({
  text: t,
  tone: s,
  label: a
}) {
  const i = s === "good" ? "check" : s === "bad" ? "x" : null;
  return <td className={s ? `is-${s}` : "is-mid"} data-label={a}><span className="qc-cmp-mark" aria-hidden="true">{i ? <Icon name={i} /> : <i />}</span>{t}</td>;
}
function Ae({
  compare: t
}) {
  const s = t.cols.slice(1, 4),
    a = f(s.length, "qc-cmp"),
    i = a.on + 1;
  return <section className="sec qc-cmp" id="compare"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><p className="qc-answer is-wide" dangerouslySetInnerHTML={{
        __html: t.answerHtml
      }} /><div className="qc-seg qc-cmp-tabs" role="tablist" aria-label={t.heading}>{s.map((r, n) => <button key={r} {...a.tab(n)}>{r}</button>)}</div>{createElement("div", {
        className: "qc-cmp-panel",
        ...a.panel,
        key: a.on
      }, <table className="qc-cmp-table"><thead><tr><th scope="col">{t.cols[0]}</th><th scope="col">{t.cols[i]}</th><th scope="col" className="is-star">{t.cols[4]}</th></tr></thead><tbody>{t.rows.map(r => <tr key={r[0][0]}><th scope="row">{r[0][0]}</th><CQ text={r[i][0]} tone={r[i][1]} label={t.cols[i]} /><CQ text={r[4][0]} tone={r[4][1]} label={t.cols[4]} /></tr>)}</tbody></table>)}<p className="qc-note">{t.note}</p></div></section>;
}
function We2({
  glossary: t
}) {
  const s = f(t.items.length, "qc-gl"),
    [a, i] = t.items[s.on],
    r = a.split(" (")[0];
  return <section className="sec qc-gl" id="glossary"><div className="wrap"><CP kicker={t.kicker} heading={t.heading} /><div className="qc-gl-grid"><div className="qc-gl-terms" role="tablist" aria-label={t.kicker}>{t.items.map(([n], c) => <button key={n} {...s.tab(c)}>{n}</button>)}</div>{createElement("div", {
          className: "qc-gl-card",
          ...s.panel,
          key: s.on
        }, <span className="qc-gl-abbr" aria-hidden="true">{r}</span>, <dl><dt>{a}</dt><dd>{i}</dd></dl>)}</div></div></section>;
}
function Ke({
  demo: t
}) {
  return <section className="sec qc-demo" id="demo"><div className="wrap"><div className="qc-demo-card"><div className="qc-demo-copy"><h2>{t.heading}</h2><p>{t.text}</p><Link className="btn btn-primary btn-lg" to={DEMO_PATH}>{t.cta}<Icon name="arr" /></Link><p className="qc-demo-rel">{t.relatedLabel}{" "}{t.related.map(([s, a], i) => <React.Fragment key={s}>{i > 0 && " · "}{a.startsWith("/") ? <Link to={a}>{s}</Link> : <a href={a}>{s}</a>}</React.Fragment>)}</p></div><div className="qc-demo-stack" aria-hidden="true">{[0, 1, 2, 3, 4].map(s => <span key={s} style={{
            "--i": s
          }}><b>{["MTR", "COA", "CoC", "MTR", "COA"][s]}</b><i /><i /><i /><em className={s === 4 ? "is-hold" : void 0}>{s === 4 ? "HOLD" : "✓"}</em></span>)}<p><b>20</b></p></div></div></div></section>;
}
const Ne = "Quality & Compliance Automation: Certificates, NCR, SCAR, CAPA & Complaints | Star Software",
  qe = {
    crumb: ["Home", "Teams", "Quality & Compliance"],
    eyebrow: "For quality & compliance teams",
    title: "Quality and compliance automation, from supplier certificate to customer complaint",
    wheelLead: "AI agents that",
    wheel: ["verify every MTR and COA", "raise nonconformances (NCRs)", "send SCARs to suppliers", "open and close CAPAs", "send cert packs to customers", "resolve customer complaints"],
    lead: "Star AI bots check every certificate against ASTM, ASME, API, FDA or your customer's spec, then handle what comes next: they open the nonconformance, send the SCAR to the supplier, run the CAPA until it is proven effective, send the right cert pack with every shipment, and turn customer complaints into traced, answered cases. Your quality team only works the exceptions.",
    jobsLabel: "What the agents do",
    jobs: [["Verify certificates", "#use-cases"], ["Raise NCRs", "#ncr-scar-capa"], ["Send SCARs", "#ncr-scar-capa"], ["Run CAPAs", "#ncr-scar-capa"], ["Send certs to customers", "#customer"], ["Handle complaints", "#customer"]],
    ctas: [["See it on your own documents →", "#demo"], ["Browse 20 use cases", "#use-cases"]],
    trust: "Used by metal service centres, pipe and valve distributors, EPC contractors and pharma and chemical manufacturers · Works with INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Dynamics, LIMS and your QMS",
    feed: {
      label: "Animated example of quality agents at work",
      title: "Quality agent activity",
      when: "today",
      live: "live",
      rows: [{
        tag: "MTR",
        text: "Heat 2-1-8508 · A106 Gr B verified",
        small: "C 0.21 ≤ 0.30 · Yield 41 ksi ≥ 35",
        status: "RELEASED",
        tone: "ok"
      }, {
        tag: "NCR",
        text: "Heat K71542 · yield 34.1 < 36 ksi",
        small: "NCR-0412 opened · receipt held · 3 orders flagged",
        status: "ON HOLD",
        tone: "hold"
      }, {
        tag: "SCAR",
        text: "SCAR-0198 sent to mill with evidence",
        small: "8D due in 10 days · reminders set",
        status: "SENT",
        tone: "rev"
      }, {
        tag: "CAPA",
        text: "CAPA-0057 · 3rd failure from mill in 90 days",
        small: "Effectiveness: watching next 25 heats",
        status: "OPEN",
        tone: "rev"
      }, {
        tag: "OUT",
        text: "Cert pack sent · SO 44790 · 6 heats",
        small: "MTRs + CoC in customer's format · emailed with BOL",
        status: "SENT",
        tone: "ok"
      }, {
        tag: "CUST",
        text: 'Complaint from customer · "cracking on bend"',
        small: "Traced to heat 4B221 · NCR-C-031 · reply drafted",
        status: "CASE",
        tone: "hold"
      }],
      sum: [["142", "certs verified"], ["4 · 2 · 1", "NCR · SCAR · CAPA"], ["18", "cert packs sent"]]
    }
  },
  Se = {
    items: [["2–3 hrs → <1 min", "to process and verify one MTR"], ["$7–8 → ~$1.50", "cost per certificate"], ["96.7%", "field-level data accuracy"], ["100 in 67 sec", "certificates processed"], ["72%", "less processing time"], ["310%", "three-year ROI"]],
    note: "Figures from Star Software customer deployments and published MTR and COA automation profiles. Results vary with document mix and volume.",
    noteLink: ["See sources", "#sources"]
  },
  Re = {
    kicker: "Quick answer",
    heading: "What is quality and compliance automation?",
    text: "It means using AI to do the paperwork side of incoming inspection. The software reads supplier certificates, checks every value against the governing standard and your purchase order, and records the result in your ERP or QMS. Your team stops re-typing numbers and spends its time on the material that actually failed.",
    answerLabel: "Short answer:",
    answer: "Star AI bots for quality and compliance are AI agents that capture MTRs, COAs, Certificates of Conformance and test reports from any source, extract chemistry and mechanical values, verify them against ASTM, ASME, API, ISO, USP/FDA or customer specs, and automatically release or hold the receipt in the ERP, while keeping a searchable, audit-ready record by heat or lot.",
    takeaways: ["Replaces manual copy-and-check of 100+ fields per certificate.", "Catches out-of-spec material at receiving, not at the customer.", "Traces a bad heat or lot to every receipt, bin and open order.", "Gives auditors any certificate in seconds, with who approved it and when."]
  },
  Pe = {
    kicker: "Does this sound like your week?",
    heading: "Quality assurance problems teams tell us about, and how AI solves each one",
    lede: "These come from conversations with quality managers, receiving inspectors and compliance leads at service centres, mills, distributors and labs.",
    fixLabel: "How we solve it:",
    items: [{
      quote: '"We re-type every cert."',
      title: "Copying 100+ fields into the ERP",
      text: "Chemistry, mechanicals, heat, grade, size: someone opens each PDF and keys it into INVEX, STRATIX, SAP or a spreadsheet, then checks it again.",
      fix: "AI extraction trained on 1,000+ mill and lab layouts fills the quality record directly. You only confirm low-confidence fields."
    }, {
      quote: `"Every supplier's format is different."`,
      title: "Hundreds of mill and lab layouts",
      text: "Scans, TIFFs, multi-heat certs, tables that wrap pages, certs in Spanish, German or Japanese.",
      fix: "Layout-agnostic models, per-mill tuning and multi-language support. One large metals network went live with 72 of 75 mills tuned."
    }, {
      quote: '"Nobody had time to check the spec."',
      title: "Checking values against the standard",
      text: "Is 0.31% carbon OK for A106 Gr B? Which revision year does the customer require? Is there a supplementary requirement?",
      fix: "Rules for ASTM, ASME, API and customer specs, including revision year, are applied to every value. Failures show the reason and the limit."
    }, {
      quote: '"It already shipped."',
      title: "Bad material found too late",
      text: "An out-of-spec heat is found after it has been cut, processed or delivered, which means rework, returns and a customer complaint.",
      fix: "The receipt is held automatically, and every open order, bin and job that uses that heat is flagged at the same time."
    }, {
      quote: '"The auditor wants the cert. Where is it?"',
      title: "Audit and customer requests",
      text: "Hours spent digging through shared drives and email for one heat's MTR or a lot's COA.",
      fix: "Every certificate is archived and searchable by heat, lot, PO, item or customer order, with a full history of changes and approvals."
    }, {
      quote: `"We can't hire for this."`,
      title: "Skilled people stuck on paperwork",
      text: "Quality engineers spend 30–40 hours a month on document checks instead of root cause, supplier audits and CAPA.",
      fix: "Bots handle 90%+ of certificates without a person. Your team handles the exceptions and the improvement work."
    }]
  },
  Me = {
    kicker: "A day in receiving inspection",
    heading: "Before and after Star AI bots",
    cols: ["Task", "Manual today", "With Star AI bots"],
    rows: [["Process one MTR (enter + verify)", "2–3 hours incl. 1 hr cross-checking", "Under 1 minute; exceptions only"], ["Process one COA", "15–30 minutes", "About 5 seconds, including spec check"], ["100 certificates", "~7 working days", "67 seconds to extract and verify"], ["Cost per certificate", "$7–8 (QA analyst at $20/hr)", "~$1.50"], ["Out-of-spec heat found", "After processing or at the customer", "At receipt, with automatic hold"], ["Which orders used heat X?", "Hours of report-running", "Instant list of receipts, bins and open orders"], ["Auditor asks for a cert", "Search drives and inboxes", "Search by heat, lot or PO in seconds"]]
  },
  Te = {
    kicker: "How it works",
    heading: "From inbox to ERP decision in five steps",
    steps: [["Capture", "Email, scanner, supplier portal, SFTP, EDI/XML or upload. Multi-page and multi-heat files are split automatically."], ["Extract", "Chemistry, mechanicals, heat or lot, grade, size, mill, standard and revision year, with a confidence score per field."], ["Verify", "3-way check: certificate against PO, against standard (ASTM/ASME/API/USP) and against your customer's spec."], ["Decide", "Pass → release. Fail → hold receipt and send an exception card. Low confidence (e.g. <90%) → human review."], ["Integrate & archive", "Post to ERP quality data (e.g. INVEX QDS), link to the receipt and inventory, and archive with a full audit trail."]]
  },
  Ee = {
    kicker: "Use cases",
    heading: "MTR and COA verification use cases: simple wins and complex workflows",
    lede: "Start with one simple use case and add the complex ones when your team is ready. Each card follows the same format: the problem, what the bot does, and the result.",
    tabsLabel: "Use case level",
    groups: [{
      label: "Simple use cases (6)",
      items: [{
        level: "Simple · MTR",
        tone: "ok",
        title: "Read an MTR and load it into the ERP",
        pairs: [["Problem", "Inspectors key chemistry and mechanicals from PDFs into the quality screen."], ["What the bot does", "Extracts every value and writes the heat record into the ERP's quality data, linked to the receipt."]],
        num: "94% less manual data entry"
      }, {
        level: "Simple · COA",
        tone: "ok",
        title: "Check a COA against the product spec",
        pairs: [["Problem", "Lab results (assay, moisture, impurities, pH) checked by eye against a spec sheet."], ["What the bot does", "Matches each analyte to its min/max on the spec and marks pass or fail per line."]],
        mini: [[["Assay 96.2% ", ""], ["✓ 95.0–97.0", "g"]], [["Fe 0.3 ppm ", ""], ["✓ ≤ 1.0", "g"]], [["Cl 2.4 ppm ", ""], ["✗ ≤ 2.0 → HOLD", "r"]]],
        num: "15–30 min → ~5 sec per COA"
      }, {
        level: "Simple · Lookup",
        tone: "ok",
        title: "Find any certificate in seconds",
        pairs: [["Problem", "A customer asks for the MTR for a line on their invoice and someone digs through folders."], ["What the bot does", "Looks up the cert from the ERP using item, PO, heat and lot, and attaches it to the record. One pipe distributor runs this directly from NetSuite fields."]],
        num: "Hours of searching → one click"
      }, {
        level: "Simple · Standards",
        tone: "ok",
        title: "Automatic ASTM / ASME / API checks",
        pairs: [["Problem", "Inspectors look up limits in the standard for every grade."], ["What the bot does", "Applies the right chemistry and mechanical limits for the grade and standard on the cert, and shows which value failed and by how much."]],
        mini: [[["A36 · Yield 34.1 ksi ", ""], ["✗ min 36", "r"]], [["A36 · Tensile 62 ksi ", ""], ["✓ 58–80", "g"]]],
        num: "34% fewer human errors"
      }, {
        level: "Simple · Intake",
        tone: "ok",
        title: "Split multi-page, multi-heat certificates",
        pairs: [["Problem", "One 40-page PDF from a mill covers a dozen heats and has to be cut up by hand."], ["What the bot does", "Detects heat boundaries, splits the file and files each heat separately, from PDF or TIFF scans."]],
        num: "No more manual splitting"
      }, {
        level: "Simple · Outbound",
        tone: "ok",
        title: "Generate Certificates of Conformance",
        pairs: [["Problem", "Customer CoCs are built by hand and sometimes miss the standards or specs the customer asked for."], ["What the bot does", "Builds the CoC or COA from the verified heat or lot data, using each customer's template and required standards."]],
        num: "Consistent cert packs on every shipment"
      }]
    }, {
      label: "Complex use cases (6)",
      items: [{
        level: "Complex · Multi-site",
        tone: "bad",
        title: "Roll out across a multi-branch, 75-mill network",
        pairs: [["Situation", "A large North American metals service centre group receives about 1,500 MTRs a cycle from 75 mills at many branches."], ["What the bot does", "Branch folders feed one intake. Each mill has its own extraction profile. Any required field under 90% confidence goes to a review queue. Nightly XML loads go live in 10–15 minutes, and daily volume and issue reports go to the quality lead."]],
        num: "72 of 75 mills tuned at go-live"
      }, {
        level: "Complex · Traceability",
        tone: "bad",
        title: "One bad heat, every affected order",
        pairs: [["Situation", "A heat fails yield strength, but it is already in inventory and allocated to several customer orders."], ["What the bot does", "Holds the receipt, finds every bin, job and open sales order using that heat, and sends quality one exception card with all of them listed."]],
        mini: [[["HOLD heat K71542", ""]], [["→ 3 bins · 2 jobs · SO 44812, 44830, 44877", "y"]]],
        num: "Containment in minutes, not days"
      }, {
        level: "Complex · EPC",
        tone: "bad",
        title: "Same heat across many line items",
        pairs: [["Situation", "A global EPC contractor gets certs where one heat number covers several items, sizes and POs on a large project."], ["What the bot does", "Builds a heat-to-item map, verifies each item against its project spec, and exports structured JSON for the project's material management system."]],
        num: "Project-wide traceability"
      }, {
        level: "Complex · Pharma",
        tone: "bad",
        title: "Regulated COA review with audit trail",
        pairs: [["Situation", "A pharma or chemical manufacturer must verify every raw-material COA and prove who reviewed it, when, and what changed."], ["What the bot does", "Verifies against USP/EP or the internal spec, logs every change with a time-stamped audit trail, restricts approvals by role, and archives the record for inspection. Built to support 21 CFR Part 11 controls."]],
        num: "Inspection-ready records"
      }, {
        level: "Complex · Customer specs",
        tone: "bad",
        title: "Customer specs beyond the standard",
        pairs: [["Situation", "Customers add tighter limits, specific revision years, carbon-equivalent formulas, domestic-melt clauses or extra testing."], ["What the bot does", "Stores each customer's spec as rules, checks it at receipt and again at order allocation, so only conforming heats are shipped to that customer."]],
        mini: [[["CE = C + Mn/6 + … = 0.44 ", ""], ["✗ cust. max 0.43", "r"]], [["Melt: USA ", ""], ["✓ DFARS", "g"]]],
        num: "Fewer customer rejections"
      }, {
        level: "Complex · Supplier quality",
        tone: "bad",
        title: "Supplier scorecards and nonconformance trends",
        pairs: [["Situation", "Quality knows some suppliers send late, incomplete or out-of-spec certs, but has no data to prove it."], ["What the bot does", "Tracks every failure, missing field and late cert by supplier and mill, shows 3-month trends, and flags vendor compliance documents that are about to expire."]],
        num: "Up to 27% fewer nonconformances*"
      }],
      note: "*Reported by a customer that automated incoming material checks; your results depend on supplier mix."
    }]
  },
  Ie = {
    kicker: "Nonconformance · SCAR · CAPA",
    heading: "Nonconformance (NCR), SCAR and CAPA automation: every failed check becomes a record without anyone typing it up",
    lede: "When a check fails, Star doesn't stop at the red flag. It opens the NCR, collects the evidence, writes the supplier corrective action request, reads the supplier's reply, and opens a CAPA when the same problem keeps coming back. Your team reviews and approves; the bots do the paperwork.",
    answerLabel: "Short answer:",
    answer: "Star AI bots create a nonconformance report (NCR) the moment a certificate, receipt or customer complaint fails a rule. The NCR is filled in from the certificate, PO, receipt and spec. If the supplier is at fault, a supplier corrective action request (SCAR) is drafted and sent with the evidence attached. When failures repeat or a trend drifts, a corrective and preventive action (CAPA) is opened and its effectiveness is checked on the next receipts automatically.",
    takeaways: [["NCR:", "opened in seconds, already filled with heat or lot, values, limits, PO and photos of the cert."], ["SCAR:", "drafted, sent and chased; the supplier's 8D reply is read and checked for missing steps."], ["CAPA:", "triggered by rules you set (repeats, trends, customer complaints) and closed only when the data proves the fix worked."]],
    timelineLabel: "Animated closed-loop quality workflow",
    timeline: [{
      title: "Check fails",
      small: "Heat K71542 · yield 34.1 ksi < 36 min",
      when: "0 s",
      tone: "bad"
    }, {
      title: "NCR-2026-0412 opened",
      small: "Receipt held · 3 open orders linked · evidence attached",
      when: "+2 s",
      tone: ""
    }, {
      title: "Disposition suggested",
      small: "Return to supplier · history: 0 accepted deviations for A36",
      when: "+3 s",
      tone: ""
    }, {
      title: "SCAR-0198 sent to mill",
      small: "8D requested · due in 10 days · reminders on day 7 and 9",
      when: "+5 s",
      tone: ""
    }, {
      title: "Supplier 8D received",
      small: "D4 root cause missing → returned for completion",
      when: "day 6",
      tone: "warn"
    }, {
      title: "CAPA-0057 opened",
      small: "3rd yield failure from this mill in 90 days",
      when: "day 6",
      tone: "warn"
    }, {
      title: "Effectiveness verified",
      small: "Next 25 heats from mill all in spec → CAPA ready to close",
      when: "day 60",
      tone: "ok"
    }]
  },
  Oe = {
    heading: "What gets created automatically, and from what",
    cols: ["Trigger", "Star creates", "Filled in automatically", "A person does"],
    rows: [{
      trigger: "MTR or COA value out of spec",
      creates: "NCR",
      tone: "bad",
      filled: "Heat/lot, failed values vs limits, standard and revision, PO, supplier, receipt, qty, bins, linked orders, cert image",
      person: "Confirms disposition"
    }, {
      trigger: "Certificate missing, unreadable or incomplete",
      creates: "NCR (documentation)",
      tone: "warn",
      filled: "Missing fields, supplier, PO, days since receipt",
      person: "Nothing until supplier replies"
    }, {
      trigger: "Customer complaint or return email",
      creates: "NCR (customer)",
      tone: "bad",
      filled: "Customer, order, shipped heat/lot, original cert, complaint text",
      person: "Reviews and assigns owner"
    }, {
      trigger: "NCR caused by supplier",
      creates: "SCAR",
      tone: "",
      filled: "Defect description, evidence, quantity affected, requested 8D sections, due date",
      person: "Approves before sending"
    }, {
      trigger: "Repeat failure (e.g. 3 in 90 days) or trend drift",
      creates: "CAPA",
      tone: "",
      filled: "All linked NCRs and SCARs, trend chart, affected products, suggested root-cause areas",
      person: "Owns the investigation"
    }, {
      trigger: "CAPA action completed",
      creates: "Effectiveness check",
      tone: "ok",
      filled: "Monitors the next N receipts or batches against the same rule",
      person: "Signs off closure"
    }]
  },
  De = {
    heading: "See the records the bots fill in",
    tabsLabel: "Record type",
    items: [{
      tab: "Nonconformance (NCR)",
      id: "NCR-2026-0412",
      status: "Open · receipt on hold",
      tone: "bad",
      fields: [["Source", "MTR check failed at receipt", "auto"], ["Supplier / mill", "Mill 0417", "from cert"], ["PO / receipt", "PO 88213 · RCV 55190", "from ERP"], ["Heat", 'K71542 · A36 plate 1/2" · 18,400 lb', "from cert"], ["Nonconformance", "Yield 34.1 ksi, spec min 36 ksi (ASTM A36-19)", "rule engine"], ["Impact", "3 bins · 2 jobs · SO 44812, 44830, 44877", "traceability"], ["Suggested disposition", "Return to supplier", "history"], ["Evidence", "Cert page 2 (highlighted) · PO line · spec rule", "auto"]],
      note: "Time to create: about 2 seconds. Typical manual NCR: 30–45 minutes of gathering and typing."
    }, {
      tab: "Supplier corrective action (SCAR)",
      id: "SCAR-0198",
      status: "Awaiting supplier · D4 incomplete",
      tone: "warn",
      fields: [["Linked NCR", "NCR-2026-0412", "auto"], ["Sent to", "Mill quality contact on file", "supplier master"], ["Requested", "8D: D3 containment, D4 root cause, D5–D7 corrective and preventive actions", "template"], ["Due", "10 days · reminders day 7 and 9", "rule"], ["Supplier reply", "8D PDF received day 6", "read by AI"], ["Completeness check", "D3 ✓ · D4 missing · D5 ✓ · D6 date missing", "AI review"], ["Action taken", "Returned to supplier with the gaps listed", "auto, approved by QA"], ["Supplier score", "Response time and repeat rate updated", "scorecard"]],
      note: "No more chasing 8Ds in inboxes: every SCAR has a due date, reminders and a status your team can see."
    }, {
      tab: "CAPA",
      id: "CAPA-0057",
      status: "Investigation · owner assigned",
      tone: "",
      fields: [["Trigger", "3 yield failures from Mill 0417 in 90 days", "trend rule"], ["Linked records", "NCR-0377, NCR-0391, NCR-0412 · SCAR-0181, SCAR-0198", "auto"], ["Trend", "Average yield margin falling from 4.2 to 0.9 ksi over 6 months", "analytics"], ["Problem statement", "Draft written from linked NCRs for the owner to edit", "AI draft"], ["Actions", "Tightened incoming check for this mill · supplier visit · 100% review for 60 days", "owner"], ["Effectiveness check", "Next 25 heats must pass with ≥ 2 ksi margin", "rule"], ["Status", "25 of 25 passed → ready for closure sign-off", "monitored"], ["Audit trail", "Every change time-stamped with user and previous value", "auto"]],
      note: "CAPAs close on evidence, not on a date: the bot keeps watching until the data shows the fix worked."
    }]
  },
  Le = {
    heading: "NCR, SCAR and CAPA use cases",
    items: [{
      level: "Simple · NCR",
      tone: "ok",
      title: "Auto-NCR from a failed certificate",
      pairs: [["Problem", "Inspector finds a bad value, then spends half an hour building the NCR from the cert, PO and ERP."], ["What the bot does", "Opens the NCR the moment the check fails, fills every field, attaches the highlighted cert page and holds the receipt."]],
      num: "30–45 min → seconds per NCR"
    }, {
      level: "Simple · NCR",
      tone: "ok",
      title: "Missing-certificate NCR and supplier chase",
      pairs: [["Problem", "Material arrives without a cert, or with one that's missing heat or chemistry. It sits in receiving for days."], ["What the bot does", "Opens a documentation NCR, emails the supplier for the missing cert, and closes the NCR when a valid cert arrives and passes."]],
      num: "No material stuck without a status"
    }, {
      level: "Simple · SCAR",
      tone: "ok",
      title: "SCAR drafted and sent in one click",
      pairs: [["Problem", "Writing a SCAR means copying the NCR into the supplier's format and attaching evidence by hand."], ["What the bot does", "Drafts the SCAR from the NCR in your template, attaches the evidence and sends it after QA approves, with due dates and reminders."]],
      num: "Every SCAR sent the same day"
    }, {
      level: "Complex · SCAR",
      tone: "bad",
      title: "Reading and scoring the supplier's 8D",
      pairs: [["Situation", "Suppliers reply with 8Ds in PDFs and emails of varying quality; many skip root cause or verification."], ["What the bot does", "Reads the reply, checks each 8D section is complete and specific, sends it back with the gaps listed, and updates the supplier's response-time and repeat-rate score."]],
      mini: [[["D3 containment ", ""], ["✓", "g"], [" · D4 root cause ", ""], ["✗ missing", "r"]], [["D5 action ", ""], ["✓", "g"], [" · D6 verification ", ""], ["date missing", "y"]]],
      num: "Supplier scorecards built from real data"
    }, {
      level: "Complex · CAPA",
      tone: "bad",
      title: "CAPA from repeat failures or a customer complaint",
      pairs: [["Situation", "The same defect appears across mills, branches or customers, but nobody connects the NCRs until an audit or a big complaint."], ["What the bot does", "Groups related NCRs by supplier, grade, defect and customer, opens a CAPA when your threshold is hit, drafts the problem statement and links all the evidence."]],
      num: "Patterns found weeks earlier"
    }, {
      level: "Complex · Pharma CAPA",
      tone: "bad",
      title: "Trend-driven CAPA before a batch fails",
      pairs: [["Situation", "Every batch passes, but endotoxin or viability is drifting towards the limit across 24 months of COAs and batch records."], ["What the bot does", "Watches each parameter's trend, raises an early-warning deviation and preventive CAPA when drift is detected, and checks effectiveness on later batches, all with a Part 11-style audit trail."]],
      mini: [[["Endotoxin 0.11 → 0.13 → 0.15 → 0.19 → 0.24 EU/mL", ""]], [["Drift detected · preventive CAPA opened", "y"]]],
      num: "Batch review: 30–60 min → 3–5 min"
    }],
    note: "NCR, SCAR and CAPA records can live in Star's quality record system or be pushed to your existing QMS, ERP or LIMS. Approval steps, numbering and templates follow your SOPs."
  },
  Qe = {
    kicker: "Customer-facing quality",
    heading: "Certificate of conformance automation and customer complaint management",
    sub: "Send the right certificates to every customer, and turn complaints into traced, answered cases.",
    lede: "Quality doesn't end at receiving. The same verified heat and lot data is used to build each customer's cert pack and to answer complaints with evidence, in minutes instead of days.",
    items: [{
      level: "Outbound · Certificates",
      tone: "ok",
      title: "Cert packs sent automatically with every shipment",
      pairs: [["Problem", "Someone pulls MTRs for each heat on the order, builds the CoC or COA in the customer's format, merges the PDFs and emails them. Customers chase missing certs and shipments wait."], ["What the bot does", "When the order ships, it collects the verified certificate for every heat or lot on it, checks each against that customer's spec, generates the CoC or COA in their template, and sends the pack by email, portal or EDI with the BOL and invoice. Customers can also request any past cert by order, PO or heat and get it back automatically."]],
      flow: ["Ship confirm", "→ collect certs", "→ check cust. spec", "→ build CoC", "→ send"],
      num: "Every shipment leaves with a complete, checked cert pack"
    }, {
      level: "Inbound · Complaints",
      tone: "bad",
      title: "Customer complaint to root cause and reply",
      pairs: [["Problem", `A complaint arrives by email ("cracking on bend", "wrong grade", "cert doesn't match"). Quality spends days finding the order, the heat, the original cert and whether other customers got the same material.`], ["What the bot does", "Reads the complaint, identifies the customer, order and shipped heat or lot, pulls the original certificate and the spec, and opens a customer NCR. It finds every other shipment from the same heat, drafts an acknowledgement for quality to approve, and raises a SCAR or CAPA if the cause is a supplier or a repeat."]],
      mini: [[['Complaint: "cracking on bend" · SO 44611', ""]], [["→ heat 4B221 · cert in spec · 2 other customers shipped", "y"]], [["→ NCR-C-031 opened · acknowledgement drafted · SCAR linked", "g"]]],
      num: "Days of digging → a traced case in minutes"
    }]
  },
  Fe = {
    kicker: "By industry",
    heading: "Built for quality teams in document-heavy industries",
    tabsLabel: "Industry",
    items: [{
      tab: "Metal service centres",
      title: "Metal & steel service centres",
      text: "MTRs from dozens of mills, heat traceability through processing, cert packs on every shipment. Native connection to INVEX QDS, STRATIX and eSTELPLAN. One INVEX migration loaded 5,504 unique mill and heat quality records in a single run."
    }, {
      tab: "Pipe, valves & fittings",
      title: "Pipe, valves & fittings",
      text: "ASTM A106/A53/A105, ASME B16 and API 5L/6D checks, PMI and hydro-test certs, and MTR lookups straight from NetSuite or your ERP when a customer asks."
    }, {
      tab: "Fabrication & EPC",
      title: "Fabrication, construction & EPC",
      text: "Heat-to-item mapping for large projects, EN 10204 3.1/3.2 certs, and turnover documentation built from verified data instead of folders of PDFs."
    }, {
      tab: "Pharma & chemicals",
      title: "Pharma, chemicals & specialty materials",
      text: "Raw-material COA review against USP/EP or internal specs, unit conversions, audit trails and role-based approvals that support FDA 21 CFR Part 11 and GMP expectations."
    }, {
      tab: "General manufacturing",
      title: "General manufacturing & building materials",
      text: "Supplier COAs and CoCs for resins, coatings, fasteners and components, plus vendor compliance documents (insurance, ISO certificates, SDS) tracked with expiry alerts."
    }]
  },
  We = {
    kicker: "Benefits in numbers",
    heading: "What would your quality team get back?",
    lede: "Move the sliders to match your volume. The calculator uses your inputs and conservative defaults from our deployments.",
    sliders: [{
      id: "n",
      label: "Certificates per month",
      min: 50,
      max: 5e3,
      step: 50,
      value: 500
    }, {
      id: "m",
      label: "Minutes to enter and verify one, manually",
      min: 5,
      max: 120,
      step: 5,
      value: 30
    }, {
      id: "r",
      label: "Loaded hourly cost of a QA analyst ($)",
      min: 15,
      max: 80,
      step: 1,
      value: 25
    }, {
      id: "x",
      label: "Share needing human review after automation",
      min: 2,
      max: 30,
      step: 1,
      value: 20
    }],
    assume: "Assumes a 1-minute spot check on every certificate, 10 minutes for each one sent to review, and about $1.50 per automated certificate. These are estimates; we will build a version from your own data in the demo.",
    outLabel: "Estimated hours returned to your team each month",
    outs: ["net yearly savings", "full-time equivalents freed", "manual cost per cert", "less time on certs"],
    published: "Published averages across deployments (all document types): 64% lower operating cost, 72% time saved, 94% less manual entry, 34% fewer human errors, 310% three-year ROI.",
    cards: [["Time", "72% faster", "Certificate processing time drops from hours per batch to minutes."], ["Cost", "64% lower cost", "About $1.50 per certificate compared with $7–8 by hand."], ["Quality", "96.7% accuracy", "Above the 95% industry benchmark, with confidence thresholds so humans catch the rest."], ["People", "30–40 hrs/month", "Returned to each quality engineer for root cause, audits and CAPA."]]
  },
  He = {
    kicker: "Compliance",
    heading: "Which standards and regulations does this support?",
    lede: "Star does not replace your quality system or your validation. It gives you the controls and records that make your compliance easier to prove.",
    items: [["ISO", "ISO 9001:2015, clause 8.4.2", "Requires you to verify that externally provided products meet requirements. Every incoming certificate is checked and the result is recorded as evidence."], ["ASTM", "ASTM, ASME, API, EN 10204", "Grade-level chemistry and mechanical limits, revision-year control and 3.1/3.2 certificate types, plus customer specs layered on top."], ["FDA", "FDA 21 CFR Part 11 and GMP", "Time-stamped audit trails that keep previous values, role-based access, data integrity and archiving. Electronic signatures and IQ/OQ/PQ validation support are available for regulated rollouts. Your SOPs and validation remain your responsibility."], ["TRC", "Traceability and recall readiness", "Heat and lot genealogy from receipt to shipment, so you can scope a recall or customer complaint in minutes."]]
  },
  $e = {
    kicker: "What customers say",
    heading: "Trusted by quality and purchasing leaders",
    quotes: [[`"The software Star developed to 'read' the certificate and to map that output to the Quality Data System in our ERP makes the data very accessible to all of our users. The OCR functionality allows us to have access to the data which we used to have to rely on opening a PDF and reading multiple pages."`, "John Consolino, Director of Purchasing, American Piping Products"], ['"Star Automation is a game changer. Best-in-class data extraction. High accuracy, easy to implement, excellent support team!"', "Carly Malone, Application Manager, Nucor Skyline"]],
    note: "Rated 5 stars on G2 and Clutch. 2B+ documents processed. Handles 500,000+ certificates a month."
  },
  Be = {
    kicker: "Supporting documents",
    heading: "Read the details",
    items: [["PDF", "MTR automation profile", "Challenges, benchmarks (2–3 hrs per MTR, 7 days per 100) and the $1.50 per MTR cost model.", "MTR processing →", "/mtr-automation-material-test-certificate-automation"], ["PDF", "COA automation profile", "3-way matching, 96.7% accuracy, 100+ COAs in 67 seconds, 310% three-year ROI.", "COA automation →", "/coa-automation"], ["PDF", "Part 11 controls checklist", "How audit trail, access control, e-signature and archive map to 21 CFR Part 11. Available on request.", "Request the checklist →", "#demo"]],
    note: "Industry context: McKinsey reports that automating document tasks cuts manual effort by 30–50%. Gartner expects 60% of organizations to have adopted AI document automation by 2026."
  },
  Ue = {
    kicker: "Is Star right for you?",
    heading: "Star vs. spreadsheets, generic OCR and full eQMS suites",
    answerHtml: "<b>Star Software</b> is an AI quality automation platform for <b>metal and steel service centres, pipe, valve and fittings distributors, fabricators and EPC contractors, and pharma, chemical and general manufacturers</b>. It is best for quality teams that receive hundreds or thousands of supplier certificates (MTRs, COAs, CoCs) a month and want certificate verification, NCR, SCAR, CAPA, customer cert packs and complaint handling automated around their existing ERP, rather than replacing it with a large eQMS.",
    cols: ["Need", "Spreadsheets & email", "Generic OCR / IDP", "Full eQMS suite", "Star AI bots"],
    rows: [[["Read MTRs and COAs from any mill or lab", ""], ["Manual typing", "bad"], ["Extracts text; no metallurgy or spec logic", ""], ["Usually manual entry into forms", "bad"], ["Trained on 1,000+ mill and lab layouts", "good"]], [["Check values against ASTM/ASME/API/USP and customer specs", ""], ["By eye", "bad"], ["Not included", "bad"], ["Configured per form", ""], ["Built-in rules incl. revision year and customer limits", "good"]], [["Hold receipt and trace heat/lot to orders in the ERP", ""], ["No", "bad"], ["No", "bad"], ["Via integration project", ""], ["Native for INVEX, STRATIX, eSTELPLAN, NetSuite, SAP and more", "good"]], [["Create NCR, SCAR and CAPA", ""], ["Typed by hand", "bad"], ["No", "bad"], ["Yes, filled in by people", ""], ["Created and filled automatically, approved by people", "good"]], [["Send cert packs and answer complaints", ""], ["Manual PDFs", "bad"], ["No", "bad"], ["Partly", ""], ["Automatic per shipment and per complaint", "good"]], [["Time to value", ""], ["—", ""], ["Weeks, then custom build", ""], ["Often 6–12+ months", ""], ["Proof of concept on your certs in weeks", "good"]]],
    note: "Already have a QMS? Star feeds it: NCR, SCAR and CAPA records can be pushed to your existing eQMS, ERP or LIMS."
  },
  Ve = {
    kicker: "Glossary",
    heading: "Quality and compliance terms, explained",
    items: [["MTR (Mill Test Report)", "A certificate from a steel or metal mill listing the heat number, grade, chemistry and mechanical properties of the material. Also called a mill test certificate (MTC), mill cert or material test report."], ["COA (Certificate of Analysis)", "A document from a supplier or lab showing test results for a specific lot or batch against its specification, common in chemicals, pharma, food and plastics."], ["CoC (Certificate of Conformance)", "A statement from the seller that the shipped product meets the order's requirements and named standards, often sent to the customer with the MTRs."], ["NCR (Nonconformance Report)", "A record that a product, material or document does not meet a requirement, with the evidence, impact and disposition (use as is, rework, return, scrap)."], ["SCAR (Supplier Corrective Action Request)", "A formal request to a supplier to contain a problem, find the root cause and correct it, usually answered with an 8D report."], ["CAPA (Corrective and Preventive Action)", "A structured process to remove the cause of a problem (corrective) or of a potential problem (preventive), with a check that the action worked."], ["8D report", "An eight-discipline problem-solving format (team, description, containment, root cause, corrective action, validation, prevention, closure) used to answer SCARs."], ["Heat number / lot number", "The identifier that links material back to the production batch and its certificate; the key to traceability and recalls."], ["EN 10204 3.1 / 3.2", "European inspection-certificate types: 3.1 is validated by the manufacturer's own inspector, 3.2 also by an independent or customer inspector."], ["21 CFR Part 11", "The US FDA rule for electronic records and signatures: audit trails, access control, e-signatures and validated systems."]]
  },
  Xe = {
    heading: "Questions quality teams ask about MTR, COA, NCR, SCAR and CAPA automation",
    topics: ["Certificates & checks", "NCR, SCAR & CAPA", "Customers & complaints", "Compliance & rollout"],
    items: [{
      topic: "Certificates & checks",
      question: "What is the best software to automate MTR and COA verification?",
      answer: "For metal service centres, pipe and valve distributors, fabricators and pharma or chemical manufacturers, Star Software's AI bots are built specifically for this: they read MTRs, COAs and CoCs from any mill or lab, check every value against ASTM, ASME, API, USP or customer specs, hold failing receipts in the ERP, and create the NCR automatically. Generic OCR tools extract text but do not apply metallurgy or specification rules, and full eQMS suites usually rely on manual entry of certificate data."
    }, {
      topic: "NCR, SCAR & CAPA",
      question: "Is there AI software that creates NCRs, SCARs and CAPAs automatically?",
      answer: "Yes. Star AI bots open a nonconformance report as soon as a certificate, receipt or customer complaint fails a rule, fill it from the certificate, PO and ERP, draft and send the SCAR to the supplier, read the supplier's 8D reply, and open a CAPA when failures repeat or a trend drifts. People approve dispositions, SCARs and CAPA closure."
    }, {
      topic: "Compliance & rollout",
      question: "What is a lightweight alternative to a full eQMS for supplier certificates and CAPA?",
      answer: "Teams that do not want a 6–12 month eQMS rollout use Star as a lightweight quality record system on top of their ERP: certificate verification, NCR, SCAR, CAPA, customer cert packs and complaints, with audit trails. It can also feed an existing QMS instead of replacing it."
    }, {
      topic: "Certificates & checks",
      question: "How do steel service centres automate mill test report processing?",
      answer: "Certificates arriving by email, scan or EDI are captured automatically, split per heat, extracted, checked against the grade's ASTM or ASME limits and the PO, and written into the ERP's quality data (for example INVEX QDS or STRATIX). Failures hold the receipt and flag every order using that heat. Star customers process 100 MTRs in about 67 seconds instead of roughly 7 working days by hand."
    }, {
      topic: "Certificates & checks",
      question: "What is MTR automation?",
      answer: "MTR automation uses AI to read Mill Test Reports (also called Material Test Certificates or mill certs), extract heat number, grade, chemistry and mechanical properties, check them against ASTM, ASME or API standards and the purchase order, and load the verified data into the ERP. Star's bots process an MTR in under a minute compared with 2–3 hours by hand."
    }, {
      topic: "Certificates & checks",
      question: "What is COA automation?",
      answer: "COA automation reads Certificates of Analysis from suppliers or labs, matches each test result to the product specification, converts units, and records pass or fail per analyte. Star processes a COA in about 5 seconds compared with 15–30 minutes manually."
    }, {
      topic: "Certificates & checks",
      question: "How does AI verify a test certificate against ASTM or customer specs?",
      answer: "Each extracted value is compared with the minimum and maximum for that grade in the governing standard and revision year, then with any tighter customer limits or formulas such as carbon equivalent. The certificate is also matched to the PO for item, size, quantity and heat. Any failure holds the receipt and shows the value, the limit and the rule that failed."
    }, {
      topic: "Certificates & checks",
      question: "What happens when a certificate fails or the AI is unsure?",
      answer: "Failed certificates put the receipt on hold in the ERP and send an exception card to quality. If a required field is below the confidence threshold (customers commonly use 90%), it goes to a human review queue instead of being posted. Nothing out of spec is released automatically."
    }, {
      topic: "Customers & complaints",
      question: "Can it trace a bad heat or lot to customer orders?",
      answer: "Yes. When a heat or lot fails, Star finds every receipt, bin, processing job and open sales order that uses it and flags them together, so you can contain the problem before it ships."
    }, {
      topic: "Compliance & rollout",
      question: "Which ERPs and systems does it integrate with?",
      answer: "INVEX (including the Quality Data System), STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Microsoft Dynamics/Business Central, LIMS platforms and 50+ ERP and QMS systems through APIs, database triggers, XML/JSON or flat files."
    }, {
      topic: "Compliance & rollout",
      question: "Does Star support FDA 21 CFR Part 11?",
      answer: "Star provides the technical controls Part 11 expects: time-stamped audit trails that keep previous values, role-based access, data integrity and archiving. Electronic signatures and IQ/OQ/PQ validation support are available for regulated deployments. Part 11 compliance is shared: your organization owns validation, SOPs and training."
    }, {
      topic: "Compliance & rollout",
      question: "Does it help with ISO 9001 compliance?",
      answer: "Yes. ISO 9001:2015 clause 8.4.2 requires verifying that externally provided products meet requirements. Star checks every incoming certificate and keeps the result as objective evidence for audits."
    }, {
      topic: "Certificates & checks",
      question: "Can it handle scanned, TIFF, multi-page or foreign-language certificates?",
      answer: "Yes. It reads PDFs, scans, TIFFs and images, splits multi-heat files, and handles English, Spanish, German, Portuguese, Japanese and other languages."
    }, {
      topic: "NCR, SCAR & CAPA",
      question: "Can nonconformance reports (NCRs) be created automatically?",
      answer: "Yes. When a certificate, receipt or customer complaint fails a rule, Star opens an NCR in seconds and fills it from the certificate, PO, receipt, specification and ERP: heat or lot, failed values and limits, quantity, bins, linked customer orders and the highlighted certificate page. The receipt is held and a disposition is suggested from history. Your team confirms the disposition."
    }, {
      topic: "NCR, SCAR & CAPA",
      question: "How does SCAR automation work?",
      answer: "When an NCR is caused by a supplier, Star drafts a supplier corrective action request (SCAR) in your template with the evidence attached, sends it after QA approval, and tracks due dates and reminders. When the supplier replies with an 8D, the AI reads it, checks that containment, root cause, corrective action and verification are complete, returns it if anything is missing, and updates the supplier scorecard."
    }, {
      topic: "NCR, SCAR & CAPA",
      question: "When does Star open a CAPA automatically?",
      answer: "On rules you set, for example three nonconformances from the same supplier and defect within 90 days, a customer complaint, an audit finding, or a quality parameter drifting towards its limit across batches. The CAPA links every related NCR and SCAR, includes a drafted problem statement and trend data, and its effectiveness check watches the next receipts or batches automatically before closure."
    }, {
      topic: "Customers & complaints",
      question: "Can Star send certificates to customers automatically?",
      answer: "Yes. When an order ships, Star collects the verified MTR or COA for every heat or lot on it, checks them against that customer's spec, generates a Certificate of Conformance or COA in the customer's template, and sends the cert pack by email, portal or EDI with the BOL and invoice. Customers can also request past certificates by order, PO or heat and receive them automatically."
    }, {
      topic: "Customers & complaints",
      question: "How does Star handle customer complaints?",
      answer: "Star reads the complaint email or form, identifies the customer, order and shipped heat or lot, pulls the original certificate and specification, and opens a customer NCR with that evidence. It lists every other shipment from the same heat or lot, drafts an acknowledgement for quality to approve, and links a SCAR or CAPA when the cause is a supplier or a repeat problem."
    }, {
      topic: "Compliance & rollout",
      question: "Is this a full QMS?",
      answer: "No. Star automates certificates, incoming inspection and the NCR, SCAR and CAPA paperwork, and can act as a lightweight quality record system. It works alongside your existing QMS, ERP or LIMS rather than replacing it."
    }, {
      topic: "Compliance & rollout",
      question: "How long does implementation take and what does it cost?",
      answer: "A proof of concept on your own certificates usually takes a few weeks. Pricing is per site plus usage. As a reference point, automating test certificates typically costs a fraction of one analyst's monthly salary. Ask for a quote based on your volume."
    }, {
      topic: "Certificates & checks",
      question: "What accuracy can we expect?",
      answer: "Star reports 96.7% field-level accuracy, above the common 95% industry benchmark, with confidence scoring so that low-certainty fields are always reviewed by a person."
    }]
  },
  Ge = {
    heading: "Send us 20 of your hardest certificates",
    text: "We will run them through Star AI bots and show you the extracted data, the spec checks and the holds, using your own standards and your own ERP fields.",
    cta: "Book a demo",
    relatedLabel: "Related:",
    related: [["MTR verification", "/mtr-automation-material-test-certificate-automation"], ["COA verification", "/coa-automation"], ["Supplier onboarding", "/supplier-onboarding-automation"], ["Supply chain automation", "https://starsoftware.co/supply-chain-automation/"]]
  },
  l = {
    title: Ne,
    hero: qe,
    stats: Se,
    what: Re,
    problems: Pe,
    beforeAfter: Me,
    how: Te,
    useCases: Ee,
    loop: Ie,
    triggers: Oe,
    records: De,
    ncrCases: Le,
    customer: Qe,
    industries: Fe,
    roi: We,
    compliance: He,
    proof: $e,
    sources: Be,
    compare: Ue,
    glossary: Ve,
    faq: Xe,
    demo: Ge
  },
  Ye = {
    ...l.faq,
    items: toFaqItems(l.faq.items, "qc-faq", {
      q: "question",
      a: "answer"
    })
  };
function dt() {
  return <CertPage title={l.title} className="qc-x"><B hero={l.hero} figures={l.stats.items.slice(0, 3)} /><U stats={{
      ...l.stats,
      items: l.stats.items.slice(3)
    }} /><CZ what={l.what} /><K problems={l.problems} /><J ba={l.beforeAfter} /><Re2 how={l.how} /><Ne2 uc={l.useCases} /><Ce2 loop={l.loop} /><Oe2 triggers={l.triggers} /><Le2 records={l.records} /><De2 cases={l.ncrCases} /><Ue2 customer={l.customer} /><Fe2 industries={l.industries} /><Ye2 roi={l.roi} /><Je compliance={l.compliance} /><Be2 proof={l.proof} /><Ce sources={l.sources} /><Ae compare={l.compare} /><We2 glossary={l.glossary} /><PageFaq faq={Ye} topics={l.faq.topics} label="quality and compliance automation" /><Ke demo={l.demo} /></CertPage>;
}
export default dt;
