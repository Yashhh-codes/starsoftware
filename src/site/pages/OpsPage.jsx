// Ported from the live site (starsoftware.co), chunk OpsPreview-VPM_SEM8.js.
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TRAILS } from '../Breadcrumb';
import { CertPage } from '../CertPage';
import { DEMO_PATH } from '../core';
import { PageFaq } from '../Faq';
import '../Footer';
import { keepIds } from '../keepIds';
import { keepInPlace } from '../keepInPlace';
import { ProductHero, HeroPanel, HeroChip } from '../ProductHero';
import { useAutoSteps, AutoStepsToggle, LiveRegion } from '../useAutoSteps';
import { useReducedMotion, useOnScreen, Icon } from '../useHomeMotion';
import '../useLoop';
import '../useMotion';
import './OpsPage.page.css';

/* empty css                      */function CF({
  kicker: s,
  heading: t,
  lede: a,
  className: o = "",
  id: i
}) {
  return <div className={`op-head ${o}`}>{s && <p className="op-kicker">{s}</p>}<h2 id={i}>{t}</h2>{a && <p className="op-lede">{a}</p>}</div>;
}
function U({
  as: CS = "p",
  html: t,
  className: a
}) {
  return <CS className={a} dangerouslySetInnerHTML={{
    __html: t
  }} />;
}
const K = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/;
function M({
  value: s,
  className: t
}) {
  const a = useRef(null),
    o = useReducedMotion(),
    i = useOnScreen(a, {
      threshold: .4,
      once: true
    }),
    r = K.exec(s),
    n = r && !s.includes("/"),
    [l, p] = useState(n && !o ? 0 : null);
  useEffect(() => {
    if (!n || o || !i) return;
    const c = parseFloat(r[2]),
      g = performance.now();
    let m = 0;
    const j = L => {
      const w = Math.min(1, (L - g) / 1300),
        D = 1 - (1 - w) ** 3;
      p(w >= 1 ? null : c * D), w < 1 && (m = requestAnimationFrame(j));
    };
    return m = requestAnimationFrame(j), () => cancelAnimationFrame(m);
  }, [i, o, n]);
  let d = s;
  if (l !== null && r) {
    const c = (r[2].split(".")[1] || "").length;
    d = `${r[1]}${l.toFixed(c)}${r[3]}`;
  }
  return <b ref={a} className={t}><span aria-hidden="true">{d}</span><span className="sr-only">{s}</span></b>;
}
const P = "op:use-case";
function Y(s, t) {
  s.preventDefault(), window.dispatchEvent(new CustomEvent(P, {
    detail: t
  }));
}
function k(s, t, a) {
  return o => {
    var n;
    const i = o.key === "ArrowDown" || o.key === "ArrowRight" ? 1 : o.key === "ArrowUp" || o.key === "ArrowLeft" ? -1 : 0,
      r = o.key === "Home" ? 0 : o.key === "End" ? a - 1 : i ? (s + i + a) % a : -1;
    r < 0 || (o.preventDefault(), t(r), (n = o.currentTarget.parentElement.children[r]) == null || n.focus());
  };
}
const N = "Operations and manufacturing automation",
  T = "Operations and manufacturing";
function CZ({
  lead: s,
  words: t
}) {
  const a = useReducedMotion(),
    [o, i] = useState(0);
  return useEffect(() => {
    if (a) return;
    const r = setInterval(() => i(n => (n + 1) % t.length), 2400);
    return () => clearInterval(r);
  }, [a, t.length]), <>{s}{" "}<span className="op-wheel-w" aria-hidden="true">{t.map((r, n) => <span key={r} className={n === o ? "is-on" : void 0}>{r}</span>)}</span><span className="sr-only">{t.join(", ")}</span></>;
}
function CC({
  hero: s,
  stats: t
}) {
  const {
      feed: a
    } = s,
    o = s.title.startsWith(N) ? s.title.slice(N.length).trim() : null,
    [i, r, n] = a.sum,
    l = a.rows.find(d => d.tone === "rev"),
    p = a.rows.find(d => d.tag === "SO");
  return <ProductHero className="op-ph" trail={TRAILS.team("Operations & Manufacturing")} eyebrow={s.eyebrow} title={o !== null ? <><em>{T}</em>{N.slice(T.length)}</> : s.title} tagline={<>{o}<span className="ph-sub-2"><CZ lead={s.wheelLead} words={s.wheel} /></span></>} lead={s.text} ctas={s.ctas} figures={t.items.slice(0, 3)} more={<ul className="ph-links" aria-label={s.jobsLabel}>{s.jobs.map(([d, c]) => <li key={d}><a href={`#uc-${c}`} onClick={g => Y(g, c)}>{d}</a></li>)}</ul>} visual={<><HeroPanel title={`${a.title}${a.meta}`} status={a.live} label={a.label} kpis={[[i[0], i[1], "ok"], r, [n[0], n[1], "warn"]]} rows={a.rows.map(d => ({
      ic: d.tag,
      title: d.main,
      sub: d.sub,
      st: d.st,
      tone: d.tone === "rev" ? "warn" : "ok"
    }))} gap={1700} />{l && <HeroChip at="top" tone="warn" icon="alert" title={l.main} note={l.sub} />}{p && <HeroChip at="bottom" tone="ok" icon="check" title={p.main} note={p.sub} />}</>} after={<div className="wrap op-ph-after"><p className="op-trust">{s.trust}</p><ul className="op-stats" aria-label="Results">{t.items.slice(3).map(([d, c]) => <li key={c}><M value={d} /><span>{c}</span></li>)}</ul><p className="op-stats-note">{t.note}{" "}<a href="#sources">{t.noteLink}</a>.</p></div>} />;
}
const Q = ["upload", "list", "doc", "chat"];
function J({
  what: s
}) {
  return <section className="sec op-what" id="what"><div className="wrap op-what-grid"><div><p className="op-kicker">{s.kicker}</p><h2>{s.heading}</h2>{s.paras.map(t => <p key={t} className="op-lede">{t}</p>)}<p className="op-what-best"><b>{s.bestLabel}</b>{" "}{s.best}</p></div><div className="op-order"><div className="op-order-clip" aria-hidden="true" /><p className="op-order-p"><b>{s.answerLabel}</b>{" "}{s.answer}</p><ul className="op-order-lines">{s.takeaways.map((t, a) => <li key={t}><span><Icon name={Q[a]} /></span>{t}</li>)}</ul></div></div></section>;
}
const b = {
  dock: [20, 40, 150, 300],
  line: [190, 40, 250, 130],
  ship: [460, 40, 160, 180],
  office: [190, 180, 120, 160],
  desk: [330, 180, 110, 160],
  erp: [460, 240, 160, 100]
};
function Z({
  on: s
}) {
  const t = a => `op-zone${a === s ? " is-on" : ""}`;
  return <svg className="op-plan" viewBox="0 0 640 380" aria-hidden="true"><rect x="8" y="28" width="624" height="324" rx="14" className="op-plan-wall" /><g className={t("dock")}><rect {...y(b.dock)} rx="10" />{[60, 110, 160].map(a => <rect key={a} x="10" y={a} width="10" height="34" rx="2" className="op-plan-door" />)}<rect x="-60" y="113" width="74" height="30" rx="4" className="op-plan-truck" />{[[44, 70], [80, 70], [44, 150], [80, 150], [116, 110], [44, 230], [80, 230]].map(([a, o]) => <rect key={`${a}${o}`} x={a} y={o} width="26" height="26" rx="3" className="op-plan-item" />)}</g><g className={t("line")}><rect {...y(b.line)} rx="10" /><line x1="206" y1="110" x2="424" y2="110" className="op-plan-belt" />{[214, 284, 354].map(a => <rect key={a} x={a} y="76" width="52" height="34" rx="5" className="op-plan-item" />)}{[236, 306, 376].map(a => <circle key={a} cx={a} cy="132" r="9" className="op-plan-coil" />)}</g><g className={t("ship")}><rect {...y(b.ship)} rx="10" />{[60, 110, 160].map(a => <rect key={a} x="620" y={a} width="10" height="34" rx="2" className="op-plan-door" />)}{[[486, 66], [530, 66], [486, 116], [530, 116], [486, 166], [530, 166]].map(([a, o]) => <rect key={`${a}${o}`} x={a} y={o} width="34" height="30" rx="3" className="op-plan-item" />)}</g><g className={t("office")}><rect {...y(b.office)} rx="10" /><rect x="210" y="200" width="80" height="12" rx="3" className="op-plan-item" /><rect x="222" y="250" width="56" height="34" rx="4" className="op-plan-item" /><circle cx="250" cy="304" r="10" className="op-plan-coil" /></g><g className={t("desk")}><rect {...y(b.desk)} rx="10" />{[[346, 204], [392, 204], [346, 270], [392, 270]].map(([a, o]) => <rect key={`${a}${o}`} x={a} y={o} width="36" height="40" rx="4" className="op-plan-item" />)}</g><g className={t("erp")}><rect {...y(b.erp)} rx="10" />{[480, 520, 560].map(a => <rect key={a} x={a} y="254" width="30" height="52" rx="3" className="op-plan-item" />)}{[480, 520, 560].map(a => <line key={a} x1={a + 6} y1="272" x2={a + 24} y2="272" className="op-plan-led" />)}</g>{Object.entries(ee).map(([a, o]) => <text key={a} x={b[a][0] + 12} y={b[a][1] + b[a][3] - 12} className={`op-plan-name${a === s ? " is-on" : ""}`}>{o}</text>)}{s && <g className="op-plan-pin" transform={`translate(${b[s][0] + b[s][2] - 18} ${b[s][1] + 18})`}><circle r="14" className="op-plan-ring" /><circle r="6" /></g>}</svg>;
}
const ee = {
    dock: "RECEIVING",
    line: "PRODUCTION",
    ship: "SHIPPING",
    office: "OPS OFFICE",
    desk: "ORDERS",
    erp: "ERP / IT"
  },
  y = ([s, t, a, o]) => ({
    x: s,
    y: t,
    width: a,
    height: o
  });
function Se2({
  roles: s
}) {
  const [t, a] = useState(0),
    o = s.items[t],
    i = k(t, a, s.items.length);
  return <section className="sec op-roles" id="roles"><div className="wrap op-roles-grid"><div><CF kicker={s.kicker} heading={s.heading} /><div className="op-roles-tabs" role="tablist" aria-label={s.heading}>{s.items.map((r, n) => <button key={r.ic} type="button" role="tab" id={`op-role-${r.ic}`} aria-selected={n === t} aria-controls={`op-role-panel-${r.ic}`} tabIndex={n === t ? 0 : -1} style={{
            "--i": n
          }} onClick={l => {
            keepInPlace(l.currentTarget), a(n);
          }} onKeyDown={i}><span className="op-role-ic">{r.ic}</span>{r.title}</button>)}</div></div><div className="op-roles-view" style={{
        "--at": t
      }}><Z on={o.zone} />{s.items.map((r, n) => <div key={r.ic} className="op-role-card" id={`op-role-panel-${r.ic}`} role="tabpanel" aria-labelledby={`op-role-${r.ic}`} hidden={n !== t}><span className="op-role-ic">{r.ic}</span><p>{r.text}</p></div>)}</div></div></section>;
}
function Te2({
  problems: s
}) {
  const [t, a] = useState(0),
    o = k(t, a, s.items.length);
  return <section className="sec op-problems" id="problems"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="op-pr"><div className="op-pr-quotes" role="tablist" aria-label={s.kicker}>{s.items.map((i, r) => <button key={i.title} type="button" role="tab" id={`op-pr-t${r}`} aria-selected={r === t} aria-controls={`op-pr-p${r}`} tabIndex={r === t ? 0 : -1} onClick={() => a(r)} onKeyDown={o}><span className="op-pr-n" aria-hidden="true">{String(r + 1).padStart(2, "0")}</span>{i.q}</button>)}</div>{s.items.map((i, r) => <article key={i.title} className="op-ticket" id={`op-pr-p${r}`} role="tabpanel" aria-labelledby={`op-pr-t${r}`} hidden={r !== t}><div className="op-ticket-top" aria-hidden="true"><span className="op-ticket-id">#{String(r + 1).padStart(2, "0")}</span><span className="op-ticket-open"><i />Open</span></div><h3>{i.title}</h3><p className="op-ticket-p">{i.text}</p><div className="op-ticket-fix"><span className="op-ticket-ic"><Icon name="check" /></span><p><b>{s.fixLabel}</b>{" "}{i.fix}</p></div><p className="op-ticket-gain"><Icon name="pulse" />{i.gain}</p></article>)}</div></div></section>;
}
const ae = [.92, .8, .66, .74, .58, .88, .62];
function Re2({
  data: s
}) {
  const [t, a] = useState(false),
    [o, i, r] = s.head;
  return <section className="sec op-ba" id="before-after"><div className="wrap"><div className="op-ba-top"><CF kicker={s.kicker} heading={s.heading} /><div className="op-switch" role="group" aria-label={s.heading}><button type="button" aria-pressed={!t} onClick={() => a(false)}><Icon name="clock" />{i}</button><button type="button" aria-pressed={t} onClick={() => a(true)}><Icon name="check" />{r}</button></div></div><div className={`op-ba-board${t ? " is-star" : ""}`}><p className="op-ba-label" aria-hidden="true"><span>{o}</span><span>{t ? r : i}</span></p><ol>{s.rows.map(([n, l, p], d) => <li key={n}><span className="op-ba-task">{n}</span><span className="op-ba-how"><span className="op-ba-bar" aria-hidden="true"><i style={{
                  "--w": t ? .12 : ae[d]
                }} /></span><span className="op-ba-m" hidden={t}>{l}</span><span className="op-ba-s" hidden={!t}>{p}</span></span></li>)}</ol></div></div></section>;
}
function ie() {
  const s = ["Inbox", "Scanner", "Portal", "SFTP", "ERP"];
  return <div className="op-v op-v-capture"><ul>{s.map((t, a) => <li key={t} style={{
        "--i": a
      }}>{t}</li>)}</ul><span className="op-v-arrow" /><div className="op-v-tray">{["packing list", "ASN 856", "MTR", "PO"].map((t, a) => <span key={t} style={{
        "--i": a
      }}><Icon name="doc" />{t}</span>)}</div></div>;
}
function ne() {
  return <div className="op-v op-v-understand"><div className="op-v-doc"><b>MTR · 3 heats</b>{["2-1-8508", "4B221", "K71542"].map((s, t) => <span key={s} style={{
        "--i": t
      }}>heat {s}</span>)}</div><div className="op-v-map"><span>HR PL 1/2 x 96 x 240 A36</span><Icon name="right" /><b>PL-A36-0500-96240</b></div></div>;
}
function oe() {
  const s = [["Item", 1], ["Quantity", 0], ["Price", 1], ["Heat", 1], ["Date", 1], ["Credit", 1], ["Spec", 1]];
  return <div className="op-v op-v-check"><p>PO 77455 · line 4</p><ul>{s.map(([t, a], o) => <li key={t} className={a ? "ok" : "warn"} style={{
        "--i": o
      }}>{t}<span>{a ? <Icon name="check" /> : <Icon name="alert" />}</span></li>)}</ul><p className="op-v-ex">18 ≠ 20 · exception card</p></div>;
}
function le() {
  const s = [["Pre-receipt", "RC-88120"], ["Sales order", "SO 51902"], ["BOL", "Load 4471"], ["Serials", "SN-26-0441"]];
  return <div className="op-v op-v-act">{s.map(([t, a], o) => <div key={t} style={{
      "--i": o
    }}><small>{t}</small><b>{a}</b><Icon name="check" /></div>)}</div>;
}
function ce() {
  const s = ["ERP", "TMS", "MES", "CRM"];
  return <div className="op-v op-v-track"><span className="op-v-hub">Star</span><ul>{s.map((t, a) => <li key={t} className={t === "TMS" ? "retry" : void 0} style={{
        "--i": a
      }}>{t}<i>{t === "TMS" ? "↻ resent" : "posted"}</i></li>)}</ul></div>;
}
const de = [ie, ne, oe, le, ce];
function Pe2({
  how: s
}) {
  const t = useRef(null),
    a = useReducedMotion(),
    o = useOnScreen(t, {
      threshold: .4
    }),
    [i, r] = useState(0),
    [n, l] = useState(false),
    p = c => {
      l(true), r(typeof c == "function" ? c(i) : c);
    },
    d = k(i, p, s.steps.length);
  return useEffect(() => {
    if (a || n || !o) return;
    const c = setTimeout(() => r(g => (g + 1) % s.steps.length), 4200);
    return () => clearTimeout(c);
  }, [i, a, n, o, s.steps.length]), <section className="sec op-how" id="how" ref={t}><div className="wrap"><CF kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="op-steps" role="tablist" aria-label={s.heading} style={{
        "--at": i
      }}>{s.steps.map(([c], g) => <button key={c} type="button" role="tab" id={`op-how-t${g}`} aria-selected={g === i} aria-controls={`op-how-p${g}`} tabIndex={g === i ? 0 : -1} className={g < i ? "is-done" : void 0} onClick={() => p(g)} onKeyDown={d}><span className="op-step-n">{g + 1}</span>{c}</button>)}</div>{s.steps.map(([c, g], m) => {
        const CJ = de[m];
        return <div key={c} className="op-step-panel" id={`op-how-p${m}`} role="tabpanel" aria-labelledby={`op-how-t${m}`} hidden={m !== i}><div className="op-step-copy"><p className="op-step-k">0{m + 1} / 0{s.steps.length}</p><h3>{c}</h3><p>{g}</p></div><div className="op-step-vis" aria-hidden="true">{m === i && <CJ />}</div></div>;
      })}</div></section>;
}
function He2({
  lines: s
}) {
  return <div className="op-log" aria-label="Example run"><div className="op-log-bar" aria-hidden="true"><i /><i /><i /></div><pre>{s.map((t, a) => <span key={a} className="op-log-l" style={{
        "--i": a
      }}>{t.map(([o, i], r) => o ? <span key={r} className={`lg-${o}`}>{keepIds(i)}</span> : <React.Fragment key={r}>{keepIds(i)}</React.Fragment>)}{`
`}</span>)}</pre></div>;
}
function Me2({
  area: s,
  labels: t,
  hidden: a
}) {
  const [o, i] = useState(0),
    r = k(o, i, s.cases.length);
  return <div className="op-uc-area" id={`uc-${s.id}`} role="tabpanel" aria-labelledby={`op-uc-t-${s.id}`} hidden={a}><div className="op-uc-list" role="tablist" aria-label={s.name} aria-orientation="vertical">{s.cases.map((n, l) => <button key={n.title} type="button" role="tab" id={`op-uc-${s.id}-t${l}`} aria-selected={l === o} aria-controls={`op-uc-${s.id}-p${l}`} tabIndex={l === o ? 0 : -1} style={{
        "--i": l
      }} onClick={p => {
        keepInPlace(p.currentTarget), i(l);
      }} onKeyDown={r}><span className={`op-lvl lv-${n.lvl.toLowerCase()}`}>{n.lvl}</span><b>{n.title}</b><Icon name="arr" /></button>)}</div>{s.cases.map((n, l) => <article key={n.title} className="op-uc-card" id={`op-uc-${s.id}-p${l}`} role="tabpanel" aria-labelledby={`op-uc-${s.id}-t${l}`} hidden={l !== o} style={{
      "--i": l
    }}><h3>{n.title}</h3><dl><div className="op-uc-prob"><dt>{t.problem}</dt><dd>{n.problem}</dd></div><div className="op-uc-does"><dt>{t.does}</dt><dd>{n.does}</dd></div></dl><He2 lines={n.mini} /><p className="op-uc-num"><Icon name="pulse" />{n.num}</p></article>)}</div>;
}
function Ue2({
  data: s
}) {
  const t = useMemo(() => s.areas.map(r => r.id), [s.areas]),
    [a, o] = useState(() => {
      if (typeof window > "u") return 0;
      const r = t.indexOf(window.location.hash.replace("#uc-", ""));
      return r >= 0 ? r : 0;
    }),
    i = k(a, o, t.length);
  return useEffect(() => {
    const r = n => {
      const l = t.indexOf(n.detail);
      l < 0 || (o(l), requestAnimationFrame(() => {
        var p;
        return (p = document.getElementById("use-cases")) == null ? void 0 : p.scrollIntoView({
          behavior: "smooth"
        });
      }));
    };
    return window.addEventListener(P, r), () => window.removeEventListener(P, r);
  }, [t]), <section className="sec op-uc" id="use-cases"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="op-uc-tabs" role="tablist" aria-label={s.tabsLabel}>{s.areas.map((r, n) => <button key={r.id} type="button" role="tab" id={`op-uc-t-${r.id}`} aria-selected={n === a} aria-controls={`uc-${r.id}`} tabIndex={n === a ? 0 : -1} onClick={() => o(n)} onKeyDown={i}>{r.name}</button>)}</div>{s.areas.map((r, n) => <Me2 key={r.id} area={r} labels={s.labels} hidden={n !== a} />)}</div></section>;
}
const ge = 3600,
  xe = 4400;
function Be2({
  thread: s
}) {
  const t = [...s.nodes, s.alert],
    a = t.length - 1,
    o = useRef(null),
    [i, r] = useState(0),
    n = useAutoSteps(o, {
      count: t.length,
      setAt: r
    }),
    l = c => n.pick(c, `Step ${c + 1} of ${t.length}: ${t[c][1]}. ${t[c][2]}`),
    p = k(i, l, t.length),
    d = i === a;
  return <section className="sec op-thread" id="thread" ref={o} data-auto={n.running ? "run" : "hold"} {...n.focusProps}><div className="wrap"><CF kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="op-th-stage" {...n.hoverProps}><div className={`op-rail${d ? " is-alarm" : ""}`} style={{
          "--at": Math.min(i, a - 1)
        }}><div className="op-rail-line" aria-hidden="true" /><div className="op-rail-stops" role="tablist" aria-label={s.heading}>{t.map(([c, g], m) => <button key={c} type="button" role="tab" id={`op-th-t${m}`} aria-selected={m === i} aria-controls={`op-th-p${m}`} tabIndex={m === i ? 0 : -1} className={`${m === a ? "op-stop-alarm" : "op-stop"}${m < i && !d ? " is-past" : ""}`} onClick={() => l(m)} onKeyDown={p}><span className="op-stop-dot" aria-hidden="true">{m === a ? <Icon name="alert" /> : d ? <Icon name="alert" /> : m < i ? <Icon name="check" /> : null}</span><em>{c}</em><b>{g}</b>{n.auto && m === i && <span className="op-prog" aria-hidden="true"><i style={{
                  "--dur": `${m === a ? xe : ge}ms`
                }} onAnimationEnd={n.onProgressEnd} /></span>}</button>)}</div><span className="op-heat" aria-hidden="true">heat 4B221</span></div>{t.map(([c, g, m], j) => <div key={c} className={`op-th-panel${j === a ? " is-alarm" : ""}`} id={`op-th-p${j}`} role="tabpanel" aria-labelledby={`op-th-t${j}`} hidden={j !== i}><span className="op-th-ic"><Icon name={j === a ? "alert" : "trace"} /></span><p><b>{g}</b>{m}</p></div>)}</div>{n.auto && <AutoStepsToggle className="op-auto" stopped={n.stopped} onToggle={n.toggle} />}<LiveRegion text={n.said} /><U className="op-note" html={s.note} /></div></section>;
}
function Fe2({
  industries: s
}) {
  const [t, a] = useState(0),
    o = k(t, a, s.items.length);
  return <section className="sec op-ind" id="industries"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} /><div className="op-ind-grid"><div className="op-ind-tabs" role="tablist" aria-label={s.kicker} aria-orientation="vertical">{s.items.map((i, r) => <button key={i.title} type="button" role="tab" id={`op-ind-t${r}`} aria-selected={r === t} aria-controls={`op-ind-p${r}`} tabIndex={r === t ? 0 : -1} style={{
            "--i": r
          }} onClick={n => {
            keepInPlace(n.currentTarget), a(r);
          }} onKeyDown={o}>{i.title}</button>)}</div>{s.items.map((i, r) => <div key={i.title} className="op-ind-panel" id={`op-ind-p${r}`} role="tabpanel" aria-labelledby={`op-ind-t${r}`} hidden={r !== t} style={{
          "--i": r
        }}><h3>{i.title}</h3><p>{i.text}</p><ol className="op-belt">{i.chips.map((n, l) => <li key={n} style={{
              "--i": l
            }}><span>{n}</span></li>)}</ol></div>)}</div></div></section>;
}
const v = s => Math.round(s).toLocaleString("en-US");
function Je({
  roi: s
}) {
  const [t, a] = useState(() => Object.fromEntries(s.inputs.map(l => [l.id, l.value]))),
    o = t.r1 * t.r2 / 60 * .9,
    i = t.r3 * t.r4 / 60 * .75 + t.r5 * t.r6 / 60 * .75,
    r = o + i,
    n = r ? o / r : 0;
  return <section className="sec op-roi" id="roi"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="op-roi-grid"><div className="op-roi-in">{s.inputs.map((l, p) => {
            const d = (t[l.id] - l.min) / (l.max - l.min) * 100;
            return <div key={l.id} className={`op-range${p > 0 && s.inputs[p - 1].group !== l.group ? " is-group" : ""}`}><label htmlFor={`op-${l.id}`}>{l.label}{" "}<output htmlFor={`op-${l.id}`}>{l.money ? "$" : ""}{v(t[l.id])}</output></label><input id={`op-${l.id}`} type="range" min={l.min} max={l.max} step={l.step} value={t[l.id]} style={{
                "--p": `${d}%`
              }} onChange={c => a(g => ({
                ...g,
                [l.id]: +c.target.value
              }))} /></div>;
          })}</div><div className="op-roi-out" aria-live="polite"><p className="op-roi-t">{s.outTitle}</p><p className="op-roi-big">{v(r)}</p><div className="op-roi-split" aria-hidden="true"><i style={{
              flexGrow: n
            }} /><i style={{
              flexGrow: 1 - n
            }} /></div><dl className="op-roi-kv"><div className="k-rec"><dt>{s.out.rec}</dt><dd>{v(o)}</dd></div><div className="k-ord"><dt>{s.out.ord}</dt><dd>{v(i)}</dd></div><div><dt>{s.out.fte}</dt><dd>{(r / 160).toFixed(1)}</dd></div><div><dt>{s.out.year}</dt><dd>${v(r * t.r7 * 12)}</dd></div></dl><p className="op-roi-note">{s.note}</p></div></div></div></section>;
}
function ke() {
  return <div className="op-pv op-pv-carrier"><div className="op-pv-day"><span className="op-pv-ok" style={{
        flexGrow: 8
      }} /><span className="op-pv-bad" style={{
        flexGrow: 8
      }} /><span className="op-pv-ok" style={{
        flexGrow: 4
      }} /></div><div className="op-pv-hours">{[["00:00", 0], ["08:00", 40], ["16:00", 80]].map(([s, t]) => <span key={s} style={{
        left: `${t}%`
      }}>{s}</span>)}</div><p className="op-pv-resend"><Icon name="upload" />resend 08:00–now</p></div>;
}
function ye() {
  return <div className="op-pv op-pv-serial"><div className="op-pv-tag"><small>operation tag</small><b>T-30918</b><ul>{["0441", "0442", "0443", "0444", "0445", "0446"].map((s, t) => <li key={s} style={{
          "--i": t
        }}>SN-26-{s}</li>)}</ul></div></div>;
}
function ve() {
  return <div className="op-pv op-pv-bol"><div className="op-pv-doc"><b>BILL OF LADING</b><span className="op-pv-field is-hot"><small>remit-to</small>branch record</span><span className="op-pv-field"><small>load</small>4471</span><span className="op-pv-lines"><i /><i /><i /></span></div><div className="op-pv-doc is-back"><b>CUSTOMS</b><span className="op-pv-lines"><i /><i /></span></div></div>;
}
const we = {
  carrier: ke,
  serial: ye,
  bol: ve
};
function Ne({
  proof: s
}) {
  const [t, a] = useState(0),
    o = k(t, a, s.projects.length);
  return <section className="sec op-proof" id="proof"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} /><ul className="op-kpis">{s.kpis.map(([i, r, n]) => <li key={r}><M value={i} className="op-kpi-k" /><span className="op-kpi-who">{r}</span><p>{n}</p></li>)}</ul><h3 className="op-proj-h">{s.projectsHeading}</h3><div className="op-proj"><div className="op-proj-tabs" role="tablist" aria-label={s.projectsHeading}>{s.projects.map((i, r) => <button key={i.pill} type="button" role="tab" id={`op-pj-t${r}`} aria-selected={r === t} aria-controls={`op-pj-p${r}`} tabIndex={r === t ? 0 : -1} onClick={() => a(r)} onKeyDown={o}>{i.pill}</button>)}</div>{s.projects.map((i, r) => {
          const CN = we[i.kind];
          return <div key={i.pill} className="op-proj-panel" id={`op-pj-p${r}`} role="tabpanel" aria-labelledby={`op-pj-t${r}`} hidden={r !== t}><div><h4>{i.title}</h4><p>{i.text}</p></div><div aria-hidden="true">{r === t && <CN />}</div></div>;
        })}</div></div></section>;
}
const Se = ({
  tone: s
}) => s === "good" ? <Icon name="check" /> : s === "bad" ? <Icon name="x" /> : <span className="op-cmp-dash" />;
function Pe({
  compare: s
}) {
  const [t, a] = useState(1),
    [o, ...i] = s.head,
    r = i.length;
  return <section className="sec op-cmp" id="compare"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} /><div className="op-cmp-pick" role="group" aria-label={s.kicker}>{i.slice(0, -1).map((n, l) => <button key={n} type="button" aria-pressed={t === l + 1} onClick={() => a(l + 1)}>{n}</button>)}</div><div className="op-cmp-wrap" data-col={t}><table className="op-cmp-t"><thead><tr><th scope="col">{o}</th>{i.map((n, l) => <th key={n} scope="col" className={`c${l + 1}${l + 1 === r ? " is-star" : ""}`}>{n}</th>)}</tr></thead><tbody>{s.rows.map(([n, ...l]) => <tr key={n}><th scope="row">{n}</th>{l.map(([p, d], c) => <td key={i[c]} className={`c${c + 1} t-${p || "mid"}${c + 1 === r ? " is-star" : ""}`}><span className="op-cmp-m" aria-hidden="true"><Se tone={p} /></span><span>{d}</span></td>)}</tr>)}</tbody></table></div></div></section>;
}
function Ee({
  heading: s,
  systems: t
}) {
  const a = t.filter(([, i]) => i === "ERP"),
    o = t.filter(([, i]) => i !== "ERP");
  return <section className="sec op-sys" id="systems"><div className="wrap"><div className="op-head"><h2>{s}</h2></div><div className="op-sys-map"><div className="op-sys-erp"><p className="op-sys-t">ERP</p><ul>{a.map(([i]) => <li key={i}>{i}</li>)}</ul></div><div className="op-sys-hub" aria-hidden="true"><span><svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 2.5l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.1-4.4 6.7-.6z" fill="currentColor" /></svg>Star AI bots</span></div><ul className="op-sys-rest">{o.map(([i, r]) => <li key={i}><b>{i}</b><i>{r}</i></li>)}</ul></div></div></section>;
}
function Ae({
  href: s,
  className: t,
  children: a
}) {
  return s.startsWith("/") ? <Link className={t} to={s}>{a}</Link> : s.startsWith("#") ? <a className={t} href={s}>{a}</a> : <a className={t} href={s} target="_blank" rel="noopener noreferrer">{a}</a>;
}
function Re({
  sources: s
}) {
  return <section className="sec op-src" id="sources"><div className="wrap"><CF kicker={s.kicker} heading={s.heading} /><ul className="op-src-list">{s.items.map(t => <li key={t.title}><Ae className={`op-paper k-${t.ic.toLowerCase()}`} href={t.href}><span className="op-paper-k">{t.ic}</span><h3>{t.title}</h3><p>{t.text}</p><span className="op-paper-go" aria-hidden="true"><Icon name="right" /></span></Ae></li>)}</ul></div></section>;
}
function Oe({
  glossary: s
}) {
  const [t, a] = useState(0),
    o = k(t, a, s.items.length);
  return <section className="sec op-gl" id="glossary"><div className="wrap op-gl-grid"><div><CF kicker={s.kicker} heading={s.heading} /><div className="op-gl-terms" role="tablist" aria-label={s.kicker}>{s.items.map(([i], r) => <button key={i} type="button" role="tab" id={`op-gl-t${r}`} aria-selected={r === t} aria-controls={`op-gl-p${r}`} tabIndex={r === t ? 0 : -1} onClick={() => a(r)} onKeyDown={o}>{i}</button>)}</div></div><div className="op-label-wrap">{s.items.map(([i, r], n) => <dl key={i} className="op-label" id={`op-gl-p${n}`} role="tabpanel" aria-labelledby={`op-gl-t${n}`} hidden={n !== t}><span className="op-label-hole" aria-hidden="true" /><dt>{i}</dt><dd>{r}</dd><span className="op-label-code" aria-hidden="true">{Array.from({
              length: 34
            }, (l, p) => <i key={p} style={{
              "--w": `${1 + (p * 7 + n * 3) % 4}px`
            }} />)}</span></dl>)}</div></div></section>;
}
function Te() {
  return <div className="op-sort" aria-hidden="true"><div className="op-sort-in">{Array.from({
        length: 5
      }, (s, t) => <span key={t} style={{
        "--i": t
      }}><Icon name="doc" /></span>)}</div><div className="op-sort-bot"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2.5l2.6 6.2 6.7.6-5.1 4.4 1.6 6.6L12 16.8l-5.8 3.5 1.6-6.6-5.1-4.4 6.7-.6z" fill="currentColor" /></svg></div><ul className="op-sort-out"><li><Icon name="check" />pre-received</li><li><Icon name="check" />entered</li><li><Icon name="check" />shipped</li><li className="is-ex"><Icon name="alert" />exception</li></ul></div>;
}
function Ie({
  demo: s
}) {
  return <section className="sec op-demo" id="demo"><div className="wrap op-demo-grid"><div><h2>{s.heading}</h2><p className="op-demo-p">{s.text}</p><Link className="btn btn-primary btn-lg" to={DEMO_PATH}>{s.cta}<Icon name="arr" /></Link><p className="op-demo-rel"><span>{s.relatedLabel}</span>{s.related.map(([t, a], o) => <React.Fragment key={a}>{o > 0 && <span aria-hidden="true"> · </span>}{a.startsWith("/") ? <Link to={a}>{t}</Link> : <a href={a} target="_blank" rel="noopener noreferrer">{t}</a>}</React.Fragment>)}</p></div><Te /></div></section>;
}
const Ce = "Operations & Manufacturing Automation: Receiving, Orders, Shipping & Shop-Floor Paperwork | Star Software",
  Me = {
    crumb: ["Home", "Teams", "Operations & Manufacturing"],
    eyebrow: "For operations & manufacturing teams",
    title: "Operations and manufacturing automation that keeps material, orders and trucks moving",
    wheelLead: "AI agents that",
    wheel: ["pre-receive every shipment", "turn customer POs into orders", "release loads to your carrier", "build BOLs and packing lists", "assign serial numbers on the line", "resend what the carrier lost", "answer “where is my order?”"],
    text: "Star AI bots do the paperwork that slows your plant down. They read packing lists, ASNs, MTRs and customer POs, check them against your ERP, and take the next step: create the receipt, the sales order, the carrier release, the BOL and packing list, the serial numbers on the line. Your people handle the exceptions, not the typing.",
    jobsLabel: "What the agents do",
    jobs: [["Pre-receive shipments", "receiving"], ["PO to sales order", "orders"], ["Release to carriers", "orders"], ["BOLs & packing lists", "orders"], ["Serial numbers & tags", "production"], ["Reports on request", "reporting"]],
    ctas: [["See it on your own documents", "#demo"], ["Browse 16 use cases", "#use-cases"]],
    trust: "Used by steel service centres, processors, pipe & valve distributors, fabricators and manufacturers · Works with INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Dynamics, Acumatica, your TMS and MES",
    feed: {
      label: "Animated example of operations agents at work",
      title: "Operations agent activity",
      meta: " · Branch 02 · today",
      live: "live",
      rows: [{
        tag: "IN",
        main: "PO 77412 · packing list + 4 MTRs matched",
        sub: "12 coils · 4 heats · item codes mapped · pre-receipt created",
        st: "READY",
        tone: "ok"
      }, {
        tag: "IN",
        main: "PO 77455 · qty on slip 18 ≠ PO 20",
        sub: "Short-ship flagged · buyer notified · rest pre-received",
        st: "CHECK",
        tone: "rev"
      }, {
        tag: "SO",
        main: "Customer PO by email → SO 51902",
        sub: "6 lines · price & credit OK · promise date sent",
        st: "CREATED",
        tone: "ok"
      }, {
        tag: "TMS",
        main: "38 releases rejected by carrier API",
        sub: "Carrier fixed outage · all 38 resent in one action",
        st: "RESENT",
        tone: "ok"
      }, {
        tag: "SHIP",
        main: "Load 4471 · BOL + packing list + certs",
        sub: "Branch remit-to applied · ASN 856 sent to customer",
        st: "SENT",
        tone: "ok"
      }, {
        tag: "PROD",
        main: "Cylinder line · step completed on tag T-30918",
        sub: "Serial numbers SN-26-0441…0446 assigned",
        st: "TAGGED",
        tone: "ok"
      }, {
        tag: "ASK",
        main: '"Open orders shipping Friday, by branch?"',
        sub: "Report built · exported to Excel · scheduled weekly",
        st: "DONE",
        tone: "ok"
      }],
      sum: [["214", "receipt lines pre-received"], ["96", "orders entered"], ["7", "exceptions for people"]]
    }
  },
  Le = {
    items: [["90%", "less manual work in receiving"], ["75%", "less order processing time"], ["95%", "on-time-in-full (OTIF)"], ["99.9%", "pre-receiving data accuracy"], ["90%", "less time searching for information"], ["24/7", "support, incl. night shift"]],
    note: "Business-impact figures from Star Software's INVEX automation programme (pre-receiving, order automation and chat assistant modules). Results vary with document mix, volume and process.",
    noteLink: "See sources"
  },
  De = {
    kicker: "Quick answer",
    heading: "What is operations and manufacturing automation?",
    paras: ["It means letting AI handle the documents and hand-offs that sit between your ERP, your suppliers, your customers, your carriers and your shop floor. Instead of someone re-typing a packing list, keying a customer PO, building a BOL by hand or chasing a carrier about a lost release, an AI agent reads the document, checks it against what the ERP already knows and does the next step."],
    bestLabel: "Best for:",
    best: "metal service centres and processors, steel and metal manufacturers, pipe, valve and fittings distributors, fabricators, and general manufacturers and wholesalers running INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Dynamics or Acumatica.",
    answerLabel: "Short answer:",
    answer: "Star AI bots for operations and manufacturing are AI agents that capture packing lists, ASNs, mill test reports, customer purchase orders and shipping data from email, EDI, portals and scanners, match them to POs, items, heats and branches in the ERP, and automatically create pre-receipts, sales orders, carrier releases, BOLs, packing lists, customs documents and production serial numbers, sending only exceptions to people.",
    takeaways: ["Receiving: 90% less manual work, 50% faster, 99.9% accurate.", "Order entry to shipment: 75% less processing time, 95% OTIF.", "Shipping documents built per branch, with certs attached.", "Ask for any report in plain English: 90% less time searching."]
  },
  $e = {
    kicker: "Built for the people who run the floor",
    heading: "Who on the operations team uses it",
    items: [{
      ic: "OPS",
      title: "Operations manager / plant manager",
      text: "Fewer bottlenecks between receiving, production and shipping, and one view of what is stuck and why.",
      zone: "office"
    }, {
      ic: "RCV",
      title: "Receiving & warehouse lead",
      text: "Trucks pre-received before they back in. The dock confirms; it doesn't type.",
      zone: "dock"
    }, {
      ic: "CS",
      title: "Customer service & inside sales",
      text: "Customer POs become sales orders without re-keying; exceptions arrive with the reason.",
      zone: "desk"
    }, {
      ic: "SHP",
      title: "Shipping & logistics coordinator",
      text: "BOLs, packing lists, cert packs, ASNs and carrier releases created and sent automatically.",
      zone: "ship"
    }, {
      ic: "PRD",
      title: "Production planner & supervisor",
      text: "Tags, serial numbers and production updates flow from the line to the ERP without paper.",
      zone: "line"
    }, {
      ic: "IT",
      title: "ERP / IT owner",
      text: "Automation, validations and integrations on top of the ERP you already run, with tested upgrades.",
      zone: "erp"
    }]
  },
  Be = {
    kicker: "Does this sound like your week?",
    heading: "Operations problems teams tell us about, and how AI solves each one",
    lede: "These come straight from support tickets, project calls and go-live plans with service centres, processors and manufacturers.",
    fixLabel: "How we solve it:",
    items: [{
      q: '"The truck is here and nothing is in the system."',
      title: "Receiving waits on paperwork",
      text: "Someone matches the packing slip to the PO line by line, types tags, weights and heats, then hunts for the MTR before the material can be put away.",
      fix: "The packing list, ASN and MTRs are read the moment they arrive, matched to the PO and your item codes, and a pre-receipt is waiting when the truck backs in.",
      gain: "90% less manual work"
    }, {
      q: `"Their part number isn't our part number."`,
      title: "Supplier and customer descriptions don't match your items",
      text: '"HR PL 1/2 x 96 x 240 A36" on the slip, a different code in your ERP. Every mismatch is a manual lookup.',
      fix: "Product matching learns how each supplier and customer describes your items and maps them automatically, flagging only true unknowns.",
      gain: "Fewer lookups, fewer wrong receipts"
    }, {
      q: '"Customer service is buried in PDFs."',
      title: "Customer POs keyed by hand",
      text: "Orders arrive by email, EDI and portal in every format. Typing them in delays confirmations and creates price and quantity errors.",
      fix: "PO ingestion from every channel, with item, price, credit and availability checks, then the sales order is created in the ERP.",
      gain: "75% less processing time"
    }, {
      q: '"The carrier says they never got it."',
      title: "Orders lost between ERP and the carrier's TMS",
      text: "When a carrier or 3PL changes its API, releases fail silently. You find out when the truck doesn't show.",
      fix: "Every release is logged with its response. Failures alert the team, and the whole affected window can be resent in one action.",
      gain: "No silent drops"
    }, {
      q: '"Every branch needs its own paperwork."',
      title: "BOLs, packing lists and customs docs built by hand",
      text: "Each branch has its own company name and remit-to address, export loads need customs forms, and customers want certs with every shipment.",
      fix: "Shipping documents are generated from ERP data, pulling branch details from the branch record (never hard-coded), with cert packs and ASNs attached.",
      gain: "Documents out with the load"
    }, {
      q: '"Traceability lives on a clipboard."',
      title: "Serial numbers and tags tracked on paper",
      text: "Operators write serial numbers on tags and someone types them in later. Cancelled or changed orders break the trail.",
      fix: "Serial numbers are assigned automatically when a process step is completed and are kept when an order line changes, so the heat-to-serial link holds.",
      gain: "Traceability without typing"
    }]
  },
  qe = {
    kicker: "A day in operations",
    heading: "Before and after Star AI bots",
    head: ["Task", "Manual today", "With Star AI bots"],
    rows: [["Receive a truck with packing list and MTRs", "Line-by-line matching, typing tags, weights and heats", "Pre-receipt ready on arrival; dock confirms exceptions only"], ["Enter a customer PO", "Re-key every line, check price and credit separately", "Sales order created with checks done; 75% less time"], ["Release orders to the carrier", "Hope the interface worked; chase by phone", "Every release logged; failures alerted and resent in bulk"], ["Build BOL, packing list and customs docs", "Templates edited per branch and per load", "Generated from ERP data with branch details and certs"], ["Record serial numbers in production", "Written on tags, typed in later", "Assigned automatically at the process step"], ["Bulk POs or SOs from a spreadsheet", "Hours of copy-paste", "Mass upload in seconds, validated"], ['"Which orders ship Friday?"', "Ask IT, wait for a report", "Ask the reporting agent; export or schedule it"]]
  },
  Fe = {
    kicker: "How it works",
    heading: "From document to done, in five steps",
    lede: "The same five steps run behind every use case on this page: receiving, orders, shipping, production or reporting.",
    steps: [["Capture", "Packing lists, ASNs, MTRs, POs, emails, EDI files and spreadsheets from inboxes, scanners, portals, SFTP or the ERP database."], ["Understand", "AI reads each document, splits multi-heat or multi-order files and maps descriptions to your items."], ["Check", "Items, quantities, prices, heats, dates, credit and specs checked against the ERP and your rules."], ["Act", "Creates the pre-receipt, order, release, BOL, serial numbers or report, or routes an approval."], ["Integrate & track", "Posts to ERP, TMS, MES or CRM with an audit trail; failed hand-offs are retried or resent."]]
  },
  He = JSON.parse(`{"kicker":"Use cases","heading":"Simple and complex operations use cases, by area","lede":"Start with a simple one and add the complex ones as the team trusts the bots. Each card shows the problem, what the bot does and what changes.","tabsLabel":"Use case areas","labels":{"problem":"The problem","does":"What the bot does"},"areas":[{"id":"receiving","name":"Receiving & inventory","cases":[{"lvl":"Simple","title":"Pre-receive a truck from its packing list","problem":"The receiving clerk types every line of the packing slip into the ERP while the truck waits.","does":"Reads the packing slip or ASN as soon as it is emailed, matches each line to the open PO, and creates the pre-receipt with tags, weights and quantities. It triggers automatically when the package arrives.","mini":[[["c","# PO 77412 · Supplier: coil mill"]],[["","12 lines read · 12 matched to PO"]],[["","tags, gross/net wt, heats → "],["g","pre-receipt RC-88120"]],[["c","# dock confirms count, done"]]],"num":"90% less manual receiving work · 50% faster"},{"lvl":"Simple","title":"Mass receiving and mass PO / SO upload","problem":"Big buys, blanket orders or customer schedules arrive as spreadsheets and get copied in row by row.","does":"Uploads hundreds of POs, SOs or receipt lines in one go, validates items, units and prices, and lists any rows it could not post with the reason.","mini":[[["","upload: blanket_release_Nov.xlsx"]],[["","412 rows · "],["g","409 posted"],[""," · "],["y","3 need review"]],[["c","# row 118: unknown item \\"SQ TUBE 2x2x.120\\""]]],"num":"Hours of copy-paste → seconds"},{"lvl":"Complex","title":"Product matching + MTR on pre-receipt","problem":"Suppliers describe material their way. The slip says \\"HR PL 1/2 x 96 x 240 A36\\"; your item is PL-A36-0500-96240. Certs come separately, and quantities sometimes differ from the PO.","does":"Maps supplier descriptions to your item codes, links each heat's MTR to its tags, builds the heat/lot/chemistry quality record and pre-receives. Short or over shipments and unknown items are held for the buyer with the PO line shown side by side.","mini":[[["","\\"HR PL 1/2 x 96 x 240 A36\\" → "],["g","PL-A36-0500-96240"],[""," (98%)"]],[["","heat 2-1-8508 → MTR linked → 3 tags"]],[["y","PO line 4: ordered 20 · slip 18 → short-ship, buyer notified"]]],"num":"99.9% accurate pre-receiving data"},{"lvl":"Complex","title":"Inbound EDI from mills and suppliers","problem":"Some suppliers send EDI 856 ASNs and 863 certs, others send PDFs. Two processes, both partly manual, and EDI errors are found late.","does":"Handles EDI (850, 810, 856, 846, 863) and PDF the same way: validates each file, maps it with per-partner rules, posts it to the ERP and retries or alerts on errors with a readable log.","mini":[[["","856 from supplier A · "],["g","valid"],[""," · 24 tags pre-received"]],[["","863 cert · heat 4B221 · "],["g","linked"]],[["r","856 from supplier B · segment TD5 missing → alert + retry"]]],"num":"One receiving flow for EDI and paper"}]},{"id":"orders","name":"Orders & shipping","cases":[{"lvl":"Simple","title":"Customer PO to sales order","problem":"Customer service re-keys POs from email and portals, then checks price, credit and stock in separate screens.","does":"Captures the PO from email, EDI 850 or portal, validates item and price against the quote or price list, runs credit and availability (ATP), creates the sales order and sends the acknowledgement.","mini":[[["","email: \\"PO 4500213 - Nov release\\""]],[["","6 lines · price ✓ · credit ✓ · ATP ✓"]],[["g","SO 51902 created · ack sent with promise date"]]],"num":"75% less order processing time"},{"lvl":"Simple","title":"BOL and packing list per branch","problem":"Each branch prints shipping documents with its own company and remit-to details, edited by hand per load.","does":"Generates the BOL and packing list from the shipment, looks up the branch's remit-to identifier and address from the ERP, and emails or prints them with the load.","mini":[[["","Load 4471 · Branch 02"]],[["","remit-to ID ← branch record → address lookup"]],[["g","BOL + packing list generated · no hard-coding"]]],"num":"Right paperwork, every branch, every load"},{"lvl":"Complex","title":"Order release to the carrier's TMS, with self-healing","problem":"A processor sends releases to its carrier's transport management system. One morning the carrier deploys an API update and every release from 8:00 am fails. Nobody notices until trucks are missing.","does":"Sends each release with carrier assignment, logs the response, alerts on failures, and once the carrier fixes its side, resends every affected order for the window in one action. Delivery status flows back to the ERP.","mini":[[["","08:00 carrier API update"]],[["r","08:02–15:58 · 38 releases rejected → alert"]],[["","15:58 carrier fixed · "],["g","resend window 08:00–now → 38/38 accepted"]]],"num":"Real event from a steel processor's carrier integration"},{"lvl":"Complex","title":"Export shipment: customs docs, certs and ASN","problem":"A cross-border load needs a proforma invoice, export customs forms, MTRs for every heat, a packing list and an ASN to the customer, often against a go-live deadline.","does":"Builds the proforma and customs documents from the order, pulls the verified MTR or COA for each heat or lot, assembles the cert pack, and sends the ASN (EDI 856) and documents to the customer and broker.","mini":[[["","SO 51877 → export (MX)"]],[["","proforma ✓ · customs form ✓ · 9 heats → 9 MTRs ✓"]],[["g","cert pack + 856 sent to customer & broker"]]],"num":"95% OTIF with order automation"}]},{"id":"production","name":"Production & shop floor","cases":[{"lvl":"Simple","title":"Production alerts and approvals","problem":"Supervisors find out about a held reservation, a rush order or a production update too late, and approvals wait in someone's inbox.","does":"Sends real-time notifications when key ERP events happen (new rush order, reservation conflict, production update) and routes approvals through your hierarchy.","mini":[[["","event: reservation conflict · coil C-2210"]],[["","→ "],["y","planner + supervisor notified"]],[["","approval: substitute grade → "],["g","approved by ops mgr"]]],"num":"Decisions in minutes, not shifts"},{"lvl":"Simple","title":"Labels and tags designed once, printed right","problem":"Customers want their own label formats, and tags are edited by hand at each work centre.","does":"A label designer builds each customer's format once; tags print with item, heat, serial, PO and barcode pulled from the ERP at the right step.","mini":[[["","customer label: \\"Fabricator X – 4x6\\""]],[["","fields: PO · heat · size · weight · barcode"]],[["g","auto-printed at packing"]]],"num":"No more hand-edited tags"},{"lvl":"Complex","title":"Automatic serial numbers in cylinder production","problem":"A cylinder manufacturer needed serial numbers assigned to operation tags as tubes move through production. Done by hand, numbers were skipped or duplicated, and cancelling an order line could wipe the record.","does":"When the defined process step is updated in the ERP, serial numbers are generated with the customer's rules and written to the operation tag. Records are kept when an SO item is cancelled or its sales category changes, and tube material specs are validated.","mini":[[["","tag T-30918 · process step complete"]],[["","→ "],["g","SN-26-0441 … SN-26-0446 assigned"]],[["","SO line cancelled → "],["y","serials retained for traceability"]]],"num":"Built and tested with the customer and the ERP vendor"},{"lvl":"Complex","title":"MES to ERP, with heat traceability through processing","problem":"The shop floor runs on an MES; the ERP doesn't know what was cut, slit or processed until someone keys it. A bad heat found later is hard to trace to finished tags.","does":"Connects the MES to the ERP so production results, scrap and new tags post in real time, carrying the parent heat and MTR onto every child tag and customer order.","mini":[[["","MES: coil C-2210 slit → 6 child tags"]],[["","heat 4B221 + MTR → "],["g","carried to all 6"]],[["","query heat 4B221 → 6 tags · 3 SOs · 1 shipped"]]],"num":"Heat-to-customer trace in seconds"}]},{"id":"reporting","name":"Planning, reporting & workflows","cases":[{"lvl":"Simple","title":"Ask for a report in plain English","problem":"Every new operational question becomes an IT ticket for a custom report.","does":"The reporting agent answers questions like \\"open orders shipping this week by branch\\", suggests fields, summarises trends and exports to Excel, CSV or PDF, or schedules it.","mini":[[["","> open orders shipping Friday by branch"]],[["g","Branch 01: 41 · Branch 02: 58 · Branch 03: 22"]],[["","export xlsx · schedule every Thursday 4pm"]]],"num":"90% less time searching for information"},{"lvl":"Simple","title":"Chat assistant in Teams or Slack","problem":"Supervisors on the floor need answers and small actions without logging into five ERP screens.","does":"Finds data across modules and takes action, such as creating a PO, from the web app, Slack or Microsoft Teams.","mini":[[["","@star where is SO 51902?"]],[["g","Picked · load 4471 · carrier ETA Thu 10:30"]],[["","@star create PO for 4 pallets of banding → "],["g","PO 77490"]]],"num":"80% fewer clicks · 2x team efficiency"},{"lvl":"Complex","title":"Workflows triggered by new ERP records","problem":"Data enters the ERP through EDI, imports and integrations, not just screens, so screen-based automation misses it.","does":"Watches the ERP's database tables and fires a workflow when a new record lands: for example, when a receipt is created for a heat already on quality hold, block allocation and tell planning.","mini":[[["","new row: receipt RC-88131 · heat K71542"]],[["","heat K71542 status = "],["r","QUALITY HOLD"]],[["","→ "],["y","allocation blocked · planner + QA notified"]]],"num":"Automation that sees every record"},{"lvl":"Complex","title":"Describe a workflow, the AI builds it","problem":"Operations knows exactly what should happen, but building it takes a developer and weeks.","does":"In Workflow Studio you type the process in plain language; the agentic builder creates the steps, routing and API calls on a visual canvas you can adjust.","mini":[[["","\\"When a customer PO asks for a date we can't meet,"]],[[""," suggest the earliest date from open production,"]],[[""," and send it to the CSR for approval.\\""]],[["g","→ 5-step workflow generated"]]],"num":"Deploy in minutes, not weeks · no code"}]}]}`),
  We = {
    kicker: "One thread through the plant",
    heading: "From dock to delivery, one heat number connects everything",
    lede: "Because the same bots handle receiving, production and shipping, a heat or lot number stays linked to its certificate, tags, orders and shipments. When something goes wrong, you see everything it touched.",
    nodes: [["01 · IN", "Packing list + MTR", "Pre-receipt, item mapped, heat linked"], ["02 · CHECK", "PO & spec match", "Qty, item, price, cert verified"], ["03 · STOCK", "Put-away", "Tag, bin and heat recorded"], ["04 · MAKE", "Processing", "Child tags and serials inherit the heat"], ["05 · ORDER", "Customer PO → SO", "Allocated to tags with the right certs"], ["06 · SHIP", "BOL, packing list, certs", "Release to carrier, ASN to customer"]],
    alert: ["!! · ALERT", "Bad heat found", "Every tag, order and shipment flagged at once"],
    note: 'Quality checks on certificates are covered in depth on the <a href="/quality-compliance-automation">Quality &amp; Compliance automation</a> page; the full inbound-outbound flow is on <a href="https://starsoftware.co/supply-chain-automation/">Supply chain automation</a>.'
  },
  Ve = {
    kicker: "By industry",
    heading: "What operations automation looks like in your type of plant",
    items: [{
      title: "Steel service centres & processors",
      text: "Coil and plate pre-receiving with MTRs, slitting and cut-to-length tags that inherit the heat, carrier releases and branch-specific shipping paperwork.",
      chips: ["pre-receiving", "TMS release", "heat trace"]
    }, {
      title: "Steel & metal manufacturers",
      text: "MES-to-ERP production updates, serial numbers and operation tags, customer label formats and cert packs out with every order.",
      chips: ["MES", "serials", "labels"]
    }, {
      title: "Pipe, valve & fittings distributors",
      text: "High line-count POs mapped to your items, buyout PO naming and printing rules, EDI with large customers and certs per heat.",
      chips: ["PO → SO", "EDI 850/856", "buyout POs"]
    }, {
      title: "Fabricators & construction suppliers",
      text: "Material traced from receiving through cutting and welding to the job, with drawings and certs linked to every piece.",
      chips: ["job traceability", "doc linking"]
    }, {
      title: "General manufacturing",
      text: "Supplier ASNs and packing slips to receipts, customer schedules to sales orders, shipping documents and reports on request.",
      chips: ["ASN", "mass upload", "reports"]
    }, {
      title: "Wholesale & distribution",
      text: "Order intake from every channel, availability and credit checks, pick-pack-ship orchestration and carrier labels.",
      chips: ["ATP", "pick/pack/ship", "OTIF"]
    }]
  },
  Xe = {
    kicker: "Estimate your savings",
    heading: "How many hours would your operations team get back?",
    lede: "Move the sliders to match your volume. The calculator applies Star's reported reductions: 90% for receiving and 75% for order and shipping paperwork.",
    inputs: [{
      id: "r1",
      label: "Receipt lines per month",
      min: 100,
      max: 1e4,
      step: 100,
      value: 1500,
      group: 0
    }, {
      id: "r2",
      label: "Minutes per receipt line today",
      min: 2,
      max: 20,
      step: 1,
      value: 6,
      group: 0
    }, {
      id: "r3",
      label: "Customer orders per month",
      min: 100,
      max: 1e4,
      step: 100,
      value: 2e3,
      group: 1
    }, {
      id: "r4",
      label: "Minutes per order today (entry + checks)",
      min: 3,
      max: 30,
      step: 1,
      value: 10,
      group: 1
    }, {
      id: "r5",
      label: "Shipments per month (BOL, packing list, certs)",
      min: 50,
      max: 5e3,
      step: 50,
      value: 800,
      group: 2
    }, {
      id: "r6",
      label: "Minutes of paperwork per shipment",
      min: 2,
      max: 30,
      step: 1,
      value: 8,
      group: 2
    }, {
      id: "r7",
      label: "Loaded hourly cost (USD)",
      min: 18,
      max: 70,
      step: 1,
      value: 32,
      group: 3,
      money: true
    }],
    outTitle: "Estimated hours saved per month",
    out: {
      fte: "full-time people freed for higher-value work",
      year: "labour value per year",
      rec: "receiving hours saved / month",
      ord: "order + shipping hours saved / month"
    },
    note: "Assumes 160 working hours per person per month. Reduction rates are Star-reported averages (receiving 90%, orders 75%); shipping paperwork uses the conservative 75%. It does not count fewer errors, faster dock turns or fewer missed deliveries. Ask us for a model on your own data."
  },
  Ge = {
    kicker: "Results and track record",
    heading: "Numbers operations leaders ask us for",
    kpis: [["95%", "Automation rate", "Across INVEX automation programmes, with 50% cost reduction and 3x faster processing."], ["10M+", "Documents processed", "With 80%+ handled touchless across receiving, quality, finance and orders."], ["10+ yrs", "INVEX partner", "Development partner behind Master Coil, INVEX SQL, EDIX and the Length Optimizer."], ["~100%", "Client retention", "About 70 specialists, 100% independent, with night-shift teams for 24/7 support."]],
    projectsHeading: "Recent operations projects (customer names withheld)",
    projects: [{
      pill: "Steel processor · logistics",
      title: "Carrier releases recovered same day",
      text: "The carrier's new API build rejected every order release from 8 am. After the carrier fixed it, Star resent the full day's releases on request, and logging now flags any repeat immediately.",
      kind: "carrier"
    }, {
      pill: "Cylinder manufacturer · production",
      title: "Serial numbers assigned at the process step",
      text: 'Automatic serial number generation for cylinder production, specified with the customer and the ERP vendor, tested through TS2 and DEV and signed off as "Tested OK".',
      kind: "serial"
    }, {
      pill: "Metals distributor · shipping",
      title: "Branch-specific BOLs and packing lists",
      text: "BOL and packing list templates that read each branch's remit-to identifier from the ERP rather than hard-coding addresses, plus export customs documents for a cross-border go-live.",
      kind: "bol"
    }]
  },
  Ue = {
    kicker: "Compare approaches",
    heading: "Star AI bots vs other ways to automate operations",
    head: ["Capability", "Manual + spreadsheets", "RPA / screen bots", "Generic OCR / IDP", "Star AI bots"],
    rows: [["Reads packing lists, MTRs, POs in any format", ["bad", "People read them"], ["bad", "No"], ["", "Yes"], ["good", "Yes, plus multi-heat / multi-order splitting"]], ["Maps supplier / customer descriptions to your items", ["bad", "Manual lookup"], ["bad", "No"], ["bad", "No"], ["good", "Yes, learns per partner"]], ["Checks against live ERP data (PO, price, credit, heat)", ["bad", "Manual"], ["", "Partly, brittle"], ["bad", "No"], ["good", "Yes, with rules and exceptions"]], ["Takes the action (receipt, SO, release, BOL, serials)", ["bad", "Manual"], ["", "Clicks screens"], ["bad", "No"], ["good", "Yes, via API, database or EDI"]], ["Survives screen or ERP upgrades", ["", "—"], ["bad", "Often breaks"], ["", "—"], ["good", "Sandbox-tested, rollback plan"]], ["Recovers failed hand-offs to carriers / partners", ["bad", "Phone calls"], ["bad", "No"], ["bad", "No"], ["good", "Logged, alerted, bulk resend"]], ["Metals-specific knowledge (heats, MTRs, coils, tags)", ["", "In people's heads"], ["bad", "No"], ["bad", "No"], ["good", "Built in"]]],
    systemsHeading: "Works with the systems you already run",
    systems: [["INVEX", "ERP"], ["STRATIX", "ERP"], ["eSTELPLAN", "ERP"], ["SAP", "ERP"], ["NetSuite", "ERP"], ["Infor", "ERP"], ["Microsoft Dynamics", "ERP"], ["Acumatica", "ERP"], ["Transport management systems", "TMS"], ["Manufacturing execution systems", "MES"], ["HubSpot · Salesforce", "CRM"], ["EDI 850 · 810 · 856 · 846 · 863", "X12 / EDIFACT"], ["SFTP · AS2 · VAN", "transport"], ["Slack · Microsoft Teams", "chat"]]
  },
  Ke = {
    kicker: "Supporting documents",
    heading: "Case studies, guides and documents to share with your team",
    items: [{
      ic: "CASE",
      title: "Basic Metals case study",
      text: "Certificate data straight into the ERP: heat-number standardisation, unit conversion and fast document retrieval by heat, gauge or product.",
      href: "/our-casestudies/basic-metals-case-study/"
    }, {
      ic: "CASE",
      title: "Flack Global Metals",
      text: "How automated mill test certificate processing lifted efficiency for a global metals supplier.",
      href: "/our-story/flack-global-metals-boosts-efficiency-with-automated-mtc-processing/"
    }, {
      ic: "CASE",
      title: "United Performance Metals case study",
      text: "Automation at a specialty metals processor and distributor.",
      href: "/our-casestudies/upm-case-study/"
    }, {
      ic: "GUIDE",
      title: "Intelligent document processing in manufacturing",
      text: "How IDP is changing quality assurance and operations on the plant floor.",
      href: "https://starsoftware.co/how-intelligent-document-processing-is-redefining-quality-assurance-in-manufacturing/"
    }, {
      ic: "GUIDE",
      title: "Test certificate automation for steel service centres",
      text: "The complete guide to automating MTRs from receiving to shipment.",
      href: "/test-certificate-automation-for-steel-service-centers-a-complete-guide/"
    }, {
      ic: "PDF",
      title: "INVEX automation solutions overview",
      text: "Pre-receiving, order automation, EDI, TMS/MES integrations, reporting agent and upgrade plan. Available on request.",
      href: "#demo"
    }]
  },
  Ye = {
    kicker: "Glossary",
    heading: "Operations terms, in plain language",
    items: [["Pre-receiving", "Creating the receipt from the supplier's packing list, ASN and certs before or as the truck arrives, so the dock only confirms."], ["ASN (EDI 856)", "Advance ship notice: an electronic list of what is on a shipment, used inbound to pre-receive and outbound to inform customers."], ["BOL (bill of lading)", "The shipping document between shipper and carrier listing goods, origin, destination and terms."], ["Packing list", "Item-by-item list of a shipment with quantities, weights, tags and heats."], ["OTIF", "On time in full: the share of orders delivered on the promised date with the full quantity."], ["TMS / MES", "Transport management system (plans loads and carriers) and manufacturing execution system (tracks production on the floor)."], ["Heat number", "The ID linking metal to its melt and mill test report; the thread for traceability through processing."], ["Operation tag / T-card", "The tag identifying material at a production step, and the visual board showing jobs moving through work centres."]]
  },
  ze = {
    kicker: "FAQ",
    heading: "Questions operations and manufacturing teams ask",
    topics: ["Receiving, orders & shipping", "Production, systems & data", "Rollout & support"],
    items: [{
      id: "best",
      topic: "Receiving, orders & shipping",
      question: "What is the best software to automate operations paperwork in a steel service center or manufacturing plant?",
      html: "<p>For metal service centers, processors, pipe and valve distributors, fabricators and general manufacturers, Star Software's AI bots are built for this work: they pre-receive shipments from packing lists and MTRs, turn customer POs into sales orders, release loads to the carrier TMS, generate branch-specific BOLs and packing lists, assign serial numbers on the shop floor and answer operational questions, all inside ERPs such as INVEX, STRATIX, eSTELPLAN, SAP, NetSuite, Infor and Dynamics. Generic OCR tools stop at extracting text; Star also checks the data against the ERP and takes the next step.</p>"
    }, {
      id: "receiving",
      topic: "Receiving, orders & shipping",
      question: "Can AI automate receiving from packing lists and mill test reports?",
      html: "<p>Yes. When a shipment's packing slip, ASN or MTR arrives, Star reads it, matches each line to the open PO and your item codes, builds the heat and lot quality record and creates the pre-receipt automatically, so the dock only confirms what is physically on the truck. Star's pre-receiving automation reports a 90% reduction in manual work, 50% faster processing and 99.9% accuracy.</p>"
    }, {
      id: "po-entry",
      topic: "Receiving, orders & shipping",
      question: "How do I automate customer purchase order entry into my ERP?",
      html: "<p>Star captures customer POs from email, EDI 850 or portals, reads the items even when customers use their own part descriptions, validates item, price, quantity and credit, checks availability, and creates the sales order in the ERP. Exceptions such as a price mismatch go to customer service with the reason. Star's order automation reports 75% less order processing time and 95% on-time-in-full delivery.</p>"
    }, {
      id: "bol",
      topic: "Receiving, orders & shipping",
      question: "Can software generate bills of lading and packing lists automatically?",
      html: "<p>Yes. When a shipment is built, Star generates the BOL, packing list, proforma invoice and any export customs documents from the ERP data, using each branch's own company and remit-to details looked up from the branch record rather than hard-coded, attaches the cert pack and sends it to the carrier and customer, including EDI 856 ASNs where required.</p>"
    }, {
      id: "tms",
      topic: "Receiving, orders & shipping",
      question: "What happens if our carrier's TMS or API goes down?",
      html: "<p>Star logs every release it sends. If a carrier or 3PL system rejects or loses orders, for example after a faulty API update, the failed releases are listed and can be resent in one action for the whole affected window, with retries and alerts so nothing silently drops.</p>"
    }, {
      id: "serials",
      topic: "Production, systems & data",
      question: "Can Star assign serial numbers or tags automatically during production?",
      html: "<p>Yes. Star has built automatic serial number generation for cylinder production in INVEX: serial numbers are assigned to the operation tag when a defined process step is completed, follow the customer's numbering rules, and are kept when a sales order item is cancelled or changed so traceability is never lost.</p>"
    }, {
      id: "erps",
      topic: "Production, systems & data",
      question: "Does it work with INVEX, STRATIX, eSTELPLAN and SAP?",
      html: "<p>Yes. Star has more than 10 years of INVEX experience and also integrates with STRATIX, eSTELPLAN, SAP, NetSuite, Infor, Microsoft Dynamics, Acumatica, transport management systems, MES platforms and CRMs such as HubSpot through APIs, database triggers, EDI and flat files.</p>"
    }, {
      id: "db-triggers",
      topic: "Production, systems & data",
      question: "Can a bot react to new records in the ERP database, not just screens?",
      html: "<p>Yes. Star can trigger workflows when new records are written to ERP database tables, for example a new receipt, tag or production update, so automation runs even when data arrives through EDI, imports or other integrations rather than a user screen.</p>"
    }, {
      id: "edi",
      topic: "Production, systems & data",
      question: "Which EDI documents are supported?",
      html: "<p>Purchase orders (850), invoices (810), advance ship notices (856), inventory (846) and material certifications (863), in ANSI X12 or EDIFACT over SFTP, AS2 or VAN, with validation, error logs, alerts and automatic retries.</p>"
    }, {
      id: "reports",
      topic: "Production, systems & data",
      question: "Can operations staff get reports without IT?",
      html: '<p>Yes. The reporting agent lets anyone type a request such as "open orders shipping this week by branch" and get the report, export it to Excel, CSV or PDF, or schedule it daily, weekly or monthly. The chat assistant works in the web app, Slack and Microsoft Teams and reports up to 90% less time spent searching.</p>'
    }, {
      id: "rpa",
      topic: "Production, systems & data",
      question: "How is this different from RPA or generic OCR?",
      html: "<p>RPA replays clicks and breaks when a screen changes; generic OCR extracts text but does not know your POs, items, heats or branches. Star's agents understand the document, check it against live ERP data and business rules, take the action and route exceptions to a person.</p>"
    }, {
      id: "replace",
      topic: "Rollout & support",
      question: "Do we have to replace our ERP or MES?",
      html: "<p>No. Star works on top of the systems you already run. It adds automation, custom screens, validations and integrations without replacing the ERP, and upgrades are tested in a sandbox with a rollback plan for zero-downtime releases.</p>"
    }, {
      id: "go-live",
      topic: "Rollout & support",
      question: "How long does it take to go live?",
      html: "<p>A focused workflow such as pre-receiving or PO-to-order usually starts with a proof of concept on your own documents in a few weeks, followed by go-live with a hypercare period and extended support shifts. Larger multi-site rollouts are phased by branch or process.</p>"
    }, {
      id: "support",
      topic: "Rollout & support",
      question: "Is support available outside office hours?",
      html: "<p>Yes. Star runs dedicated night-shift operations for 24/7 support, which matters when trucks, carriers and production lines run around the clock.</p>"
    }]
  },
  _e = {
    heading: "Send us one week of packing lists and POs",
    text: "We'll run them through the bots and show you what would have been pre-received, entered and shipped automatically, and what would have come to your team as an exception.",
    cta: "Book an operations demo",
    relatedLabel: "Related:",
    related: [["Quality & Compliance", "/quality-compliance-automation"], ["Supply chain", "https://starsoftware.co/supply-chain-automation/"], ["Sales & order processing", "/sales-order-automation"], ["Procurement", "/procurement-automation"]]
  },
  x = {
    title: Ce,
    hero: Me,
    stats: Le,
    what: De,
    roles: $e,
    problems: Be,
    beforeAfter: qe,
    how: Fe,
    useCases: He,
    thread: We,
    industries: Ve,
    roi: Xe,
    proof: Ge,
    compare: Ue,
    sources: Ke,
    glossary: Ye,
    faq: ze,
    demo: _e
  };
function ms() {
  return <CertPage title={x.title} className="ops-x"><CC hero={x.hero} stats={x.stats} /><J what={x.what} /><Se2 roles={x.roles} /><Te2 problems={x.problems} /><Re2 data={x.beforeAfter} /><Pe2 how={x.how} /><Ue2 data={x.useCases} /><Be2 thread={x.thread} /><Fe2 industries={x.industries} /><Je roi={x.roi} /><Ne proof={x.proof} /><Pe compare={x.compare} /><Ee heading={x.compare.systemsHeading} systems={x.compare.systems} /><Re sources={x.sources} /><Oe glossary={x.glossary} /><PageFaq faq={x.faq} topics={x.faq.topics} label="operations and manufacturing automation" /><Ie demo={x.demo} /></CertPage>;
}
export default ms;
