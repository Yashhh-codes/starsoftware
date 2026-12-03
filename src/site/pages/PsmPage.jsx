// Ported from the live site (starsoftware.co), chunk PsmPreview-CQCtQc4R.js.
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TRAILS } from '../Breadcrumb';
import { CertPage } from '../CertPage';
import { DEMO_PATH } from '../core';
import { PageFaq, toFaqItems } from '../Faq';
import '../Footer';
import { keepInPlace } from '../keepInPlace';
import { ProductHero, HeroFigure, HeroChip } from '../ProductHero';
import { Icon, useReducedMotion, useOnScreen } from '../useHomeMotion';
import { useLoop } from '../useLoop';
import './PsmPage.page.css';

/* empty css                      */function P({
  kicker: s,
  heading: a,
  lede: t,
  center: r = false,
  className: l = ""
}) {
  const i = Array.isArray(a) ? <>{a[0]}<em>{a[1]}</em></> : a;
  return <div className={`ps-head${r ? " is-center" : ""}${l ? ` ${l}` : ""}`}>{s && <p className="ps-kicker">{s}</p>}<h2>{i}</h2>{t && <p className="ps-lede">{t}</p>}</div>;
}
function O({
  text: s
}) {
  return s.endsWith(" →") ? <>{s.slice(0, -2)}<Icon name="arr" /></> : s;
}
function CK({
  tone: s = "info",
  dot: a = false,
  children: t,
  className: r = ""
}) {
  return <span className={`ps-chip is-${s}${r ? ` ${r}` : ""}`}>{a && <i />}{t}</span>;
}
const te = {
  user: "M16 21v-2a4 4 0 0 0-8 0v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  ack: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
  truck: "M1 3h15v13H1zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  cert: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9 7 23l5-3 5 3-1.2-9.1",
  match: "M3 6h18M3 12h18M3 18h12",
  pay: "M2 5h20v14H2zM2 10h20",
  rfq: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z",
  quote: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  so: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  ship: "M21 16V8l-9-5-9 5v8l9 5zM3.3 7 12 12l8.7-5M12 22V12",
  inv: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8",
  cash: "M20 12V8H6a2 2 0 0 1 0-4h12v4M4 6v12a2 2 0 0 0 2 2h14v-4M18 12a2 2 0 0 0 0 4h4v-4z",
  mail: "M3 5h18v14H3zM3 6l9 7 9-7",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
  camera: "M3 8h4l2-3h6l2 3h4v12H3zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  coil: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  drum: "M5 5c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5-3.1-2.5-7-2.5S5 3.6 5 5zM5 5v14c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5",
  box: "M21 16V8l-9-5-9 5v8l9 5zM3.3 7 12 12l8.7-5M12 22V12",
  bar: "M3 20h18M5 16h14M7 12h10M4 20l1-4M20 20l-1-4",
  lock: "M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4",
  doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2",
  cal: "M3 5h18v16H3zM3 10h18M8 3v4M16 3v4",
  flask: "M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7 15h10"
};
function N({
  name: s,
  className: a
}) {
  return <svg className={a} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d={te[s]} /></svg>;
}
const R = "supplier problems",
  T = [1, 2, 3, 4, 5, 6],
  q = s => typeof s == "number" ? s.toLocaleString("en-US") : s;
function re(s, a, t) {
  const [r, l] = useState(() => [3, 2, 1, 0].map(u => ({
      k: u,
      i: u,
      done: true
    }))),
    [i, n] = useState(() => a.map(u => u[1])),
    [c, d] = useState(0),
    h = useRef(4);
  return useEffect(() => {
    if (!t) return;
    let u;
    const p = setInterval(() => {
      const v = h.current;
      h.current += 1, l(g => [{
        k: v,
        i: v % s.length,
        done: false
      }, ...g].slice(0, 5)), n(g => {
        const o = [...g];
        o[0] += 1;
        const x = T[v * 5 % T.length];
        return o[x] += 1, o;
      }), d(g => g + 1), u = setTimeout(() => l(g => g.map(o => o.k === v ? {
        ...o,
        done: true
      } : o)), 900);
    }, 1800);
    return () => {
      clearInterval(p), clearTimeout(u);
    };
  }, [t, s.length]), {
    rows: r,
    counts: i,
    erp: c
  };
}
function Ie2({
  hero: s,
  strip: a
}) {
  const {
      dash: t
    } = s,
    r = useRef(null),
    l = useReducedMotion(),
    i = useOnScreen(r, {
      threshold: .2
    }),
    n = !l && i,
    {
      rows: c,
      counts: d,
      erp: h
    } = re(t.feed, t.side, n),
    [u, y] = useState(0);
  useEffect(() => {
    if (!n) return;
    const j = setInterval(() => y(w => (w + 1) % t.alerts.length), 4600);
    return () => clearInterval(j);
  }, [n, t.alerts.length]);
  const [p, v] = s.title,
    g = p.trim(),
    [o, x] = g.includes(R) ? g.split(R) : [g, null],
    f = s.ctas[0][0].replace(/ →$/, ""),
    M = t.feed.find(j => j[3] === "Released to ERP");
  return <ProductHero className="ps-ph" trail={TRAILS.team("Procurement & Supplier Management")} eyebrow={s.kicker} title={x === null ? g : <>{o}<em>{R}</em>{x}</>} tagline={v} lead={s.lead} ctas={[[f, s.ctas[0][1]], s.ctas[1]]} figures={s.proof} visual={<div ref={r}><HeroFigure className="ps-dash" title={t.title} status={t.live} label={t.label}><div className="ps-dash-body"><ul className="ps-dash-side">{t.side.map(([j], w) => <li key={j} className={w === 0 ? "is-on" : void 0}>{j}{" "}<em>{q(d[w])}</em></li>)}</ul><div className="ps-dash-main"><dl className="ps-kpis">{t.kpis.map(([j, w]) => <div key={j}><dt>{j}</dt><dd>{q(typeof w == "number" ? w + h : w)}</dd></div>)}</dl><ul className="ps-feed">{c.map(j => {
              const [w, V, W, F] = t.feed[j.i];
              return <li key={j.k}><span><b>{w}</b><small>{V}</small></span><small className="ps-feed-by">{t.agent}</small>{j.done ? <CK tone={W} dot={true}>{F}</CK> : <CK tone="gray" className="is-reading">{t.reading}</CK>}</li>;
            })}</ul></div></div><div className="ps-alerts">{t.alerts.map((j, w) => <div key={j.b} className={`ps-alert${w === u ? " is-on" : ""}`} aria-hidden={w !== u}><CK tone={j.cls} dot={true}>{j.chip}</CK><p><b>{j.b}</b>{j.text}</p></div>)}</div></HeroFigure>{M && <HeroChip at="bottom" tone="ok" icon="check" title={M[3]} note={M[0]} />}</div>} after={<div className="wrap"><p className="ps-strip"><b>{a.b}</b>{a.text}</p></div>} />;
}
function I({
  items: s,
  rev: a,
  lit: t
}) {
  const r = [...s, ...s];
  return <div className={`ps-track${a ? " is-rev" : ""}`} aria-hidden={t || void 0}>{r.map((l, i) => <span key={`${l}-${i}`} className="ps-pill" aria-hidden={i >= s.length || void 0}><N name="doc" />{l}</span>)}</div>;
}
function Ne2({
  documents: s
}) {
  return <section className="sec ps-docs" id="documents"><div className="wrap"><P kicker={s.kicker} heading={s.heading} lede={s.lede} center={true} /></div><div className="ps-reel"><div className="ps-reel-rows">{s.rows.map((a, t) => <I key={a[0]} items={a} rev={t === 1} />)}</div><div className="ps-reel-rows is-lit" aria-hidden="true">{s.rows.map((a, t) => <I key={a[0]} items={a} rev={t === 1} lit={true} />)}</div><div className="ps-lens" aria-hidden="true"><span /></div></div></section>;
}
const E = {
    ok: "done",
    warn: "warn",
    bad: "fail",
    skip: "skip"
  },
  L = {
    ok: "g",
    warn: "y",
    bad: "r",
    skip: ""
  };
function le(s, a) {
  const t = [];
  let r = {
    inb: a.inbound.map(() => ["", ""]),
    outb: a.outbound.map(() => ["", ""]),
    prog: [0, 0],
    orders: s.orders.map(() => null),
    log: [],
    result: false,
    tag: "",
    state: ["info", a.running]
  };
  const l = c => {
      r = {
        ...r,
        ...c
      }, t.push(r);
    },
    i = (c, d = "") => [...r.log, [c, d]].slice(-40),
    n = (c, d, h) => {
      const u = r[c].map((y, p) => p === d ? h : y);
      return {
        [c]: u
      };
    };
  return l({}), l({
    log: i(`▸ ${a.tracing} ${s.tag}`)
  }), s.inb.forEach(([c, d], h) => {
    if (c === "block") {
      l(n("inb", h, ["blocked", d]));
      return;
    }
    l(n("inb", h, ["active", ""]));
    const u = h === 3 ? s.q : a.inbound[h][1],
      y = c === "skip" ? [`· ${s.q}${a.notRequired}`, ""] : [`${c === "ok" ? "✓ " : "! "}${u}: ${d}`, L[c]];
    l({
      ...n("inb", h, [E[c], d]),
      prog: [h / 5 * 92, r.prog[1]],
      log: i(...y)
    }), (c === "bad" || c === "warn") && (s.logs.forEach(([p, v]) => l({
      log: i(p, v)
    })), r = {
      ...r,
      tag: c === "bad" ? "bad" : "warn"
    }, s.orders.forEach((p, v) => {
      l({
        orders: r.orders.map((g, o) => o === v ? p : g),
        log: i(`${p[2] === "ok" ? "✓ " : "! "}${p[0]} · ${p[3]}`, L[p[2]])
      });
    }), l({
      result: true
    }));
  }), s.outb === "block" ? l({
    outb: a.outbound.map(() => ["blocked", ""])
  }) : s.outb === "partial" ? l({
    outb: s.partial.map(([c, d]) => [c === "ok" ? "done" : "blocked", d]),
    prog: [r.prog[0], 37]
  }) : s.outb.forEach(([c, d], h) => {
    l(n("outb", h, ["active", ""])), l({
      ...n("outb", h, [E[c], d]),
      prog: [r.prog[0], h / 5 * 92],
      log: i(`✓ ${a.outbound[h][1]}: ${d}`, "g")
    });
  }), l({
    log: i(...s.tail),
    state: s.state
  }), t;
}
function B({
  label: s,
  nodes: a,
  states: t,
  prog: r,
  qLabel: l,
  shipLabel: i
}) {
  return <div className="ps-lane"><p className="ps-lane-label">{s}</p><ol className="ps-nodes"><li className="ps-prog" aria-hidden="true"><i style={{
          width: `${r / 92 * 100}%`
        }} /></li>{a.map(([n, c], d) => {
        const [h, u] = t[d],
          y = d === 3 && (l || i) || c;
        return <li key={c} className={`ps-node${h ? ` is-${h}` : ""}`}><span className="ps-node-ic">{h === "done" ? <Icon name="check" /> : h === "fail" ? <Icon name="x" /> : h === "warn" ? <Icon name="alert" /> : <N name={n} />}</span><b>{y}</b><small>{u}</small></li>;
      })}</ol></div>;
}
function Ce2({
  flow: s
}) {
  const [a, t] = useState(0),
    [r, l] = useState(false),
    i = useRef(null),
    n = s.scenarios[a],
    c = useMemo(() => le(n, s), [n, s]),
    d = useMemo(() => c.slice(1).map((o, x) => o.inb.some((f, M) => f[0] === "active" && c[x].inb[M][0] !== "active") || o.outb.some(f => f[0] === "active") ? 380 : 560), [c]),
    [h, u] = useLoop(i, c.length - 1, {
      gaps: d,
      hold: 7e3,
      threshold: .3
    }),
    y = useReducedMotion(),
    p = c[y ? c.length - 1 : Math.min(h, c.length - 1)],
    v = o => {
      t(o), u(0);
    },
    g = o => {
      var M;
      const x = o.key === "ArrowRight" ? 1 : o.key === "ArrowLeft" ? -1 : 0;
      if (!x) return;
      const f = (a + x + s.scenarios.length) % s.scenarios.length;
      v(f), (M = o.currentTarget.querySelectorAll('[role="tab"]')[f]) == null || M.focus();
    };
  return <section className="sec ps-flow" id="flow"><div className="wrap"><P kicker={s.kicker} heading={s.title} lede={s.lede} center={true} /><div className="ps-scn-tabs" role="tablist" aria-label={s.kicker} onKeyDown={g}>{s.scenarios.map((o, x) => <button key={o.tab} type="button" role="tab" id={`ps-scn-${x}`} aria-controls="ps-scn-panel" aria-selected={x === a} tabIndex={x === a ? 0 : -1} onClick={() => v(x)}>{o.tab}<small>{o.sub}</small></button>)}</div><p className="ps-flow-note"><strong>{s.noteB}</strong>{s.note}</p><div className="ps-flow-card" id="ps-scn-panel" role="tabpanel" aria-labelledby={`ps-scn-${a}`} ref={i}><div className="ps-flow-head"><p><b>{s.tracing}</b>{" "}<span className={`ps-tag${p.tag ? ` is-${p.tag}` : ""}`}>{n.tag}</span></p><CK tone={p.state[0]} dot={true}>{p.state[1]}</CK></div><p key={a} className="ps-story"><b>{n.storyB}</b>{n.story}</p><div className="ps-flow-grid"><div className="ps-lanes"><B label={s.laneIn} nodes={s.inbound} states={p.inb} prog={p.prog[0]} qLabel={n.q} /><B label={s.laneOut} nodes={s.outbound} states={p.outb} prog={p.prog[1]} shipLabel={n.shipLbl} /></div><div className="ps-impact"><dl className={`ps-istrip${p.result ? " is-lit" : ""}`}><div><dt>{s.stats[0]}</dt><dd>{p.result ? n.result[0] : "—"}</dd></div><div><dt>{s.stats[1]}</dt><dd>{p.result ? n.result[1] : "—"}</dd></div><div><dt>{p.result ? n.result[3] : s.stats[2]}</dt><dd>{p.result ? n.result[2] : "—"}</dd></div></dl><h3>{s.ordersTitle}{n.unit}</h3><ul className="ps-orders">{n.orders.map((o, x) => {
                const f = p.orders[x];
                return <li key={o[0]} className={f ? `is-${f[2]}` : void 0}><span><b>{o[0]}</b> · {o[1]}</span>{f ? <CK tone={f[2]}>{f[3]}</CK> : <CK tone="gray">{s.waiting}</CK>}</li>;
              })}</ul><button type="button" className="ps-logbtn" aria-expanded={r} aria-controls="ps-flow-log" onClick={() => l(o => !o)}>{s.logTitle}<Icon name="plus" /></button><div className="ps-log" id="ps-flow-log" hidden={!r}>{p.log.map(([o, x], f) => <p key={`${f}-${o}`} className={x ? `is-${x}` : void 0}>{o}</p>)}</div></div></div></div></div></section>;
}
function Oe2({
  c: s
}) {
  return <div className="ps-pane ps-collect"><h3>{s.title}{" "}<CK tone="info" dot={true}>{s.chip}</CK></h3><ul className="ps-srcs">{s.sources.map(([a, t, r]) => <li key={t}><N name={a} /><b>{t}</b><small>{r}</small></li>)}</ul><div className="ps-funnel"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{s.layer}</span></div><dl className="ps-fields">{s.fields.map(([a, t], r) => <div key={a} style={{
        "--d": `${.4 + r * .25}s`
      }}><dt>{a}</dt><dd>{t}</dd></div>)}</dl></div>;
}
function De({
  c: s
}) {
  return <div className="ps-pane ps-compare"><h3>{s.title}{" "}<CK tone="gray">{s.chip}</CK></h3><ul className="ps-rules">{s.rules.map(([a, t, r, l, i], n) => <li key={a} style={{
        "--d": `${.2 + n * .3}s`
      }}><span>{a}{t && <code>{t}</code>}{r}</span><CK tone={l}>{i}</CK></li>)}</ul></div>;
}
function Pe2({
  c: s
}) {
  return <div className="ps-pane ps-resolve"><h3>{s.title}{" "}<CK tone="warn">{s.chip}</CK></h3><div className="ps-disc"><p className="ps-disc-h"><span>{s.doc}</span><span>{s.assigned}</span></p><div className="ps-disc-scroll"><table><thead><tr>{s.head.map(a => <th key={a} scope="col">{a}</th>)}</tr></thead><tbody>{s.rows.map(a => <tr key={a[0]}>{a.map((t, r) => <td key={`${a[0]}-${r}`} className={r === 3 && t !== "—" ? "is-diff" : void 0}>{t}</td>)}</tr>)}</tbody></table></div><div className="ps-disc-f" aria-hidden="true"><span className="ps-fakebtn">{s.reject}</span><span className="ps-fakebtn is-primary">{s.accept}</span><CK tone="ok" className="ps-stamp">{s.stamp}</CK><svg className="ps-cursor" viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.5L16 20l-3 1.5-3.5-7.5L4 18z" fill="#071c32" stroke="#fff" strokeWidth="1.5" /></svg></div><p className="sr-only">{s.accept}: {s.stamp}</p></div></div>;
}
function He2({
  c: s
}) {
  return <div className="ps-pane ps-sync"><h3>{s.title}{" "}<CK tone="ok" dot={true}>{s.chip}</CK></h3><div className="ps-sync-row"><p className="ps-sys is-star"><b>{s.from[0]}</b><small>{s.from[1]}</small></p><span className="ps-pipe" aria-hidden="true"><i /><i /><i /></span><p className="ps-sys"><b>{s.to[0]}</b><small>{s.to[1]}</small></p></div><div className="ps-term">{s.log.map(([a, t], r) => <p key={a} className={t ? `is-${t}` : void 0} style={{
        "--d": `${.3 + r * .5}s`
      }}>› {a}</p>)}</div></div>;
}
const ue = [s => <Oe2 c={s.collect} />, s => <De c={s.compare} />, s => <Pe2 c={s.resolve} />, s => <He2 c={s.sync} />];
function Me2({
  how: s
}) {
  const [a, t] = useState(0),
    r = l => {
      var c;
      const i = l.key === "ArrowDown" || l.key === "ArrowRight" ? 1 : l.key === "ArrowUp" || l.key === "ArrowLeft" ? -1 : 0;
      if (!i) return;
      l.preventDefault();
      const n = (a + i + s.stages.length) % s.stages.length;
      t(n), (c = l.currentTarget.querySelectorAll('[role="tab"]')[n]) == null || c.focus();
    };
  return <section className="sec ps-how" id="how"><div className="wrap"><P kicker={s.kicker} heading={s.title} lede={s.lede} /><div className="ps-how-grid"><div className="ps-steps" role="tablist" aria-orientation="vertical" aria-label={s.kicker} onKeyDown={r}>{s.stages.map((l, i) => <button key={l.title} type="button" role="tab" id={`ps-how-${i}`} aria-controls="ps-how-panel" aria-selected={i === a} tabIndex={i === a ? 0 : -1} className={i < a ? "is-past" : void 0} style={{
            "--i": i
          }} onClick={n => {
            keepInPlace(n.currentTarget), t(i);
          }}><b>{l.title}</b><span>{l.text}</span></button>)}</div><div key={a} className="ps-how-view" id="ps-how-panel" role="tabpanel" aria-labelledby={`ps-how-${a}`} style={{
          "--at": a
        }}>{ue[a](s)}</div></div></div></section>;
}
function C({
  pop: s
}) {
  return <CK tone={s[0]} className="ps-pop">{s[1]}</CK>;
}
function Xe({
  t: s
}) {
  switch (s.id) {
    case "onboard":
      return <ul className="ps-v-checks">{s.checks.map(([a, t, r], l) => <li key={a} style={{
          "--d": `${l * .5}s`
        }}><i aria-hidden="true" />{a}{r && <CK tone={t}>{r}</CK>}</li>)}</ul>;
    case "ack":
    case "coa":
      return <div className="ps-v-minis">{s.minis.map(([a, t, r]) => <p key={a} className={r ? "is-flash" : void 0}><span>{a}</span><b>{t}</b></p>)}<C pop={s.pop} /></div>;
    case "receive":
      return <div className="ps-v-pl"><p className="ps-v-pl-h"><span>{s.head[0]}</span><span>{s.head[1]}</span></p>{s.rows.map(([a, t, r, l, i]) => <p key={t} className={i ? "is-short" : void 0}><N name={a} /><span>{t}</span><b>{r}</b><em>{l}</em></p>)}<p className="ps-v-pl-f">{s.foot}</p></div>;
    case "mtr":
      return <div className="ps-v-spec"><div className="ps-v-bars"><span className="ps-v-line"><em>{s.line}</em></span>{s.heats.map((a, t) => <i key={a} className={t === 1 ? "is-low" : void 0} />)}</div><p className="ps-v-heats">{s.heats.map(a => <span key={a}>{a}</span>)}</p><C pop={s.pop} /></div>;
    case "match":
      return <div className="ps-v-three"><p>{s.three.map((a, t) => <React.Fragment key={a}>{t > 0 && <span aria-hidden="true" />}<b>{a}</b></React.Fragment>)}</p><C pop={s.pop} /></div>;
    default:
      return null;
  }
}
function Je({
  tasks: s
}) {
  const [a, t] = useState(0),
    r = s.items[a],
    l = i => {
      var d;
      const n = i.key === "ArrowDown" || i.key === "ArrowRight" ? 1 : i.key === "ArrowUp" || i.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      i.preventDefault();
      const c = (a + n + s.items.length) % s.items.length;
      t(c), (d = i.currentTarget.querySelectorAll('[role="tab"]')[c]) == null || d.focus();
    };
  return <section className="sec ps-tasks" id="agents"><div className="wrap"><P kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="ps-tasks-grid"><div className="ps-task-list" role="tablist" aria-orientation="vertical" aria-label={s.kicker} onKeyDown={l}>{s.items.map((i, n) => <button key={i.id} type="button" role="tab" id={`ps-task-${i.id}`} aria-controls="ps-task-panel" aria-selected={n === a} tabIndex={n === a ? 0 : -1} style={{
            "--i": n
          }} onClick={c => {
            keepInPlace(c.currentTarget), t(n);
          }}><small>{i.tag}</small><b>{i.title}</b><Icon name="arr" /></button>)}</div><article key={r.id} className="ps-task" id="ps-task-panel" role="tabpanel" aria-labelledby={`ps-task-${r.id}`} style={{
          "--at": a
        }}><div className={`ps-task-vis is-${r.id}`} aria-hidden="true"><Xe t={r} /></div><div className="ps-task-txt"><span className="ps-task-tag">{r.tag}</span><h3>{r.title}</h3><p>{r.text}</p><a className="link" href="#demo"><O text={s.more} /></a></div></article></div></div></section>;
}
const H = s => new Intl.NumberFormat("en-US").format(s);
function CC({
  id: s,
  label: a,
  value: t,
  out: r,
  min: l,
  max: i,
  step: n,
  onChange: c
}) {
  return <div className="ps-slider"><label htmlFor={s}>{a}{" "}<strong>{r}</strong></label><input id={s} type="range" min={l} max={i} step={n} value={t} onChange={d => c(Number(d.target.value))} style={{
      "--p": `${(t - l) / (i - l) * 100}%`
    }} /></div>;
}
function Ge({
  roi: s
}) {
  const {
      example: a,
      calc: t
    } = s,
    [r, l] = useState(2e3),
    [i, n] = useState(5),
    [c, d] = useState(35),
    h = Math.round(r * i / 60 * c * 12),
    u = Math.round(r * i / 60);
  return <section className="sec ps-roi" id="roi"><div className="wrap"><P kicker={s.kicker} heading={s.heading} /><div className="ps-roi-grid"><div className="ps-roi-ex"><h3>{a.title}</h3><p>{a.text}</p><ol className="ps-roi-sum">{a.stats.map(([y, p], v) => <li key={y} style={{
              "--d": `${v * .15}s`
            }}><strong>{y}</strong><span>{p}</span></li>)}</ol><p className="ps-roi-note">{a.note}</p></div><div className="ps-roi-calc"><h3>{t.title}</h3><CC id="ps-roi-volume" label={t.volume} value={r} out={H(r)} min={200} max={1e4} step={100} onChange={l} /><CC id="ps-roi-minutes" label={t.minutes} value={i} out={i} min={1} max={15} step={1} onChange={n} /><CC id="ps-roi-rate" label={t.rate} value={c} out={`$${c}`} min={15} max={100} step={5} onChange={d} /><div className="ps-roi-result" aria-live="polite"><span>{t.result}</span><strong>${H(h)}</strong><i aria-hidden="true"><em style={{
                width: `${Math.min(100, u / 2500 * 100)}%`
              }} /></i></div><p className="ps-roi-note">{t.note}</p></div></div></div></section>;
}
function Fe({
  industries: s
}) {
  const [a, t] = useState(0),
    r = s.items[a],
    l = i => {
      var d;
      const n = i.key === "ArrowRight" ? 1 : i.key === "ArrowLeft" ? -1 : 0;
      if (!n) return;
      const c = (a + n + s.items.length) % s.items.length;
      t(c), (d = i.currentTarget.querySelectorAll('[role="tab"]')[c]) == null || d.focus();
    };
  return <section className="sec ps-ind" id="industries"><div className="wrap"><P kicker={s.kicker} heading={s.heading} center={true} /><div className="ps-ind-tabs" role="tablist" aria-label={s.kicker} onKeyDown={l}>{s.items.map((i, n) => <button key={i.tab} type="button" role="tab" id={`ps-ind-${n}`} aria-controls="ps-ind-panel" aria-selected={n === a} tabIndex={n === a ? 0 : -1} onClick={() => t(n)}>{i.tab}</button>)}</div><div key={a} className="ps-ind-panel" id="ps-ind-panel" role="tabpanel" aria-labelledby={`ps-ind-${a}`}><div className="ps-ind-txt"><h3>{r.title}</h3><p>{r.text}</p><ul>{r.points.map(i => <li key={i}><Icon name="check" />{i}</li>)}</ul></div><ul className="ps-tray">{r.docs.map((i, n) => <li key={i} style={{
            "--i": n
          }}><span className="ps-sheet" aria-hidden="true"><i /><i /><i /><i /></span><b>{i}</b></li>)}</ul></div></div></section>;
}
function Ve({
  i: s
}) {
  return s === 0 ? <svg viewBox="0 0 200 80" className="ps-art"><rect x="14" y="30" width="150" height="14" rx="7" className="a-track" /><rect x="14" y="30" width="150" height="14" rx="7" className="a-long" /><rect x="14" y="30" width="22" height="14" rx="7" className="a-short" /><circle cx="182" cy="37" r="11" className="a-ok" /><path d="M176.5 37.5l3.6 3.4 6.5-7" className="a-tick" /></svg> : s === 1 ? <svg viewBox="0 0 200 80" className="ps-art"><line x1="10" y1="26" x2="190" y2="26" className="a-limit" />{[0, 1, 2, 3, 4].map(a => <rect key={a} x={26 + a * 34} y={a === 3 ? 12 : 34 + a % 2 * 8} width="18" height={a === 3 ? 58 : 36 - a % 2 * 8} rx="3" className={a === 3 ? "a-bad" : "a-bar"} />)}</svg> : <svg viewBox="0 0 200 80" className="ps-art">{Array.from({
      length: 14
    }).map((a, t) => <rect key={t} x={10 + t * 13} y="30" width="9" height="20" rx="2" className={t === 0 ? "a-ask" : t === 13 ? "a-late" : "a-day"} />)}<path d="M16 22 C 70 4, 130 4, 186 22" className="a-arc" /><path d="M180 16l6 6-8 2" className="a-arc" /></svg>;
}
function Be2({
  cases: s
}) {
  return <section className="sec ps-cases" id="cases"><div className="wrap"><P kicker={s.kicker} heading={s.heading} /><div className="ps-cases-grid">{s.items.map((a, t) => <article key={a.chip} className={`ps-case${t === 0 ? " is-real" : ""}`}><div className="ps-case-art" aria-hidden="true"><Ve i={t} /></div><CK tone={t === 0 ? "ok" : "info"}>{t === 0 && <N name="cert" className="ps-chip-ic" />}{a.chip}</CK><h3>{a.title}</h3><p>{a.text}</p>{a.link[1].startsWith("/") ? <Link className="link" to={a.link[1]}><O text={a.link[0]} /></Link> : <a className="link" href={a.link[1]}><O text={a.link[0]} /></a>}</article>)}</div></div></section>;
}
function Ke({
  at: s,
  h: a
}) {
  const t = r => s === r ? " is-on" : "";
  return <div className="ps-rec" aria-hidden="true"><div className="ps-rec-top"><span><N name="ack" />{" "}{a.doc}</span><em>Ridgeline Steel</em></div><div className={`ps-rec-z ps-rec-ev${t(1)}`}><span className="ps-rec-thumb"><i /><i /><i /><i /><b /></span><div><p className="ps-rec-rule">{a.rule[0]}<code>{a.rule[1]}</code>{a.rule[2]}</p><p className="ps-rec-diff"><span>{a.row[1]}</span><Icon name="right" /><b>{a.row[2]}</b><em>{a.row[3]}</em></p></div></div><div className={`ps-rec-z ps-rec-gate${t(0)}`}><N name="lock" /><span className="ps-fakebtn">{a.reject}</span><span className="ps-fakebtn is-primary">{a.accept}</span></div><div className="ps-rec-split"><div className={`ps-rec-z ps-rec-route${t(3)}`}><p><N name="user" /><span className="ps-rec-pill">{a.assigned}</span></p><p className="is-dim"><N name="flask" /><span className="ps-rec-pill" /></p></div><div className={`ps-rec-z ps-rec-trail${t(2)}`}><p><i /><span>{a.stamp}</span></p><p><i /><span className="ps-rec-line" /></p><p><i /><span className="ps-rec-line is-short" /></p></div></div><div className="ps-rec-split"><div className={`ps-rec-z ps-rec-keep${t(4)}`}><N name="lock" /><span className="ps-rec-cal">{Array.from({
            length: 12
          }).map((r, l) => <i key={l} />)}</span></div><div className={`ps-rec-z ps-rec-perf${t(5)}`}>{[38, 62, 30, 80, 46, 24].map((r, l) => <i key={l} style={{
          height: `${r}%`
        }} className={l === 3 ? "is-hi" : void 0} />)}</div></div></div>;
}
function Ye({
  governance: s,
  record: a
}) {
  const [t, r] = useState(0);
  return <section className="sec ps-gov" id="governance"><div className="wrap"><P kicker={s.kicker} heading={s.heading} /><div className="ps-gov-grid"><ul className="ps-gov-list">{s.items.map(([l, i], n) => <li key={l} className={n === t ? "is-open" : void 0}><button type="button" aria-expanded={n === t} aria-controls={`ps-gov-${n}`} onClick={() => r(n)}><span className="ps-gov-n">{String(n + 1).padStart(2, "0")}</span><b>{l}</b></button><p id={`ps-gov-${n}`} hidden={n !== t}>{i}</p></li>)}</ul><Ke at={t} h={a} /></div></div></section>;
}
function We({
  cta: s
}) {
  const a = t => t === "DEMO" ? DEMO_PATH : t;
  return <section className="sec ps-cta" id="demo"><div className="wrap"><div className="ps-cta-card"><div className="ps-cta-copy"><h2>{s.heading}</h2><p>{s.lede}</p><div className="ps-cta-btns"><a className="btn btn-primary btn-lg" href={a(s.ctas[0][1])}><O text={s.ctas[0][0]} /></a><a className="btn btn-outline btn-lg" href={a(s.ctas[1][1])}><Icon name="upload" />{s.ctas[1][0]}</a></div></div><ul className="ps-fan" aria-hidden="true">{s.docs.map((t, r) => <li key={t} style={{
            "--i": r
          }}><span className="ps-fan-h"><N name="doc" /><b>{t}</b></span><span className="ps-fan-lines"><i /><i /><i /></span>{r === 1 && <em className="ps-fan-flag"><Icon name="alert" /></em>}</li>)}</ul></div></div></section>;
}
const Ne = "Procurement Automation & Supplier Management for Manufacturers | Star Software",
  Se = {
    kicker: "PROCUREMENT & SUPPLIER MANAGEMENT AUTOMATION",
    title: ["Catch supplier problems ", "before they disrupt purchases, receiving, or production."],
    lead: "Turn supplier emails, PO acknowledgements, packing lists, MTRs and COAs into checked purchasing workflows. Flag price increases, short shipments, late confirmations and missing certificates early—so buyers spend less time chasing paperwork and more time keeping supply on track.",
    ctas: [["See a procurement workflow →", "#flow"], ["Review a sample supplier document", "/#contact"]],
    proof: [["Earlier", "visibility into supplier changes"], ["Fewer", "manual checks and follow-ups"], ["Buyer-led", "exception approvals"]],
    photoAlt: "A procurement lead meeting a supplier's representative across a table with sample machined parts, steel coils in the warehouse behind",
    dash: {
      label: "Animated preview of the Star supply chain workspace",
      title: "Supply chain inbox",
      live: "Sample workflow",
      side: [["Sample docs", 1412], ["PO acks", 128], ["Packing lists", 342], ["MTRs", 516], ["COAs", 74], ["Invoices", 290], ["Remittances", 62]],
      kpis: [["Sample view", "Demo"], ["Lots requiring review", "6"], ["PO changes flagged", "11"], ["Example ERP updates", 1229]],
      agent: "Star AI",
      reading: "Reading…",
      feed: [["MTR · Heat HN-51209", "Ridgeline Steel", "bad", "Hold · yield low"], ["PO ack · PO 88213", "Ridgeline Steel", "warn", "Price +3.6%"], ["Packing list · BOL 55102", "Great Lakes Coil", "ok", "Matched 25/25"], ["COA · Lot 7714-B", "Apex Chemical", "ok", "Within spec"], ["Invoice · INV 30917", "Ridgeline Steel", "ok", "3-way matched"], ["MTR · Heat 4T8812", "Keystone Tube", "ok", "Released to ERP"], ["Packing list · BOL 55140", "Midwest Plate", "bad", "Short 1 coil"], ["Remittance · $42,180", "Northgate Structures", "ok", "Applied · 2 invoices"], ["PO ack · PO 88240", "Keystone Tube", "ok", "Confirmed as ordered"], ["Customer PO · 6611", "Delta Tank Works", "ok", "Sales order created"]],
      alerts: [{
        cls: "bad",
        chip: "Lot held",
        b: "Heat HN-51209",
        text: " · Yield 33.1 ksi, ASTM A36 needs 36 min. 3 open orders flagged."
      }, {
        cls: "warn",
        chip: "Buyer review",
        b: "PO 88213",
        text: " · supplier confirmed $1,285/t against $1,240/t ordered."
      }]
    }
  },
  Me = {
    b: "Built for purchasing teams in document-heavy supply chains.",
    text: " Start with one supplier workflow; connect additional checks as your team proves value."
  },
  Pe = {
    kicker: "What Star reads",
    heading: "One supplier transaction. Multiple documents. One clear answer.",
    lede: "A purchase order alone does not tell you whether the supplier confirmed the right price, shipped the right quantity or supplied acceptable material. Star connects the documents that answer those questions.",
    rows: [["Mill test reports", "Certificates of analysis", "PO acknowledgements", "Packing lists", "Bills of lading", "ASNs", "Supplier invoices", "Freight bills"], ["Customer POs", "RFQs & drawings", "Sales order confirmations", "Remittances", "Supplier W-9s", "ISO certificates", "Insurance COIs", "PMI reports"]]
  },
  Ae = {
    kicker: "The Star workflow",
    title: ["See how one supplier exception affects ", "the entire purchase."],
    lede: "Explore four illustrative scenarios: an out-of-spec steel heat, a failed chemical COA, an under-confirmed wholesale order and a delayed manufacturing part. See how the issue is connected to POs, inventory and affected orders—not buried in an inbox.",
    noteB: "Interactive examples with fictional companies, values and timings.",
    note: " These demonstrate configured workflows, not measured customer outcomes or automatically executed production actions.",
    tracing: "Tracing",
    running: "Running",
    laneIn: "Inbound · supplier → your stock",
    laneOut: "Outbound · your stock → customer",
    inbound: [["user", "Supplier onboarding"], ["ack", "PO acknowledgement"], ["truck", "Receiving match"], ["cert", "Quality docs"], ["match", "3-way match"], ["pay", "Pay supplier"]],
    outbound: [["rfq", "RFQ"], ["quote", "Quote"], ["so", "Sales order"], ["ship", "Ship"], ["inv", "Invoice"], ["cash", "Cash application"]],
    stats: ["Caught", "Orders affected", "Value protected"],
    ordersTitle: "Open orders using this ",
    logTitle: "Activity log",
    waiting: "Waiting",
    notRequired: ": not required for this item",
    scenarios: [{
      tab: "Steel service centre",
      sub: "Heat number",
      tag: "HEAT HN-51209 · A36 PLATE",
      unit: "heat",
      storyB: "A mill cert fails at receiving.",
      story: " Star holds the lot and finds every customer order that was going to ship from it.",
      q: "MTR check",
      shipLbl: "Ship + MTR pack",
      state: ["bad", "Lot on hold"],
      inb: [["ok", "Ridgeline Steel"], ["ok", "Confirmed as ordered"], ["ok", "25/25 coils"], ["bad", "Yield 33.1 ksi ✗"], ["block", ""], ["block", "On hold"]],
      outb: "block",
      logs: [["✗ Yield 33.1 ksi is below the 36 ksi minimum (ASTM A36)", "r"], ["→ Lot 77140 moved to blocked stock in the ERP", "y"]],
      orders: [["SO-4471", "Ridgeline Fabrication", "bad", "Stopped"], ["SO-4480", "Northgate Structures", "bad", "Stopped"], ["SO-4502", "Delta Tank Works", "bad", "Stopped"]],
      tail: ["✉ Mill notified · replacement heat requested", "y"],
      result: ["4 min after receipt", "3 shipments", "$86,400", "Value stopped at the dock"]
    }, {
      tab: "Pharma & chemicals",
      sub: "Batch / lot",
      tag: "BATCH 7714-B · PARACETAMOL API",
      unit: "batch",
      storyB: `The supplier's COA says "pass". Your spec says it doesn't.`,
      story: " Star quarantines the batch before production uses it.",
      q: "COA check",
      shipLbl: "Ship + COA",
      state: ["bad", "Batch quarantined"],
      inb: [["ok", "Apex Chemical"], ["ok", "Confirmed as ordered"], ["ok", "40 drums"], ["bad", "Water 0.62% (max 0.50%) ✗"], ["block", ""], ["block", "On hold"]],
      outb: "block",
      logs: [["✗ Water (KF) 0.62% exceeds internal spec ≤ 0.50%", "r"], ["→ Batch 7714-B set to quarantine in the ERP and QMS", "y"]],
      orders: [["WO-2231", "Tablet line 2 · production", "bad", "Paused"], ["SO-9120", "Meridian Health", "warn", "Re-sourced"], ["SO-9134", "Coastline Pharmacy Supply", "warn", "Re-sourced"]],
      tail: ["✉ Supplier asked for a retest and an alternate lot", "y"],
      result: ["Before production", "1 work order, 2 sales orders", "$142,000", "Batch value protected"]
    }, {
      tab: "Wholesale distribution",
      sub: "SKU",
      tag: "SKU 40-2215 · 2″ PVC ELBOW × 1,200",
      unit: "SKU",
      storyB: "No certificate needed here.",
      story: " The supplier confirms fewer units at a higher price. Star catches it 11 days before delivery, protects your margin and re-promises only the order that is short.",
      q: "Quality docs",
      shipLbl: "Ship + ASN",
      state: ["warn", "Buyer accepted · re-promised"],
      inb: [["ok", "Keystone Supply"], ["warn", "900 of 1,200 · price +8%"], ["ok", "900/900 cartons"], ["skip", "Not required"], ["ok", "Billed at agreed price"], ["ok", "Scheduled"]],
      outb: [["ok", "Harbor Plumbing"], ["ok", "$11,880"], ["ok", "SO-7712"], ["ok", "ASN sent"], ["ok", "INV 8841"], ["ok", "Applied ✓"]],
      logs: [["! Ack shows 900 of 1,200 units at $4.32, PO price $4.00", "y"], ["→ Buyer counter-offered · supplier honoured $4.00", "g"]],
      orders: [["SO-7712", "Harbor Plumbing", "ok", "Covered"], ["SO-7720", "Westside Builders Supply", "ok", "Covered"], ["SO-7731", "Prime Mechanical", "warn", "Re-promised Dec 2"]],
      tail: ["✉ Prime Mechanical told about the new date", "y"],
      result: ["11 days early", "1 re-promised, 2 covered", "$9,480", "Margin protected"]
    }, {
      tab: "General manufacturing",
      sub: "Part number",
      tag: "PART BRK-220 · MACHINED BRACKET",
      unit: "part",
      storyB: "A supplier quietly pushes its ship date by two weeks.",
      story: " Star links the new date to the work orders and customer orders that depend on that part, and alerts the planner.",
      q: "Inspection report",
      shipLbl: "Ship",
      state: ["warn", "Delivery slip · planner alerted"],
      inb: [["ok", "Precision Castings"], ["warn", "Ship date Nov 18 → Dec 2"], ["block", "Due Dec 2"], ["block", ""], ["block", ""], ["block", ""]],
      outb: "partial",
      partial: [["ok", "Atlas Pumps"], ["ok", "$48,900"], ["ok", "SO-3307"], ["block", "Expedite"], ["block", ""], ["block", ""]],
      logs: [["! Supplier confirmed Dec 2. The PO asked for Nov 18", "y"], ["→ 2 work orders and 2 customer orders depend on BRK-220", "y"]],
      orders: [["WO-5512", "Assembly line B", "warn", "Rescheduled"], ["SO-3307", "Atlas Pumps", "bad", "At risk · expedite"], ["SO-3318", "Vertex HVAC", "ok", "Covered from stock"]],
      tail: ["✉ Expedite request sent · alternate supplier quoted", "y"],
      result: ["14 days early", "3 orders", "$212,500", "Orders protected"]
    }]
  },
  Oe = {
    kicker: "How it works",
    title: ["From supplier document to ", "buyer-ready decision."],
    lede: "Your team does not need another inbox. Star organizes incoming supplier data, compares it with agreed purchasing rules, explains exceptions and prepares approved information for your ERP.",
    stages: [{
      title: "1. Collect supplier data",
      text: "Bring together PO acknowledgements, packing lists, shipment documents and certificates from email, portals or scans."
    }, {
      title: "2. Compare to the PO",
      text: "Match supplier-confirmed quantities, unit prices, promised dates, item attributes and relevant specifications."
    }, {
      title: "3. Resolve exceptions",
      text: "Give buyers or quality reviewers the exact difference, affected records and source evidence, with a controlled decision."
    }, {
      title: "4. Update records",
      text: "Prepare or synchronize approved changes with connected systems, subject to integration scope and customer policies."
    }],
    collect: {
      title: "Incoming documents",
      chip: "Reading",
      sources: [["mail", "purchasing@", "14 new"], ["globe", "Supplier portal", "6 new"], ["camera", "Receiving dock", "9 new"]],
      layer: "Star AI extraction layer",
      fields: [["Heat no.", "HN-51209"], ["Grade", "A36"], ["Yield", "33.1 ksi"], ["PO", "88213"]]
    },
    compare: {
      title: "Rules for Ridgeline Steel",
      chip: "5 active",
      rules: [["Confirmed price within ", "±2%", " of PO line", "warn", "+3.6% · review"], ["Ship quantity matches PO ", "±1 coil", "", "ok", "Pass"], ["Yield strength ≥ ", "ASTM A36 · 36 ksi", "", "bad", "Fail · hold lot"], ["Heat number on MTR = heat on tag", "", "", "ok", "Pass"], ["Customer spec ", "Ridgeline Fab · no weld repair", "", "ok", "Pass"]]
    },
    resolve: {
      title: "Waiting on you",
      chip: "1 exception",
      doc: "PO acknowledgement · PO 88213",
      assigned: "Assigned to: Buyer, flat-rolled",
      head: ["Line", "Ordered", "Confirmed", "Diff"],
      rows: [["A36 plate ½″ × 96″", "$1,240/t", "$1,285/t", "+3.6%"], ["Ship date", "Nov 18", "Nov 18", "—"]],
      reject: "Reject",
      accept: "Accept change",
      stamp: "✓ Accepted · logged"
    },
    sync: {
      title: "Sync",
      chip: "Connected",
      from: ["Star", "validated data"],
      to: ["Your ERP", "Integration example"],
      log: [["DEMO /receipts  lot 77140 → blocked stock", "y"], ["DEMO /po/88213  line 1 price $1,285 (approved: buyer)", "g"], ["DEMO /ap/invoices INV 30917  3-way ✓", "g"], ["DEMO /sales-orders SO-4502 from customer PO 6611", "g"], ["DEMO /cash  remit $42,180 → INV 7781, 7790", "g"], ["AUDIT  14 decisions logged · 0 errors", ""]]
    }
  },
  Re = {
    kicker: "Star AI Bots for supply chain",
    heading: "Six high-friction procurement tasks you can simplify.",
    lede: "Start where supplier delays or document errors cost the most. Each workflow connects the source evidence to the buyer’s decision instead of just extracting text.",
    more: "See how it works →",
    items: [{
      id: "onboard",
      tag: "Inbound",
      title: "Supplier onboarding",
      text: "Avoid approving suppliers with missing or expired qualification documents. Collect required forms, identify gaps and route renewals to the right owner.",
      checks: [["W-9 / tax form", "ok", "Verified"], ["Bank letter", "", ""], ["ISO 9001 cert", "warn", "Expires in 21d"]]
    }, {
      id: "ack",
      tag: "Inbound",
      title: "PO acknowledgement verification",
      text: "Catch price increases, short confirmations and revised delivery dates before they surprise purchasing or production planning.",
      minis: [["PO price", "$1,240/t", ""], ["Confirmed", "$1,285/t", "flash"], ["Ship date", "Nov 18 ✓", ""]],
      pop: ["warn", "+3.6% → buyer"]
    }, {
      id: "receive",
      tag: "Receiving",
      title: "Receiving discrepancy checks",
      text: "Compare packing lists, bills of lading and purchase orders so shortages and unexpected quantities are documented before receipt is finalized.",
      head: ["Packing list vs PO", "BOL 55140"],
      rows: [["coil", "Coils", "25 / 25", "✓ Match", ""], ["drum", "Drums", "40 / 40", "✓ Match", ""], ["box", "Cartons", "46 / 48", "Short 2", "short"], ["bar", "Bar stock", "12 / 12", "✓ Match", ""]],
      foot: "→ Claim drafted for 2 cartons"
    }, {
      id: "mtr",
      tag: "Quality",
      title: "MTR / material compliance checks",
      text: "Identify missing heat references or reported test values outside selected standards and customer specifications before material is released for use.",
      line: "A36 min 36 ksi",
      heats: ["HN-51207", "HN-51209", "HN-51211"],
      pop: ["bad", "Hold"]
    }, {
      id: "coa",
      tag: "Quality",
      title: "COA / lot verification",
      text: "Compare supplier-reported lot results against your approved internal specification, and route exceptions for quality review.",
      minis: [["Assay", "99.6% ✓", ""], ["Water (KF)", "0.62%", "flash"], ["Spec limit", "≤ 0.50%", ""]],
      pop: ["bad", "Supplier says pass · we don't"]
    }, {
      id: "match",
      tag: "Finance",
      title: "Invoice-to-PO exception resolution",
      text: "Send buyers the price or quantity discrepancies affecting 3-way match, rather than repeatedly researching invoices after they arrive.",
      three: ["PO", "GRN", "INV"],
      pop: ["ok", "Matched · queued to pay"]
    }]
  },
  Ce = {
    kicker: "Illustrative ROI model",
    heading: "What could fewer manual touches mean for your team?",
    example: {
      title: "Example: 2,000 supplier documents per month",
      text: "Assume each document takes 8 minutes to manually review today, the assisted workflow saves 5 minutes on average, and fully loaded labor costs $35/hour.",
      stats: [["167 hours", "illustrative handling time freed per month"], ["$5,833", "illustrative monthly labor capacity value"], ["$70,000", "illustrative annual capacity value"]],
      note: "Formula: 2,000 × 5 minutes ÷ 60 × $35/hour. This is not a customer result, cash savings guarantee or ROI after software and implementation costs."
    },
    calc: {
      title: "Adjust the assumptions",
      volume: "Documents / month",
      minutes: "Minutes saved / document",
      rate: "Fully loaded hourly cost",
      result: "Illustrative annual labor capacity value",
      note: "Use your actual document volumes and review times to estimate a baseline. Account for exception rates, quality approvals and software costs separately."
    }
  },
  $e = {
    kicker: "Built for your industry",
    heading: "Where supplier-document exceptions cause operational delays",
    items: [{
      tab: "Steel service centres",
      title: "Steel service centres",
      text: "Steel buyers need to know when a mill changes price or ship date—and whether incoming heats are supported by acceptable certificates.",
      points: ["Compare mill confirmations with PO price and delivery dates", "Identify MTR exceptions for quality review", "Link supplier documents to the correct heat and receipt"],
      docs: ["Mill PO acks", "Mill test reports", "Packing lists", "Bills of lading", "Mill invoices", "Customer POs"]
    }, {
      tab: "Metal manufacturing",
      title: "Metal & steel manufacturing",
      text: "Manufacturers need reliable component delivery and clear visibility when a missing supplier document affects a production plan.",
      points: ["Find late confirmations and material shortfalls", "Link certificates and inspection requirements to received material", "Show which planned orders may be affected by a supplier exception"],
      docs: ["Raw material MTRs", "Drawings & RFQs", "Supplier POs", "Outside processing certs", "Invoices", "Remittances"]
    }, {
      tab: "Pipes, valves & fittings",
      title: "Pipes, valves & fittings",
      text: "Technical purchasing teams need documentation matched to the correct item, heat, size and customer requirement.",
      points: ["Compare supplier confirmations at the PO-line level", "Check required material and inspection documents", "Prepare a complete document trail for review"],
      docs: ["MTRs (EN 10204 3.1)", "PMI reports", "PO acks", "Packing lists", "Customer POs", "Invoices"]
    }, {
      tab: "Pharma & chemicals",
      title: "Pharma & chemicals",
      text: "Chemical and life-sciences buyers need supplier COAs and qualification records checked against their controlled specifications.",
      points: ["Surface missing or expired supplier documents", "Compare COA results with approved specifications", "Route out-of-limit lots to authorized quality personnel"],
      docs: ["COAs", "SDS", "Supplier qualification", "PO acks", "Invoices", "Remittances"]
    }, {
      tab: "Wholesale distribution",
      title: "Wholesale distribution",
      text: "Distributors need fewer supplier emails and fewer surprises when acknowledgements and deliveries do not match orders.",
      points: ["Catch supplier price and delivery-date changes", "Identify quantity discrepancies before receiving", "Create a buyer-readable exception list instead of another spreadsheet"],
      docs: ["Customer POs", "Vendor acks", "ASNs", "Bills of lading", "Vendor invoices", "Remittances"]
    }]
  },
  Te = {
    kicker: "Real-world problems, illustrated",
    heading: "A customer-reported result and two illustrative procurement workflows",
    items: [{
      chip: "Customer-reported outcome",
      title: "Dover Tubular Alloys — MTR review",
      text: "Dover Tubular Alloys reports that Star Software helped reduce inbound MTR checking from hours to minutes and identify errors in supplier reports.",
      link: ["Read the published customer account →", "/our-story/dover-tubular-alloys-cuts-mtr-processing-time-by-90-using-star-document-automation/"]
    }, {
      chip: "Material nonconformance",
      title: "A heat certificate reports a value outside the customer-selected acceptance limit.",
      text: "Quality reviews the source evidence and the affected receipt before material is made available.",
      link: ["Explore the workflow →", "#flow"]
    }, {
      chip: "Late supplier confirmation",
      title: "A critical component is confirmed 14 days later than requested.",
      text: "Purchasing and planning see the affected orders and can request expediting or an alternative source.",
      link: ["Explore the workflow →", "#flow"]
    }]
  },
  qe = {
    kicker: "Governance",
    heading: "Keep control over supplier decisions, exceptions and evidence.",
    items: [["Human approval gates", "Price changes, short deliveries and specification exceptions can be held for buyer or quality review."], ["Evidence on every exception", "Review extracted fields alongside the original supplier document and the rule that raised the flag."], ["Traceable decisions", "Record the reviewer, decision, reason and linked purchase/receipt records when configured."], ["Team-based responsibility", "Route commercial variances to procurement and material nonconformance to authorized quality personnel."], ["Document retention controls", "Define retention and access requirements during implementation to align with your policies."], ["Supplier performance visibility", "Track frequent exceptions, late acknowledgements, missing documents and resolution time by supplier."]]
  },
  Ie = {
    kicker: "FAQ",
    heading: "Procurement automation: common questions",
    items: [["What is procurement and supplier management automation?", "It is the use of software to connect supplier onboarding, purchase order acknowledgements, shipping documents, quality certificates and receiving records to purchase orders, specifications and ERP data. Routine matches can be processed faster while exceptions go to the responsible buyer or quality reviewer."], ["How does Star Software help procurement teams reduce manual work?", "Star Software reads supplier emails and documents, extracts line items, checks price, quantity, delivery dates and required certificates against purchasing rules, and routes discrepancies for review. This reduces repetitive data entry and back-and-forth chasing."], ["Can Star Software check supplier COAs and MTRs?", "The workflow can compare reported certificate values to selected material or product specifications and surface missing fields or out-of-range results with source evidence. Final material disposition follows the customer’s approved quality process."], ["Does Star Software replace our ERP or QMS?", "No. Star Software is designed as a document and workflow automation layer alongside existing ERP and quality systems. Available integration methods and write-back capabilities are confirmed during scoping."], ["How do we estimate ROI for procurement automation?", "Measure monthly document volume, average manual minutes per document, fully loaded labor cost, expected reduction in handling time, and implementation costs. Additional avoided costs from errors or delays should only be counted when supported by evidence."], ["Can buyers keep approval control?", "Yes, workflows can be configured so price changes, short deliveries, missing certificates and specification exceptions require review before approval or downstream updates."]]
  },
  Ee = {
    heading: "See what one supplier-document exception costs your team",
    lede: "Bring a purchase order and a supplier acknowledgement, packing list, MTR or COA. We’ll map the manual checks, demonstrate the exception workflow and estimate the time your team could save.",
    ctas: [["Request a procurement workflow review →", "DEMO"], ["Discuss a sample document", "/#contact"]],
    docs: ["Purchase order", "Supplier acknowledgement", "Packing list", "MTR", "COA"]
  },
  b = {
    title: Ne,
    hero: Se,
    strip: Me,
    documents: Pe,
    flow: Ae,
    how: Oe,
    tasks: Re,
    roi: Ce,
    industries: $e,
    cases: Te,
    governance: qe,
    faq: Ie,
    cta: Ee
  },
  Le = {
    ...b.faq,
    items: toFaqItems(b.faq.items, "ps-faq")
  },
  {
    compare: Be,
    resolve: A
  } = b.how,
  He = {
    doc: A.doc,
    rule: Be.rules[0].slice(0, 3),
    row: A.rows[0],
    reject: A.reject,
    accept: A.accept,
    assigned: A.assigned,
    stamp: A.stamp
  };
function Ze() {
  return <CertPage title={b.title} className="psm-x"><Ie2 hero={b.hero} strip={b.strip} /><Ne2 documents={b.documents} /><Ce2 flow={b.flow} /><Me2 how={b.how} /><Je tasks={b.tasks} /><Ge roi={b.roi} /><Fe industries={b.industries} /><Be2 cases={b.cases} /><Ye governance={b.governance} record={He} /><PageFaq faq={Le} label="procurement and supplier management automation" /><We cta={b.cta} /></CertPage>;
}
export default Ze;
