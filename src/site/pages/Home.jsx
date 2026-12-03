// Ported from the live site (starsoftware.co), chunk Home-BeQYNwvu.js.
import React, { useRef, useState, useLayoutEffect, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DEMO_PATH, CUSTOMER_STORIES, storyPath } from '../core';
import { Navbar, Footer } from '../Footer';
import { DocTypes, IndustriesSection } from '../IndustriesSection';
import { MtrCard, CoaCard } from '../MtrCoaCards';
import { RfqWin } from '../RfqWin';
import { SampleSection } from '../SampleSection';
import { useReducedMotion, useOnScreen, Icon, useFitScale, useCycle, useMediaQuery, IconSprite } from '../useHomeMotion';
import './Home.page.css';

const xe = [{
    src: "/home/img/color/nucor-skyline.png",
    alt: "Nucor Skyline",
    width: 112,
    height: 34
  }, {
    src: "/home/img/color/american-piping-products.png",
    alt: "American Piping Products",
    width: 115,
    height: 34
  }, {
    src: "/home/img/color/mitsubishi-electric.svg",
    alt: "Mitsubishi Electric",
    width: 95,
    height: 40
  }, {
    src: "/home/img/color/coilplus.png",
    alt: "Coilplus",
    width: 122,
    height: 30
  }, {
    src: "/home/img/color/invera.png",
    alt: "Invera",
    width: 124,
    height: 20
  }, {
    src: "/home/img/color/wilbanks.png",
    alt: "Wilbanks",
    width: 140,
    height: 28
  }],
  xs = "(max-width: 720px)",
  us = .6;
function Ms2() {
  const s = useRef(null),
    t = useRef(null),
    a = useRef(null),
    n = useRef(null),
    i = useReducedMotion(),
    r = useOnScreen(s, {
      threshold: 0
    }),
    [o, c] = useState(() => typeof document < "u" && document.readyState === "complete"),
    [d] = useState(() => typeof window < "u" && window.matchMedia(xs).matches ? "/home/media/hero-ribbon-sm.mp4" : "/home/media/hero-ribbon.mp4");
  useLayoutEffect(() => {
    var u;
    const f = s.current,
      m = a.current;
    if (!f || !m) return;
    const x = () => {
      const N = f.parentElement.getBoundingClientRect().top,
        b = Math.round(m.getBoundingClientRect().top - N);
      f.style.height = `${b}px`, f.style.setProperty("--rib-h", `${b}px`), f.style.setProperty("--rib-w", `${f.clientWidth}px`);
    };
    x(), window.addEventListener("resize", x), (u = document.fonts) == null || u.ready.then(x);
    const j = "ResizeObserver" in window ? new ResizeObserver(x) : null;
    return j == null || j.observe(t.current), () => {
      window.removeEventListener("resize", x), j == null || j.disconnect();
    };
  }, []), useEffect(() => {
    if (o) return;
    const f = () => c(true);
    return window.addEventListener("load", f, {
      once: true
    }), () => window.removeEventListener("load", f);
  }, [o]), useEffect(() => {
    var m;
    const f = n.current;
    f && (f.playbackRate = us, !i && r && o ? (m = f.play()) == null || m.catch(() => {}) : f.pause());
  }, [i, r, o]);
  const p = i ? [xe] : [xe, xe];
  return <><div className="rib-clip" ref={s} aria-hidden="true"><video ref={n} className="hero-ribbon" src={d} poster="/home/media/hero-ribbon.jpg" muted={true} loop={true} playsInline={true} preload="none" /></div><section className="hero" id="hero" ref={t}><div className="wrap hero-in"><p className="ticker"><span className="ticker-t">Documents processed with Star: <b>10M+</b></span></p><h1 className="hero-h1">Turn complex documents into <em>trusted, ERP-ready data.</em>{" "}<span>We bridge document intelligence and workflow automation, transforming unstructured information into verified data and actionable business outcomes through intelligent AI‑driven execution.</span></h1><a className="btn btn-primary btn-lg" href={DEMO_PATH}>Request a demo<Icon name="arr" /></a></div><div className="logos" ref={a}><div className="wrap logos-in"><p className="logos-label">Trusted by teams processing critical business documents</p><div className="logos-mq"><ul className={`logos-list${i ? " is-still" : ""}`} aria-label="Customers">{p.map((f, m) => f.map(x => <li key={`${m}-${x.alt}`} aria-hidden={m > 0 || void 0}><img src={x.src} alt={m > 0 ? "" : x.alt} width={x.width} height={x.height} /></li>))}</ul></div></div></div></section></>;
}
const ue = ["Two-way matching", "Three-way matching", "GL coding", "Department cost splits", "Double-billing checks", "Price variance limits", "Credit note application"],
  ps = [1, .45, .22, 0],
  js = 1800;
function Fs2() {
  const s = useRef(null),
    t = useReducedMotion(),
    a = useOnScreen(s, {
      threshold: .3
    }),
    [n, i] = useState(3);
  useEffect(() => {
    if (!a) return;
    const o = setInterval(() => i(c => (c + 1) % ue.length), t ? 3500 : js);
    return () => clearInterval(o);
  }, [a, t]);
  const r = ue.length;
  return <div className="aph-left" ref={s}><p className="aph-intro">Let your payables team stop spending hours on:</p><div className="aph-wheel"><ul aria-label="Accounts payable tasks handled automatically">{ue.map((o, c) => {
          const d = (c - n + r + 3) % r - 3;
          return <li key={o} className={`aph-w${d === 0 ? " on" : ""}${d === 3 ? " jump" : ""}`} style={{
            transform: `translateY(${d * 44}px)`,
            opacity: ps[Math.abs(d)]
          }}><span className="aph-dm" aria-hidden="true" /><span>{o}</span></li>;
        })}</ul></div></div>;
}
function Vs2() {
  const s = useRef(null);
  return useFitScale(s, 480, 580), <div className="scene-wrap aph-scene" ref={s}><div className="stage aph-inv" role="img" aria-label="Invoice being processed: payment terms read, due date calculated, early-payment saving found"><div className="aph-sheet aph-s1" /><div className="aph-sheet aph-s2" /><div className="aph-paper"><div className="aph-top"><div className="aph-brand"><i /><b /></div><div className="aph-no">INV-58217</div></div><div className="aph-line" style={{
          width: 120,
          marginTop: 48
        }} /><div className="aph-line aph-light" style={{
          width: 90
        }} /><div className="aph-grid">{[0, 1, 2].map(t => <React.Fragment key={t}><div className="aph-line aph-light" /><div className="aph-rule" /></React.Fragment>)}</div><div className="aph-rule" style={{
          marginTop: 62
        }} />{[0, 1].map(t => <React.Fragment key={t}><div className="aph-cols"><div className="aph-line aph-light" /><div className="aph-line aph-light" /><div className="aph-line aph-light" /><div className="aph-line" /></div><div className="aph-rule" /></React.Fragment>)}</div><div className="aph-pill aph-working"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" className="aph-spin"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" /></svg><span>Working out payment date</span></div><div className="aph-card" style={{
        right: -22,
        top: 196
      }}><span>Issued on</span><b>12 Mar 2026</b></div><div className="aph-card" style={{
        left: -22,
        top: 284
      }}><span>Payment terms</span><b>2% if paid in 10 days, net 45</b></div><div className="aph-card" style={{
        right: -22,
        top: 432
      }}><span>Invoice total</span><b className="aph-big">$18,400</b></div><div className="aph-pill aph-saving"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.6 2.5L16 9.5" /></svg><span>Early-pay saving found</span><em>$368</em></div></div></div>;
}
function Gs2() {
  return <div className="aph"><Fs2 /><Vs2 /></div>;
}
const L = "#cdd3de",
  A = "#8a94a6",
  CH = ({
    x: s,
    y: t,
    w: a,
    c: n = L,
    h: i = 1.6
  }) => <rect x={s} y={t} width={a} height={i} rx={i / 2} fill={n} />,
  I = ({
    children: s,
    torn: t
  }) => <svg viewBox="0 0 30 38" aria-hidden="true">{t ? <path d="M6 1.5h18v32l-2.25 1.75L19.5 33.5l-2.25 1.75L15 33.5l-2.25 1.75L10.5 33.5l-2.25 1.75L6 33.5z" fill="#fff" stroke="#c3cad6" strokeLinejoin="round" /> : <><path d="M3.5 1.5h16.5l6.5 6.5v28.5h-23z" fill="#fff" stroke="#c3cad6" strokeLinejoin="round" /><path d="M20 1.5V8h6.5" fill="#eef1f6" stroke="#c3cad6" strokeLinejoin="round" /></>}{s}</svg>,
  ke = [["Invoices", "#5b4fe0", "Line items, tax and totals", <I><CH x={6.5} y={5} w={8} c={A} /><CH x={6.5} y={8.5} w={5} /><rect x={6.5} y={13} width={17} height={2.4} rx={.6} fill="#eef1f6" /><CH x={6.5} y={17.5} w={10} /><CH x={19} y={17.5} w={4.5} /><CH x={6.5} y={20.5} w={8} /><CH x={19} y={20.5} w={4.5} /><CH x={6.5} y={23.5} w={9} /><CH x={19} y={23.5} w={4.5} /><rect x={14.5} y={28} width={9} height={4} rx={1} fill="currentColor" opacity={.14} /><CH x={16} y={29.2} w={6} c="currentColor" /></I>], ["Receipts", "#c27a12", "Merchant, date and amount", <I torn={true}><CH x={11} y={5} w={8} c={A} /><CH x={12} y={8.5} w={6} /><CH x={9} y={13} w={7} /><CH x={18} y={13} w={3} /><CH x={9} y={16} w={6} /><CH x={18} y={16} w={3} /><CH x={9} y={19} w={8} /><CH x={18} y={19} w={3} /><path d="M9 22.5h12" stroke={L} strokeDasharray="1.2 1.2" /><CH x={9} y={26} w={5} c={A} /><CH x={16.5} y={26} w={4.5} c="currentColor" /></I>], ["Remittances", "#14845e", "Payer and invoices paid", <I><CH x={6.5} y={5} w={9} c={A} /><CH x={6.5} y={9} w={13} /><CH x={6.5} y={12} w={11} /><CH x={6.5} y={15} w={12} /><path d="M3.5 21h23" stroke="#c3cad6" strokeDasharray="1.4 1.2" /><CH x={6.5} y={25} w={7} /><CH x={6.5} y={28.5} w={5} /><rect x={15.5} y={24} width={8} height={6} rx={1} fill="currentColor" opacity={.14} /><CH x={17} y={26.2} w={5} c="currentColor" /></I>], ["Bank statements", "#2e6bd6", "Transactions and balances", <I><path d="M6.5 7.2l3-1.8 3 1.8z M7 7.8v2.4M9.5 7.8v2.4M12 7.8v2.4M6.5 10.6h6" stroke={A} strokeWidth={.9} fill="none" strokeLinejoin="round" /><CH x={15} y={6.5} w={8} /><CH x={6.5} y={15} w={9} /><CH x={19.5} y={15} w={4} c="currentColor" /><CH x={6.5} y={18.5} w={7} /><CH x={19.5} y={18.5} w={4} /><CH x={6.5} y={22} w={10} /><CH x={19.5} y={22} w={4} c="currentColor" /><CH x={6.5} y={25.5} w={8} /><CH x={19.5} y={25.5} w={4} /><path d="M6.5 29.5h17" stroke={L} strokeWidth={.8} /><CH x={17} y={31.2} w={6.5} c={A} /></I>], ["ACORD insurance forms", "#8b5cf6", "Policy, insured and limits", <I><CH x={6.5} y={5} w={6} c={A} /><rect x={15} y={4} width={8.5} height={3.6} rx={.6} fill="none" stroke={L} strokeWidth={.8} /><g fill="none" stroke={L} strokeWidth={.8}><rect x={6.5} y={11} width={8} height={4.5} rx={.5} /><rect x={15.5} y={11} width={8} height={4.5} rx={.5} /><rect x={6.5} y={17} width={17} height={4.5} rx={.5} /><rect x={6.5} y={23} width={5.2} height={4.5} rx={.5} /><rect x={12.4} y={23} width={5.2} height={4.5} rx={.5} /></g><rect x={18.3} y={23} width={5.2} height={4.5} rx={.5} fill="currentColor" opacity={.14} stroke="currentColor" strokeWidth={.8} /><path d="M7.5 30.8l1 1 2-2.2" stroke="currentColor" strokeWidth={1} fill="none" strokeLinecap="round" strokeLinejoin="round" /><CH x={12} y={30.4} w={8} /></I>], ["Bills of lading", "#0e8aa8", "Shipper, consignee and cargo", <I><CH x={6.5} y={5} w={7} c={A} /><g fill="none" stroke={L} strokeWidth={.8}><rect x={6.5} y={9.5} width={8} height={7} rx={.5} /><rect x={15.5} y={9.5} width={8} height={7} rx={.5} /><rect x={6.5} y={17.5} width={17} height={8} rx={.5} /></g><CH x={7.8} y={11.3} w={4} /><CH x={16.8} y={11.3} w={4} /><CH x={7.8} y={19.5} w={9} /><CH x={7.8} y={22.5} w={6} /><path d="M16.5 23.8h5.5l-1 1.7h-3.5z M18 23.8v-2.3h2.5v2.3" stroke="currentColor" strokeWidth={.8} fill="none" strokeLinejoin="round" /><path d="M7 31.5c1.2-1.6 2.2-1.6 2.8 0s1.6 1.6 2.8-.4" stroke={A} strokeWidth={.8} fill="none" strokeLinecap="round" /><CH x={16} y={31} w={7.5} /></I>], ["Transcripts", "#c2417a", "Courses, grades and credits", <I><CH x={6.5} y={5} w={9} c={A} /><CH x={6.5} y={8.5} w={6} /><CH x={6.5} y={13} w={10} /><CH x={20} y={13} w={3.5} c="currentColor" /><CH x={6.5} y={16.5} w={8} /><CH x={20} y={16.5} w={3.5} c="currentColor" /><CH x={6.5} y={20} w={11} /><CH x={20} y={20} w={3.5} c="currentColor" /><CH x={6.5} y={23.5} w={7} /><CH x={20} y={23.5} w={3.5} c="currentColor" /><circle cx={9.5} cy={30} r={2.6} fill="none" stroke={A} strokeWidth={.8} /><circle cx={9.5} cy={30} r={1.3} fill="none" stroke={A} strokeWidth={.6} /><CH x={15} y={30.2} w={8.5} /></I>], ["Tax returns", "#0f6f7a", "Income, deductions and IDs", <I><rect x={6.5} y={4} width={5.5} height={4.5} rx={.6} fill={A} opacity={.85} /><CH x={13.5} y={4.6} w={7} c={A} /><CH x={13.5} y={7.2} w={5} /><g fill="none" stroke={L} strokeWidth={.8}><rect x={6.5} y={12} width={11} height={3.6} rx={.4} /><rect x={6.5} y={17} width={11} height={3.6} rx={.4} /><rect x={6.5} y={22} width={11} height={3.6} rx={.4} /></g><rect x={18.5} y={12} width={5} height={3.6} rx={.4} fill="none" stroke={L} strokeWidth={.8} /><rect x={18.5} y={17} width={5} height={3.6} rx={.4} fill="none" stroke={L} strokeWidth={.8} /><rect x={18.5} y={22} width={5} height={3.6} rx={.4} fill="currentColor" opacity={.14} stroke="currentColor" strokeWidth={.8} /><CH x={6.5} y={29.5} w={9} /><CH x={6.5} y={32} w={6} /></I>], ["Utility bills", "#d9622b", "Account, usage and charges", <I><CH x={6.5} y={5} w={8} c={A} /><CH x={6.5} y={8.5} w={11} /><path d="M6.5 22h17" stroke={L} strokeWidth={.8} /><g fill={L}><rect x={7.5} y={18} width={2} height={4} rx={.4} /><rect x={10.5} y={16} width={2} height={6} rx={.4} /><rect x={13.5} y={17} width={2} height={5} rx={.4} /><rect x={16.5} y={14.5} width={2} height={7.5} rx={.4} /></g><rect x={19.5} y={13} width={2} height={9} rx={.4} fill="currentColor" /><CH x={6.5} y={26.5} w={8} /><CH x={6.5} y={29.5} w={6} /><CH x={17} y={29.5} w={6.5} c="currentColor" /></I>], ["Balance sheets", "#3d8fb0", "Assets, liabilities and equity", <I><CH x={10} y={5} w={10} c={A} /><CH x={6.5} y={10.5} w={6} c={A} /><CH x={15.5} y={10.5} w={6} c={A} /><CH x={6.5} y={14} w={7} /><CH x={15.5} y={14} w={7} /><CH x={6.5} y={17} w={5.5} /><CH x={15.5} y={17} w={6} /><CH x={6.5} y={20} w={6.5} /><CH x={15.5} y={20} w={5} /><path d="M6.5 24h7.5M15.5 24h8" stroke={L} strokeWidth={.8} /><CH x={9} y={26} w={5} c="currentColor" /><CH x={18.5} y={26} w={5} c="currentColor" /><path d="M9 28.6h5M9 29.6h5M18.5 28.6h5M18.5 29.6h5" stroke="currentColor" strokeWidth={.5} /></I>]];
function Ys2() {
  const s = useRef(null),
    t = useReducedMotion(),
    a = useOnScreen(s, {
      threshold: .4
    }),
    [n, i] = useState(1);
  return useEffect(() => {
    if (t || !a) return;
    const r = setInterval(() => i(o => o % 3 + 1), 2600);
    return () => clearInterval(r);
  }, [t, a]), <div className="kca-head"><h2 className={`kca ${t ? "all" : `s${n}`}`} ref={s}><span className="k k1"><em>Know</em> what’s right.</span>{" "}<span className="k k2"><em>Catch</em> what’s wrong.</span>{" "}<span className="k k3"><em>Act</em> before it becomes a problem.</span></h2><p className="kca-sub">AI agents verify documents, detect discrepancies and trigger the right action across your workflows and ERP.</p></div>;
}
function Me({
  className: s,
  artClassName: t,
  icon: a,
  title: n,
  text: i,
  link: r,
  children: o
}) {
  return <article className={`tile ${s}`}><div className="tile-h"><h3 className="agent-h"><span className="agent-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{a}</svg></span>{n}</h3>{i && <p className="tile-p">{i}</p>}{r && (r.href.startsWith("/") ? <Link className="link" to={r.href}>{r.label}<Icon name="arr" /></Link> : <a className="link" href={r.href}>{r.label}<Icon name="arr" /></a>)}</div><div className={`tile-art ${t}`}>{o}</div></article>;
}
function Ce2({
  className: s = "",
  hue: t,
  icon: a,
  title: n,
  text: i,
  stat: r,
  link: o,
  children: c
}) {
  return <article className={`agent ${s}`} style={t}><div className="agent-copy"><h3 className="agent-h"><span className="agent-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{a}</svg></span>{n}</h3><p>{i}</p>{r && <p className="agent-stat">{r}</p>}{o.href.startsWith("/") ? <Link className="link" to={o.href}>{o.label}<Icon name="arr" /></Link> : <a className="link" href={o.href}>{o.label}<Icon name="arr" /></a>}</div><div className="agent-ill">{c}</div></article>;
}
const ws = [{
    top: 30,
    k: "d1",
    amount: "$48,200.00",
    from: "ACH, Halvorsen Marine"
  }, {
    top: 104,
    k: "d2",
    amount: "$12,940.50",
    from: "Check 4471, Ortiz Fabrication"
  }, {
    top: 178,
    k: "d3",
    amount: "$7,615.00",
    from: "Wire, Keel Bay Supply"
  }],
  Ns = [{
    top: 26,
    k: "i1",
    no: "INV-5512",
    amount: "$30,000.00"
  }, {
    top: 82,
    k: "i2",
    no: "INV-5519",
    amount: "$18,200.00"
  }, {
    top: 138,
    k: "i3",
    no: "INV-5530",
    amount: "$12,940.50"
  }, {
    top: 194,
    k: "i4",
    no: "INV-5534",
    amount: "$7,615.00"
  }];
function Bs2() {
  const s = useRef(null),
    t = useRef(null);
  return useFitScale(s, 420, 300), useCycle(t, () => {
    const a = (...n) => i => n.forEach(r => i(r).classList.add("on"));
    return [[300, a("d1")], [700, a("p1", "p2")], [1200, a("i1", "i2")], [1800, a("d2")], [2100, a("p3")], [2500, a("i3")], [3100, a("d3")], [3400, a("p4")], [3800, a("i4")], [4400, a("posted")]];
  }, 8500), <div className="scene-wrap" ref={s}><div className="stage cash-stage" ref={t} role="img" aria-label="Animation: three bank deposits are matched to four open invoices and posted."><span className="col-label" style={{
        left: 0
      }}>Bank deposits</span><span className="col-label" style={{
        left: 250
      }}>Open invoices</span>{ws.map(a => <div key={a.k} className="dep" style={{
        top: a.top
      }} data-k={a.k}><b>{a.amount}</b><span>{a.from}</span></div>)}<svg className="links" viewBox="0 0 420 300" aria-hidden="true"><path pathLength="1" data-k="p1" d="M170 56 C 210 56, 210 46, 250 46" /><path pathLength="1" data-k="p2" d="M170 56 C 210 56, 210 102, 250 102" /><path pathLength="1" data-k="p3" d="M170 130 C 210 130, 210 158, 250 158" /><path pathLength="1" data-k="p4" d="M170 204 C 210 204, 210 214, 250 214" /></svg>{Ns.map(a => <div key={a.k} className="inv-row" style={{
        top: a.top
      }} data-k={a.k}><b>{a.no}</b><span>{a.amount}</span><em>Applied</em></div>)}<div className="posted" data-k="posted"><Icon name="check" />$68,755.50 posted to 4 invoices</div></div></div>;
}
const Se = [{
  doc: "W-9 tax form",
  note: "Tax ID matches the supplier record",
  pill: ["pass", "check", "Verified"]
}, {
  doc: "Bank letter",
  note: "Account holder matches legal name",
  pill: ["pass", "check", "Verified"]
}, {
  doc: "Insurance certificate",
  note: "Valid until 04 Feb 2027",
  pill: ["pass", "check", "Verified"]
}, {
  doc: "ISO 9001 certificate",
  note: "Expired 12 Aug 2026",
  pill: ["review", "mail", "Renewal requested"]
}];
function Ks2() {
  const s = useRef(null);
  return useCycle(s, t => {
    const a = t.querySelector("[data-count]"),
      n = [[0, () => {
        a.textContent = "0 of 4 checked";
      }]];
    return Se.forEach((i, r) => n.push([500 + r * 750, o => {
      o(`o${r + 1}`).classList.add("on"), a.textContent = `${r + 1} of 4 checked`;
    }])), n;
  }, 8e3), <div className="onb-card" ref={s} role="img" aria-label="Animation: a new supplier's tax form, bank letter and insurance certificate are verified, and a renewal is requested for an expired quality certificate."><div className="onb-head"><span className="onb-av">RS</span><div><b>Ridgeline Steel</b><span>New supplier</span></div><span className="onb-count" data-count={true}>0 of 4 checked</span></div>{Se.map((t, a) => <div key={t.doc} className="onb-row" data-k={`o${a + 1}`}><Icon name="doc" className="dico" /><div><b>{t.doc}</b><span>{t.note}</span></div><span className={`pill ${t.pill[0]}`}><Icon name={t.pill[1]} />{t.pill[2]}</span></div>)}</div>;
}
function Ms() {
  const s = useReducedMotion();
  return <section className="sec sec-soft" id="solutions"><div className="wrap"><Ys2 /><div className="bento"><Me className="t-wide hue-tile hue-mtr" artClassName="art-mc" icon={<><path d="M5 3.5h9l4.5 4.5v12.5H5z" fill="currentColor" fillOpacity={.16} /><path d="M5 3.5h9l4.5 4.5v12.5H5z M14 3.5V8h4.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M8 9h3.5M8 12h6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="14.5" cy="16.2" r="2.4" fill="#fff" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M13.3 18.3l-.7 2.7 1.9-.9 1.9.9-.7-2.7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>} title="Mill test reports (MTR)" text="Chemistry, mechanical properties, heat numbers and grades verified against ASTM, ASME, API and EN, plus the requirements on your customer's PO." link={{
          href: "/mtr-automation-material-test-certificate-automation",
          label: "Explore MTR verification"
        }}><MtrCard /></Me><Me className="t-narrow hue-tile hue-coa" artClassName="art-mc" icon={<><path d="M7.2 14.5h9.6l1.9 3.3a1.6 1.6 0 0 1-1.4 2.4H6.7a1.6 1.6 0 0 1-1.4-2.4z" fill="currentColor" fillOpacity={.16} /><path d="M9.5 3.5h5M10.5 3.5v5.3l-5.2 9a1.6 1.6 0 0 0 1.4 2.4h10.6a1.6 1.6 0 0 0 1.4-2.4l-5.2-9V3.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M7.4 14.5h9.2" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="11" cy="17.3" r=".6" fill="currentColor" /><circle cx="13.6" cy="16.6" r=".45" fill="currentColor" /></>} title="Certificates of analysis (COA)" text="A COA can say pass and still fail your requirements. Star checks every result against your specification, not just the supplier's." link={{
          href: "/coa-automation",
          label: "Explore COA verification"
        }}><CoaCard /></Me><Ce2 className="agent-ap" icon={<><path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4z" fill="currentColor" fillOpacity={.16} /><path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4z" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M8.5 8h4M8.5 11h7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M9.2 14.6l1.6 1.6 3.4-3.6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>} title="Accounts payable" text="Invoices matched, coded and checked before anyone on your team opens them." link={{
          href: "/ap-automation",
          label: "Explore AP automation"
        }}><Gs2 /></Ce2><Ce2 className="agent-cash" icon={<><rect x="2.5" y="5" width="11" height="7.5" rx="1.8" fill="currentColor" fillOpacity={.16} /><rect x="2.5" y="5" width="11" height="7.5" rx="1.8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="8" cy="8.75" r="1.7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M7.5 13.8v2.7a2.5 2.5 0 0 0 2.5 2.5h1.8M10.6 17.3l1.7 1.7-1.7 1.7" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M14 11.5h6.5v9H14z" fill="currentColor" fillOpacity={.16} /><path d="M14 11.5h6.5v9H14z M16 14.5h2.5M16 17.5h2.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>} title="Cash application" text="Deposits and remittances matched to open invoices, so cash posts the day it lands." stat={<><b>Almost 90%</b> of receivables work automated</>} link={{
          href: "/cash-application",
          label: "Explore cash application"
        }}><Bs2 /></Ce2><Ce2 className="agent-onb" icon={<><path d="M4 20.5V7.5l6-3v16" fill="currentColor" fillOpacity={.16} /><path d="M4 20.5V7.5l6-3v16M10 10.5h5.5v4M2.5 20.5H12M6.5 10h1M6.5 13h1M6.5 16h1" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="17" cy="17.5" r="4" fill="currentColor" fillOpacity={.16} /><circle cx="17" cy="17.5" r="4" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M15.3 17.6l1.2 1.2 2.3-2.5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /></>} title="Supplier onboarding" text="Supplier documents collected, checked and filed, without the chase emails." stat={<><b>Over 50%</b> less time spent on manual review</>} link={{
          href: "/supplier-onboarding-automation",
          label: "Explore supplier onboarding"
        }}><Ks2 /></Ce2><Ce2 className="agent-rfq agent-full" icon={<><path d="M3.5 4.5h12v15h-12z" fill="currentColor" fillOpacity={.16} /><path d="M3.5 4.5h12v15h-12z M6.5 8.5h6v5h-6z M6.5 16.5h6M6 16v1M13 16v1" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><path d="M15.2 12.4l3.6-3.6 2.7 2.7-6.6 6.6h-2.7v-2.7z" fill="#fff" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" /><circle cx="18.6" cy="11.1" r=".6" fill="currentColor" /></>} title="RFQ to quote" text="Every drawing and datasheet in the RFQ read, the bill of materials built and priced with your rules, while competitors are still re-keying." stat={<><b>42 minutes</b> to quote, down from 3 days</>} link={{
          href: "/rfq-to-quote",
          label: "Explore RFQ to quote"
        }}><RfqWin /></Ce2></div><div className={`doc-types${s ? " is-still" : ""}`}><div className="dt-copy"><p className="dt-k">Star also reads</p><p className="dt-h">Every other document your teams handle.</p></div><div className="dt-rows">{[ke.slice(0, 5), ke.slice(5)].map((t, a) => <div key={a} className={`dt-row${a ? " rev" : ""}`}><ul>{(s ? [t] : [t, t, t, t]).map((n, i) => n.map(([r, o, c, d]) => <li key={`${i}-${r}`} style={{
                "--c": o
              }} aria-hidden={i > 0 || void 0}><span className="dt-thumb">{d}</span><span className="dt-txt"><b>{r}</b><small>{c}</small></span></li>))}</ul></div>)}</div></div></div></section>;
}
const Ss = {
  sparkle: "M10 2.5l1.6 4.6 4.6 1.6-4.6 1.6L10 15l-1.6-4.7L3.8 8.7l4.6-1.6z",
  mail: "M3 5h14v10.5H3z M3 5.5l7 5.5 7-5.5",
  tag: "M3 3.5h6.5l7.5 7.5-6 6-7.5-7.5z M6.6 6.6h.1",
  history: "M3.5 10a6.5 6.5 0 1 0 2-4.7 M3.5 3.5v3h3 M10 6.5v3.8l2.6 1.6",
  box: "M10 2.8l6.5 3.4v7.6L10 17.2l-6.5-3.4V6.2z M3.5 6.2L10 9.6l6.5-3.4 M10 9.6v7.6",
  card: "M2.8 5h14.4v10H2.8z M2.8 8.3h14.4 M5.5 12.3h3",
  scale: "M10 3v14 M6 17h8 M4 6.5h12 M4 6.5L2 11h4z M16 6.5L14 11h4z M10 3.5h.1",
  userCheck: "M8 9.2a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2.8 16.5c.6-3 2.7-4.6 5.2-4.6 1.2 0 2.3.3 3.2 1 M12.5 14.5l1.6 1.6 3.2-3.4",
  percent: "M15 5L5 15 M6 7.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z M14 15.2a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z",
  doc: "M5 2.5h7l3.5 3.5v11.5H5z M12 2.5V6h3.5 M7.5 10h5 M7.5 13h5",
  swap: "M4 7h12l-3-3 M16 13H4l3 3",
  flame: "M10 17.2c3 0 5-2 5-4.8 0-3.3-2.6-5-3.5-8.4-1.9 1.3-2.4 3.4-2.2 5-1-.6-1.7-1.6-1.9-2.6C6 7.8 5 9.7 5 12.4c0 2.8 2 4.8 5 4.8z",
  layers: "M10 3l7 3.6-7 3.6-7-3.6z M3 10.2l7 3.6 7-3.6 M3 13.6l7 3.6 7-3.6",
  copy: "M7 7h10v10H7z M4 13V3.5h9.5",
  cycle: "M16 10a6 6 0 1 1-1.8-4.3 M16 3.5v3.3h-3.3 M7.8 10.2l1.6 1.6 3-3.2",
  shield: "M10 2.5l6 2.5v4.5c0 3.8-2.5 6.7-6 8-3.5-1.3-6-4.2-6-8V5z M7.4 10l1.8 1.8 3.4-3.6",
  truck: "M2.5 5.5h9.5v8H2.5z M12 8.5h3l2.5 3v2H12 M5.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z M14.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  check: "M4.5 10.4l3.6 3.6 7.4-8",
  x: "M5.5 5.5l9 9m0-9l-9 9",
  alert: "M10 5v6 M10 14.4v.2",
  info: "M10 9v5.5 M10 5.8v.2",
  arrow: "M4 10h12 M11.5 5.5L16 10l-4.5 4.5",
  back: "M16 10H4 M8.5 5.5L4 10l4.5 4.5",
  search: "M8.8 15a6.2 6.2 0 1 0 0-12.4 6.2 6.2 0 0 0 0 12.4z M13.3 13.3l4 4",
  save: "M4 3.5h9.5l2.5 2.5v10.5H4z M7 3.5v4h6v-4 M7 16.5v-5h6v5",
  home: "M3.5 9.2L10 3.5l6.5 5.7 M5.5 7.6v8.9h9V7.6",
  flow: "M10 3v4 M10 7l-5 4.5 M10 7l5 4.5 M3.5 11.5h3v4h-3z M13.5 11.5h3v4h-3z",
  bot: "M5 7.5h10v8H5z M10 4v3.5 M8 11h.1 M12 11h.1 M2.8 10.5v2 M17.2 10.5v2",
  users: "M7.5 9a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6z M2.5 16.5c.5-2.8 2.5-4.4 5-4.4s4.5 1.6 5 4.4 M13 4a2.6 2.6 0 0 1 0 5 M15 12.3c1.3.6 2.2 2 2.5 4.2",
  pulse: "M2 10.5h3.5l2-5 3.5 9 2-4.5H18",
  cart: "M2.5 3.5h2.2l1.8 9h9l1.8-6.5H5.5 M8 16.5h.1 M14.5 16.5h.1",
  star: "M10 2.8l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.1l5-.7z",
  grid: "M3.5 3.5h5.5v5.5H3.5z M11 3.5h5.5v5.5H11z M3.5 11h5.5v5.5H3.5z M11 11h5.5v5.5H11z",
  chat: "M3.5 4h13v9h-7l-4 3.5V13h-2z",
  play: "M6.5 4.5v11l9-5.5z",
  pause: "M7 4.5v11 M13 4.5v11"
};
function M({
  name: s,
  className: t
}) {
  return <svg className={t} viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d={Ss[s]} fill={s === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Ie(s, {
  wide: t,
  narrow: a,
  breakpoint: n
}) {
  const [i, r] = useState("wide");
  return useLayoutEffect(() => {
    const o = s.current;
    if (!o) return;
    const c = () => {
      const p = o.clientWidth;
      if (!p) return;
      const f = p >= n ? "wide" : "narrow",
        m = f === "wide" ? t : a,
        x = Math.min(m.max ?? 1, p / m.w),
        j = Math.max(0, (p - m.w * x) / 2);
      o.style.height = `${m.h * x}px`;
      const u = o.firstElementChild;
      u.style.width = `${m.w}px`, u.style.height = `${m.h}px`, u.style.transform = `translateX(${j}px) scale(${x})`, r(f);
    };
    c();
    const d = "ResizeObserver" in window ? new ResizeObserver(c) : null;
    return d == null || d.observe(o), window.addEventListener("resize", c), () => {
      d == null || d.disconnect(), window.removeEventListener("resize", c);
    };
  }, [s, t, a, n]), i;
}
function De(s, {
  total: t,
  restAt: a,
  derive: n,
  onFrame: i
}) {
  const r = useReducedMotion(),
    o = useOnScreen(s, {
      threshold: .2
    }),
    [c, d] = useState(false),
    p = useRef(r ? a : 0),
    f = useRef(n),
    m = useRef(i);
  f.current = n, m.current = i;
  const [x, j] = useState(() => n(p.current)),
    u = useCallback(b => {
      var v;
      p.current = b, (v = m.current) == null || v.call(m, b), j(f.current(b));
    }, []);
  useEffect(() => {
    r && u(a);
  }, [r, a, u]), useEffect(() => {
    var b;
    (b = m.current) == null || b.call(m, p.current);
  }, []);
  const N = o && !r && !c;
  return useEffect(() => {
    if (!N) return;
    let b = performance.now(),
      v = requestAnimationFrame(function w(k) {
        let E = p.current + Math.min(k - b, 100);
        b = k, E >= t && (E = 0), u(E), v = requestAnimationFrame(w);
      });
    return () => cancelAnimationFrame(v);
  }, [N, t, u]), {
    view: x,
    seek: u,
    paused: c || r,
    setPaused: d,
    reduce: r
  };
}
const H = [{
    id: "intro",
    ms: 3800
  }, {
    id: "intake",
    tab: "PO intake",
    ms: 9500
  }, {
    id: "context",
    tab: "Gather context",
    ms: 9e3
  }, {
    id: "docs",
    tab: "Read documents",
    ms: 9500
  }, {
    id: "price",
    tab: "Price & discounts",
    ms: 8500
  }, {
    id: "decide",
    tab: "Decide",
    ms: 10500
  }, {
    id: "scenarios",
    tab: "Scenarios",
    ms: 9e3
  }, {
    id: "outro",
    ms: 4200
  }],
  se = H.reduce((s, t, a) => [...s, a ? s[a - 1] + H[a - 1].ms : 0], []),
  Cs = se[se.length - 1] + H[H.length - 1].ms,
  Rs = H.findIndex(s => s.id === "decide"),
  As = s => {
    let t = 0;
    for (; t < H.length - 1 && s >= se[t + 1];) t += 1;
    return t;
  },
  $s = {
    w: 1280,
    h: 720,
    max: 1
  },
  Es = {
    w: 360,
    h: 870,
    max: 1.5
  },
  y = s => ({
    "--d": `${s}ms`
  });
function Oe2({
  tone: s
}) {
  const t = {
    ok: "check",
    warn: "alert",
    bad: "x",
    info: "info"
  }[s];
  return <span className={`oad-st ${s}`}><M name={t} /></span>;
}
function Ps({
  tone: s,
  children: t
}) {
  return <span className={`oad-pill ${s}`}><Oe2 tone={s} />{t}</span>;
}
const Ls = [["Customer", <>Apex Fabrication Inc. → <b>CUST-1042</b></>, "Email domain", "99%"], ["PO number", "45821", "PDF header", "99%"], ["Customer part", "SS-4418", "PDF line 1", "98%"], ["Description", "316L seamless tube, 2″ × 0.065″", "PDF line 1", "97%"], ["Quantity", <>251 pcs × 20 ft = <b>5,020 ft</b></>, "PDF line 1", "98%"], ["Requested price", <b>$14.82 / ft</b>, "PDF line 1", "99%"], ["Need-by date", <b>Nov 15, 2026</b>, "Email", "99%"], ["Freight terms", "“Same as last project” → look up", "Email", "lookup"], ["Documents", "MTRs required with shipment", "Email", "96%"]],
  Ce = [["tag", "Product Mapping", <>SS-4418 → <b>T316L-200-065</b></>, "316L seamless, 2″ × 0.065″", "ok", "Mapped"], ["history", "Contract History", <>Contract $14.82/ft <b>expired Sep 30</b></>, "Current list price $16.40/ft", "warn", "Expired"], ["box", "Inventory & Supply", <><b>51 pcs</b> on hand</>, <><b>200 pcs</b> inbound Oct 28</>, "warn", "Split ship"], ["card", "Credit & Customer Master", "Limit $250,000", <>Exposure after order <b>$287,000</b></>, "bad", "Over limit"], ["mail", "Sales / Email Context", <>Rep agreed to <b>project pricing</b></>, "in email thread, Oct 14", "info", "Promise"], ["scale", "Order Policy Terms", "Order Policy v4.2 · 14 rules", "credit, freight, approvals", "warn", "4 rules apply", true], ["userCheck", "Customer Onboarding Docs", "Agreement, tax-exempt cert,", "quality & MTR reqs", "warn", "Cert expiring", true], ["percent", "Discounts & Price Rules", "Volume 2% ≥ 5,000 ft/order", "Early pay 1% 10, Net 30", "info", "2 eligible", true]],
  Os = [0, 1, 2, 3].flatMap(s => {
    const t = 154 + s * 130;
    return [`M432 ${t} C 520 ${t}, 500 ${t < 347 ? 331 : 363}, 572 347`, `M848 ${t} C 760 ${t}, 780 ${t < 347 ? 331 : 363}, 708 347`];
  }),
  Fs = [0, 2, 4, 6, 1, 3, 5, 7],
  Ts = [["3. Pricing", "§3.1", "Project pricing not combinable with other discounts"], ["5. Credit", "§5.2", "Orders over credit limit need Finance approval"], ["6. Freight", "§6.4", "Free freight, prepaid, on orders > $50,000"], ["7. Approvals", "§7.1", "Price >5% below list needs Sales Mgr approval"]],
  Is = [["Customer Agreement", [["§4", "2% volume discount on orders ≥ 5,000 ft", 4], ["§5", "Payment terms 1% 10, Net 30", 5]]], ["Tax Exemption Certificate", [["Exp.", "Valid through Oct 31, 2026", 6]]], ["Quality Requirements", [["QR-2", "EN 10204 3.1 MTR per heat, DFARS compliant", 7]]]],
  Ds = [["Policy §3.1", "Project pricing can’t stack with other discounts", "info", "Pick the single best price"], ["Policy §5.2", "Over-limit orders need Finance approval", "bad", "Route credit exception"], ["Policy §6.4", "Free freight on orders > $50,000", "ok", "Freight = $0 (order $74.4K)"], ["Policy §7.1", ">5% below list needs Sales Mgr approval", "warn", "$14.82 is 9.6% below list"], ["Agreement §4", "2% volume discount, ≥ 5,000 ft per order", "info", "Eligible: 5,020 ft"], ["Agreement §5", "Payment terms 1% 10, Net 30", "ok", "Offer early-pay discount"], ["Tax cert", "Exemption expires Oct 31, 2026", "warn", "Renew before 2nd invoice"], ["Quality QR-2", "EN 10204 3.1 MTR per heat, DFARS", "ok", "Attach certs at shipment"]],
  me = 700,
  Ws = [["Current list price", "Price book, Oct 2026", "$16.40", "$82,328.00", 1, ""], ["List – 2% volume discount", "Agreement §4 · 5,020 ft ≥ 5,000", "$16.07", "$80,681.44", .98, ""], ["Project pricing", "Expired contract + rep’s email promise", "$14.82", "$74,396.40", .9, "sel"], ["Project price + 2% stacked", "Would be $14.52/ft", "$14.52", "$72,908.48", .88, "blocked"]],
  zs = [["Order value", "$74,396.40", "5,020 ft × $14.82", ""], ["Freight", "$0", "Over $50K threshold (§6.4) · covers both split shipments", "ok"], ["Early-pay offer", "−$743.96", "1% if paid within 10 days (Agreement §5)", "ok"], ["Margin check", "17.9%", "Above 15% policy floor at $14.82/ft", "ok"]],
  Hs = [["ok", "Item mapped & valid", "SS-4418 → T316L-200-065"], ["warn", "Requested price is from an expired contract", "Contract ended Sep 30"], ["ok", "Full quantity feasible by Nov 15", "51 pcs now + 200 pcs after Oct 28"], ["bad", "Order exceeds credit limit", "$287K exposure vs $250K limit"], ["info", "Sales rep promised project pricing", "Email thread, Oct 14"], ["info", "2% volume discount not applied", "Can’t stack with project price (§3.1)"], ["ok", "Free freight qualifies", "Order > $50K (§6.4)"], ["warn", "Tax-exempt certificate expires Oct 31", "Onboarding packet"]],
  Bs = [<>Create sales order draft: 251 pcs × 20 ft at $14.82/ft = <b>$74,396.40</b></>, <>Split shipment: <b>51 pcs ship now</b>, 200 pcs after Oct 28 receipt — both before Nov 15</>, <>Request <b>Sales Manager</b> approval for project pricing (9.6% below list)</>, <>Route <b>$37K credit exception</b> to Finance; offer 1% 10 early-pay to reduce exposure</>, <>Ask buyer for a <b>renewed tax-exempt certificate</b> before the 2nd invoice</>, <>Attach <b>EN 10204 3.1 MTRs</b> per heat to each shipment</>, <><b>Hold release</b> until approvals complete; draft confirmation email for the rep</>],
  qs = [["Sales Manager", "price approval"], ["Finance", "credit exception"], ["Customer", "tax certificate"]],
  Vs = [["swap", "blue", "Conflicting prices", "PO says $14.20, the quote says $14.82, and email promises “last project pricing”.", "Ranks sources by authority, shows the gap in $ and drafts a clarification to the buyer.", "PO · quote · email · contract"], ["flame", "red", "Alloy & nickel surcharge", "The monthly mill surcharge moved since the quote was issued.", "Recalculates from the surcharge table and checks if the contract caps or fixes it.", "Surcharge table · contract · quote"], ["layers", "violet", "Material substitution", "316L is short; dual-certified 316/316L is in stock.", "Checks the customer spec and onboarding quality terms, then requests written approval.", "Inventory · customer spec · QR docs"], ["copy", "slate", "Revised or duplicate PO", "PO 45821 Rev 2 arrives with a new quantity and date.", "Diffs it against the open order, updates lines and flags qty already shipped.", "Open orders · PO revisions · shipments"], ["cycle", "green", "Blanket PO releases", "Release #7 against an annual agreement.", "Tracks consumed vs committed qty and applies tier pricing as thresholds are hit.", "Blanket agreement · release history"], ["shield", "teal", "Compliance & certifications", "DFARS, country of origin, EN 10204 3.1, PMI testing.", "Matches heat numbers on MTRs to the PO and onboarding requirements before shipping.", "MTRs · PO notes · onboarding QR"], ["card", "crimson", "Credit hold alternatives", "Order would push the account over its limit.", "Proposes a partial release within limit, prepayment or early-pay terms, and routes to Finance.", "AR aging · credit policy · terms"], ["truck", "orange", "Multi-site sourcing & freight", "Stock is split between Houston and Chicago.", "Compares transfer vs direct ship, Incoterms and lead times; consolidates to hit free freight.", "Stock by site · freight rates · §6.4"]];
function Ae2({
  n: s,
  title: t,
  sub: a
}) {
  return <div className="oad-head rv"><h3><span className="oad-n">{s}</span>{t}</h3><p>{a}</p></div>;
}
function _s() {
  return <div className="oad-hero"><img className="oad-logo rv" src="/home/img/favicon-star.png" alt="" width="96" height="96" loading="lazy" style={y(100)} /><span className="oad-badge rv" style={y(350)}><M name="sparkle" />Agentic order automation</span><p className="oad-big rv" style={y(550)}>From PO email to <span>an approved sales order</span></p><p className="oad-lead rv" style={y(800)}>How the AI agent reads the PO, your order policies, customer onboarding documents and pricing rules — then recommends the best action, with every source cited.</p><ul className="oad-chips">{[["mail", "PO email"], ["history", "Contracts"], ["box", "Inventory"], ["card", "Credit"], ["scale", "Order policy"], ["userCheck", "Onboarding docs"], ["percent", "Discounts"]].map(([s, t], a) => <li key={t} className="rv" style={y(1200 + a * 120)}><M name={s} />{t}</li>)}</ul></div>;
}
function Us() {
  return <><Ae2 n={1} title="Customer PO arrives by email" sub="The agent reads the email body and the attached PDF, then extracts a structured order." /><div className="oad-mail rv" style={y(200)}><div className="oad-from"><span className="oad-av">MR</span><div><b>Mike Ross</b>{" <purchasing@apexfab.com>"}<span>to sales@yourco.com · Oct 15, 9:12 AM</span></div></div><p className="oad-subj">PO 45821 – 316L tube, need by Nov 15</p><p>Hi Sarah,</p><p>Please find attached PO 45821 for the 316L tube. Please use the{" "}<mark style={y(1300)}>same pricing and freight agreement as our last project</mark>. We need delivery{" "}<mark style={y(1700)}>before Nov 15</mark>. <mark style={y(2100)}>MTRs required with shipment.</mark></p><p>Thanks,<br />Mike – Apex Fabrication</p><div className="oad-att"><span className="oad-pdf">PDF</span><div><b>PO_45821.pdf</b><span>1 page · 84 KB</span></div><i aria-hidden="true" /></div></div><span className="oad-ai rv" style={y(2500)}><M name="sparkle" />AI extracts</span><table className="oad-table"><thead className="rv" style={y(2700)}><tr><th>Field</th><th>Extracted value</th><th>Source</th><th>Conf.</th></tr></thead><tbody>{Ls.map(([s, t, a, n], i) => <tr key={s} className="rv" style={y(2900 + i * 380)}><td>{s}</td><td>{t}</td><td>{a}</td><td><span className={`oad-conf${n === "lookup" ? " warn" : ""}`}>{n}</span></td></tr>)}</tbody></table></>;
}
function Ks() {
  return <><Ae2 n={2} title="The agent gathers context from 8 sources" sub="Systems of record, documents and conversations — checked in parallel, not just the ERP." /><svg className="oad-links" viewBox="0 0 1280 660" aria-hidden="true">{Os.map((s, t) => {
        const a = Fs.indexOf(t);
        return <path key={s} d={s} className="rv" style={y(900 + a * 750)} />;
      })}</svg><div className="oad-hub rv" style={y(300)}><span className="oad-orb"><M name="sparkle" /><b>AI Agent</b></span><small>Sources read</small><span className="oad-dots">{Ce.map((s, t) => <i key={s[1]} style={y(1400 + t * 750)} />)}</span></div><ul className="oad-sources">{Ce.map(([s, t, a, n, i, r, o], c) => <li key={t} className={`oad-src rv s${c + 1}`} style={y(900 + c * 750)}><span className="oad-ico"><M name={s} /></span><b><small>0{c + 1}</small>{" "}{t}{o && <em>New</em>}</b><span>{a}</span><span>{n}</span><Ps tone={i}>{r}</Ps></li>)}</ul></>;
}
function Gs() {
  return <><Ae2 n={3} title={"Reading policy terms & customer onboarding documents"} sub="Every clause the agent relies on is extracted, cited and applied to this specific order." /><div className="oad-doc rv" style={y(200)}><div className="oad-doc-h"><M name="doc" /><b>Order_Policy_v4.2.pdf</b><span>Company policy · 12 pages</span></div><div className="oad-doc-b"><i className="oad-ln" /><i className="oad-ln short" />{Ts.map(([s, t, a], n) => <React.Fragment key={t}><b className="oad-sec">{s}</b><p className="oad-clause rv" style={y(600 + n * me)}><span>{t}</span>{a}</p><i className="oad-ln" /></React.Fragment>)}<i className="oad-scan" aria-hidden="true" /></div></div><div className="oad-doc two rv" style={y(350)}><div className="oad-doc-h"><M name="doc" /><b>Apex_Onboarding_Packet.pdf</b><span>Signed Mar 2025 · 4 documents</span></div><div className="oad-doc-b">{Is.flatMap(([s, t]) => [<b key={s} className="oad-sec">{s}</b>, <i key={`${s}-ln`} className="oad-ln" />, ...t.map(([a, n, i]) => <p key={a} className="oad-clause green rv" style={y(600 + i * me)}><span>{a}</span>{n}</p>)])}<i className="oad-scan late" aria-hidden="true" /></div></div><table className="oad-table oad-clauses"><thead className="rv" style={y(400)}><tr><th>Extracted clause</th><th>How it applies to PO 45821</th></tr></thead><tbody>{Ds.map(([s, t, a, n], i) => <tr key={s} className="rv" style={y(800 + i * me)}><td><span className={`oad-ref${s.startsWith("Policy") ? "" : " green"}`}>{s}</span><b>{t}</b></td><td><Oe2 tone={a} />{n}</td></tr>)}</tbody></table></>;
}
function Ys() {
  return <><Ae2 n={4} title={"Discount & price reasoning"} sub="The agent compares every price the customer could be entitled to — and which ones policy allows." /><ul className="oad-prices">{Ws.map(([s, t, a, n, i, r], o) => <li key={s} className={`oad-price rv ${r}`} style={y(500 + o * 900)}><div><b>{s}</b><span>{t}</span></div><span className="oad-bar"><i style={{
            "--w": i,
            ...y(800 + o * 900)
          }} />{r === "sel" && <em className="rv" style={y(1300 + o * 900)}><M name="check" />Selected</em>}{r === "blocked" && <em className="rv" style={y(1300 + o * 900)}><M name="x" />Blocked · Policy §3.1</em>}</span><div className="oad-amt"><b>{a}</b><span>/ft · {n}</span></div></li>)}</ul><p className="oad-why rv" style={y(4400)}><M name="sparkle" /><span><b>Why $14.82/ft:</b> it is the lowest price policy allows and honors the sales rep’s written promise. The 2% volume discount can’t be stacked (§3.1). Because it is 9.6% below list, Sales Manager approval is required (§7.1).</span></p><ul className="oad-totals">{zs.map(([s, t, a, n], i) => <li key={s} className={`rv ${n}`} style={y(1500 + i * 800)}><span>{s}</span><b>{t}</b><small>{a}</small></li>)}</ul></>;
}
function Qs() {
  return <><div className="oad-rec rv" style={y(200)}><Oe2 tone="ok" /><div><small>AI recommendation · PO 45821 · Apex Fabrication</small><h3>Create order <span>(with conditions)</span></h3></div><span className="oad-confid">Confidence 94% · 11 sources cited</span></div><div className="oad-found"><p className="oad-label rv" style={y(500)}>What the agent found</p><ul>{Hs.map(([s, t, a], n) => <li key={t} className="rv" style={y(700 + n * 330)}><Oe2 tone={s} /><div><b>{t}</b><span>{a}</span></div></li>)}</ul></div><div className="oad-acts"><p className="oad-label rv" style={y(3500)}>Recommended actions</p><ol>{Bs.map((s, t) => <li key={t} className="rv" style={y(3700 + t * 520)}><span>{t + 1}</span><p>{s}</p></li>)}</ol><div className="oad-path rv" style={y(7600)}><small>Approval path</small>{qs.map(([s, t]) => <React.Fragment key={s}><span><b>{s}</b>{t}</span><M name="arrow" /></React.Fragment>)}<span className="oad-release"><b>Release order</b>to warehouse</span></div></div></>;
}
function Xs() {
  return <><Ae2 n={6} title="More complex scenarios the agent can analyse" sub="Same pattern every time: read every source, apply policy, explain the decision, route exceptions to people." /><ul className="oad-cases">{Vs.map(([s, t, a, n, i, r], o) => <li key={a} className={`oad-case rv ${t}`} style={y(300 + o * 420)}><b><span className="oad-ico"><M name={s} /></span>{a}</b><small>Situation</small><p>{n}</p><small className="does">Agent does</small><p className="does">{i}</p><span className="oad-reads"><small>Reads</small>{r}</span></li>)}</ul></>;
}
function Js() {
  return <div className="oad-hero"><img className="oad-logo rv" src="/home/img/favicon-star.png" alt="" width="96" height="96" loading="lazy" style={y(100)} /><p className="oad-big rv" style={y(300)}>Every decision explained. <span>Every source cited.</span></p><p className="oad-lead rv" style={y(700)}>The agent does the reading and reconciling. Your team approves the exceptions.</p><ul className="oad-chips">{["PO intake", "8 data sources", "Policy & onboarding docs", "Discount logic", "Approval routing"].map((s, t) => <li key={s} className="rv" style={y(1100 + t * 120)}>{s}</li>)}</ul></div>;
}
const Zs = {
  intro: _s,
  intake: Us,
  context: Ks,
  docs: Gs,
  price: Ys,
  decide: Qs,
  scenarios: Xs,
  outro: Js
};
function Et2() {
  const s = useRef(null),
    t = Ie(s, {
      wide: $s,
      narrow: Es,
      breakpoint: 760
    }),
    a = De(s, {
      total: Cs,
      restAt: se[Rs] + 200,
      derive: As
    }),
    n = a.view,
    {
      seek: i,
      setPaused: r
    } = a,
    o = useCallback(c => {
      r(true), i(se[c] + 1);
    }, [i, r]);
  return <div className="sc-frame oad-frame"><div className="sc-bar"><i /><i /><i /><span>Order Automation – How the AI decides</span>{!a.reduce && <button className="sc-ctl" type="button" onClick={() => r(!a.paused)} aria-label={a.paused ? "Play the walkthrough" : "Pause the walkthrough"}><M name={a.paused ? "play" : "pause"} /></button>}</div><div className="scene-wrap oad-wrap" ref={s}><div className={`oad ${t}${a.reduce ? " reduce" : ""}`}><div className="oad-top"><img src="/home/img/favicon-star.png" alt="" width="34" height="34" loading="lazy" /><b>Order Automation – How the AI decides</b><div className="oad-tabs" role="group" aria-label="Walkthrough steps">{H.map((c, d) => c.tab && <button key={c.id} type="button" className={n === d ? "on" : ""} aria-pressed={n === d} aria-label={`${d} ${c.tab}`} onClick={() => o(d)}>{d}<span>{" "}{c.tab}</span></button>)}</div></div>{H.map((c, d) => {
          const CP = Zs[c.id];
          return <div key={c.id} className={`oad-sc oad-sc-${c.id}${n === d ? " on" : ""}`}><CP /></div>;
        })}</div></div></div>;
}
function St2() {
  const s = useRef(null),
    t = useReducedMotion(),
    a = useOnScreen(s, {
      threshold: .5,
      once: true
    }),
    [n, i] = useState(false);
  return <section className="sec" id="order-automation"><div className="wrap"><h2 className={`oa-h${a || t ? " in" : ""}`} ref={s}><span className="oa-k"><i aria-hidden="true" />AI Order Automation:</span>From{" "}<span className="oa-po"><Icon name="mail" />Customer PO</span><span className="oa-flow" aria-hidden="true"><i /></span><span className="oa-dest"><span className="oa-to">to</span>{" "}<span className="oa-so">Approved <span className="oa-nw">Sales Order<Icon name="check" className="oa-ok" /></span></span></span></h2><div className={`oa-body${n ? " is-open" : ""}`}><p className="oa-p" id="oa-copy"><span className="oa-lead">When a customer's purchase order arrives by email, the AI agent reads both the email and the attached PO and pulls out the customer, part numbers, quantities, requested price, delivery date and any special instructions.</span>{" "}<span className="oa-more">It maps the customer's part numbers to your items, then checks the order against every source that matters: contract history, inventory and incoming supply, credit limits, sales rep emails, your order policy, the customer's onboarding documents and your discount rules. It reads the actual clauses in those documents, such as volume discounts, payment terms, free-freight thresholds, approval limits, tax-exemption expiry dates and certification requirements.</span>{" "}<span className="oa-more">It then works out the best price that policy allows, without stacking discounts that can't be combined. Finally, it recommends a clear action, such as “create the order with conditions,” and lists the findings, cites the source for each decision and sends exceptions like pricing or credit approvals to the right person. Your team only steps in where judgment is needed, and every decision is explained.</span></p><button type="button" className="oa-toggle" aria-expanded={n} aria-controls="oa-copy" onClick={() => i(r => !r)}>{n ? "Show less" : "Read more"}<Icon name="arr" /></button></div><div className="showcase"><Et2 /></div><div className="feats"><div className="feat"><span className="ico"><Icon name="mail" /></span><p><b>Reads every PO.</b> Email body and attached PDF, with each field traced to where it came from.</p></div><div className="feat"><span className="ico"><Icon name="layers" /></span><p><b>Applies your policy.</b> Contract pricing, volume discounts, freight rules and approval limits, with no stacked discounts.</p></div><div className="feat"><span className="ico"><Icon name="route" /></span><p><b>Explains every decision.</b> Findings with cited sources, and exceptions routed to the right person.</p></div></div></div></section>;
}
const J = "When a material test report is uploaded, classify the document, then extract heat number, mill name, chemical results and mechanical results. Check that chemical validation equals passed and mechanical validation equals passed. If it passes, send it to Ravikesh for approval. On approve, export to JSON and change document Status to Processed. If it does not pass, change document status to Hold. Then send an email to Ravikesh.",
  We = 700,
  ze = 24,
  tt = We + J.length * ze,
  He = tt + 700,
  Be = He + 1700,
  qe = Be + 600,
  Ve = 560,
  te = [["trigger", "Step", "MTR Upload Trigger", ["Upload document into the workflow."]], ["classify", "Classifier", "Classify Document", ["Classify incoming documents and route by result."]], ["extract", "Extract", ["Heat Number", "Mill Name", "Chemical Results", "Mechanical Results"], ["Pull fields by model or agent."]], ["both", "Logic", "Check Chemical and Mechanical Validation", ["Branch on a field or result."]], ["mech", "Logic", "Check Mechanical Validation", ["Branch on a field or result."]], ["hold", "Action", "Change Document Status to Hold", ["Set status → Hold", "Change document status."]], ["approval", "Approval", "Approval", ["Ravikesh Indurkar", "Route to a person."]], ["json", "Action", "Export to JSON", ["Post, retrieve, file or email."]], ["email", "Action", "Send Email to Ravikesh", ["Send email", "Post, retrieve, file or email."]], ["processed", "Action", "Change document status to Processed", ["Set status → Processed", "Change document status."]]],
  at = Object.fromEntries(te.map(([s], t) => [s, t])),
  fe = qe + te.length * Ve + 700,
  ve = fe + 4600,
  Re = [["trigger", "classify"], ["classify", "extract"], ["extract", "both"], ["both", "mech", "Yes"], ["both", "hold", "No", "no"], ["mech", "hold", "No", "no"], ["mech", "approval", "Yes"], ["approval", "json", "On approve"], ["hold", "email"], ["json", "processed"]],
  rt = {
    trigger: [40, 210, 150],
    classify: [250, 210, 150],
    extract: [460, 210, 150],
    both: [670, 210, 150],
    mech: [892, 210, 150],
    approval: [1114, 210, 150],
    json: [1360, 210, 150],
    processed: [1570, 210, 150],
    hold: [1114, 420, 150],
    email: [1360, 420, 150]
  },
  nt = {
    trigger: [14, 110, 196],
    classify: [14, 182, 196],
    extract: [14, 254, 196],
    both: [14, 326, 196],
    mech: [14, 398, 196],
    approval: [14, 470, 196],
    json: [14, 542, 196],
    processed: [14, 614, 196],
    hold: [224, 450, 124],
    email: [224, 556, 124]
  },
  pe = 1760,
  je = {
    w: 1228
  },
  de = 34,
  Z = 56,
  it = {
    w: 1280,
    h: 640,
    max: 1
  },
  ct = {
    w: 360,
    h: 690,
    max: 1.5
  },
  lt = [["home", "Dashboard"], ["doc", "File Type"], ["pulse", "All Documents"], ["flow", "Workflow Studio", "open"], ["flow", "Workflows", "sub on"], ["bot", "Agents", "sub"], ["pulse", "Monitor", "sub"], ["users", "Approvers", "sub"], ["doc", "View Documents"], ["search", "Search Document"], ["copy", "ASC Process"], ["cart", "Procurement"], ["star", "Payments"], ["card", "Cash Management"], ["pulse", "ERP"], ["doc", "EDI"], ["grid", "Template Builder"], ["chat", "Chatbot"], ["bot", "Reporting Agent"]],
  ot = [["Payments Reminder 1", "Starts on a recurring schedule · Schedule · v1", "75% · 4 runs", true], ["Testing Oct 21 2026", "Starts on a system or integration event · Vendor Account", "no runs yet", true], ["Procurement Workflow", "Starts on a system or integration event · Procurement · v1", "no runs yet", true], ["Payments Reminder 3", "Starts on a recurring schedule · Schedule · v1", "no runs yet"], ["MTR Approvals", "Starts when a document is uploaded to a matching document type", "no runs yet"], ["Payments Reminder 2", "Starts on a recurring schedule · Schedule · v1", "no runs yet"], ["MTR", "Starts when a document is uploaded to a matching document type", "no runs yet"]],
  dt = s => s < He ? "type" : s < Be ? "build" : `canvas:${Math.max(0, Math.min(te.length, Math.floor((s - qe) / Ve) + 1))}:${s >= fe ? 1 : 0}:${s >= fe && s < ve - 1200 ? 1 : 0}`;
function ht(s, t, a) {
  if (a) {
    if (s[0] === t[0]) return `M${s[0] + s[2] / 2} ${s[1] + Z} L${t[0] + t[2] / 2} ${t[1]}`;
    const c = s[0] + s[2],
      d = s[1] + Z / 2,
      p = t[0] + t[2] / 2;
    return t[0] > s[0] ? `M${c} ${d} H${p - 8} Q${p} ${d} ${p} ${d + 8} V${t[1]}` : `M${s[0] + s[2] / 2} ${s[1] + Z} L${p} ${t[1]}`;
  }
  const n = s[0] + s[2],
    i = s[1] + de,
    r = t[0],
    o = t[1] + de;
  return i === o ? `M${n} ${i} L${r} ${o}` : `M${n} ${i} C ${n + 70} ${i}, ${r - 90} ${o}, ${r} ${o}`;
}
function xt(s, t, a) {
  return a ? t[0] > s[0] ? [(s[0] + s[2] + t[0] + t[2] / 2) / 2, s[1] + Z / 2] : [s[0] + s[2] / 2 + 30, s[1] + Z + 9] : s[1] === t[1] ? [(s[0] + s[2] + t[0]) / 2, s[1] + de] : [s[0] + s[2] + (t[0] - s[0] - s[2]) * .45, (s[1] + t[1]) / 2 + de + 6];
}
function Ut({
  typedRef: s,
  restRef: t
}) {
  return <div className="wfd-studio"><aside className="wfd-side" aria-hidden="true"><b className="wfd-brand"><M name="star" />Automation</b><ul>{lt.map(([a, n, i = ""]) => <li key={n} className={i}><M name={a} />{n}</li>)}</ul></aside><div className="wfd-main"><div className="wfd-topbar" aria-hidden="true"><span className="wfd-av">RI</span></div><p className="wfd-title">Workflow Studio<span>Design, automate, and monitor document workflows</span></p><div className="wfd-form"><small>Describe what you want to automate</small><p className="wfd-q">What should this workflow do?</p><div className="wfd-fields"><label><span>Name</span><i>e.g. Invoice approval</i></label><label><span>Module</span><i className="sel">Accounts Payable</i></label></div><p className="wfd-prompt"><span ref={s}>{J}</span><i className="wfd-caret" aria-hidden="true" /><span className="wfd-ghost" ref={t} aria-hidden="true" /></p><span className="wfd-build"><span className="wfd-go">Build it</span><span className="wfd-busy"><i className="spin light" />Building…</span></span></div><div className="wfd-list" aria-hidden="true"><div className="wfd-tabs"><b>Your workflows</b><span>Create manually</span></div><div className="wfd-search"><M name="search" />Search workflows…<em>All status</em></div><ul>{ot.map(([a, n, i, r]) => <li key={a}><b className={r ? "live" : ""}>{a}</b><span>{n}</span><em>{i}</em></li>)}</ul></div></div></div>;
}
function Mt2({
  count: s,
  fit: t,
  toast: a,
  narrow: n
}) {
  const i = n ? nt : rt;
  let r = "none";
  if (!n) if (t) {
    const c = je.w / pe;
    r = `translate(0px, ${Math.round(345 - 365 * c)}px) scale(${c})`;
  } else {
    const c = te[Math.max(0, s - 1)][0],
      d = i[c][0] + i[c][2] + 120;
    r = `translateX(${-Math.max(0, Math.min(pe - je.w, d - je.w))}px)`;
  }
  const o = c => at[c] < s;
  return <div className="wfd-canvas"><aside className="wfd-rail" aria-hidden="true">{["star", "home", "doc", "pulse", "flow", "search", "copy", "cart", "star", "card", "grid", "chat"].map((c, d) => <M key={d} name={c} className={d === 4 ? "on" : ""} />)}</aside><div className="wfd-bar"><M name="back" /><p><b>Material Test Report Processing</b><em>Mtr</em><span>Workflow Studio</span></p><span className="wfd-find" aria-hidden="true"><M name="search" />Search steps or actions<kbd>Ctrl K</kbd></span><span className="wfd-save" aria-hidden="true"><M name="save" />Save</span><span className="wfd-pub" aria-hidden="true">Publish</span></div><span className="wfd-ready"><M name="check" />Ready to publish</span><div className="wfd-view"><div className="wfd-layer" style={{
        transform: r
      }}><svg className="wfd-edges" style={{
          width: n ? 360 : pe,
          height: 640
        }} aria-hidden="true"><defs><marker id="wfd-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3fbf7f" /></marker><marker id="wfd-arrow-no" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#e0465c" /></marker></defs>{Re.map(([c, d,, p]) => <path key={`${c}-${d}`} className={`${p || ""}${o(d) && o(c) ? " on" : ""}`} d={ht(i[c], i[d], n)} markerEnd={`url(#${p ? "wfd-arrow-no" : "wfd-arrow"})`} />)}</svg>{Re.filter(c => c[2]).map(([c, d, p, f]) => {
          const [m, x] = xt(i[c], i[d], n);
          return <span key={`${c}-${d}`} className={`wfd-lbl ${f || ""}${o(d) && o(c) ? " on" : ""}`} style={{
            left: m,
            top: x
          }}>{p}</span>;
        })}<ol className="wfd-nodes">{te.map(([c, d, p, f]) => {
            const [m, x, j] = i[c];
            return <li key={c} className={`wfd-node k-${d.toLowerCase()}${o(c) ? " on" : ""}`} style={{
              left: m,
              top: x,
              width: j
            }}><em>{d}</em><b>{Array.isArray(p) ? p.map(u => <span key={u}>{u}</span>) : p}</b>{f.map(u => <small key={u}>{u}</small>)}</li>;
          })}</ol></div></div><span className="wfd-edit" aria-hidden="true"><M name="sparkle" />Edit a step… e.g. change approval to Ravikesh</span><span className="wfd-zoom" aria-hidden="true"><i className="wfd-mini" />– {t ? "70%" : "100%"} + <b>Fit</b></span><span className={`wfd-toast${a ? " on" : ""}`} aria-hidden="true"><M name="check" />Workflow saved.</span></div>;
}
function Pt2() {
  const s = useRef(null),
    t = useRef(null),
    a = useRef(null),
    n = Ie(s, {
      wide: it,
      narrow: ct,
      breakpoint: 760
    }),
    i = useRef(-1),
    r = useCallback(j => {
      const u = Math.max(0, Math.min(J.length, Math.floor((j - We) / ze)));
      u === i.current || !t.current || (i.current = u, t.current.textContent = J.slice(0, u), a.current.textContent = J.slice(u));
    }, []),
    o = De(s, {
      total: ve,
      restAt: ve - 600,
      derive: dt,
      onFrame: r
    }),
    [c, d, p, f] = o.view.split(":"),
    m = c === "canvas" ? +d : 0,
    x = n === "narrow";
  return <div className="sc-frame wfd-frame"><div className="sc-bar"><i /><i /><i /><span>Workflow studio</span>{!o.reduce && <button className="sc-ctl" type="button" onClick={() => o.setPaused(!o.paused)} aria-label={o.paused ? "Play the walkthrough" : "Pause the walkthrough"}><M name={o.paused ? "play" : "pause"} /></button>}</div><div className="scene-wrap wfd-wrap" ref={s}><div className={`wfd ${n} is-${c}${o.reduce ? " reduce" : ""}`}><Ut typedRef={t} restRef={a} /><Mt2 count={m} fit={p === "1" || x} toast={f === "1"} narrow={x} /></div></div></div>;
}
function Jt2() {
  return <section className="sec sec-soft" id="workflow-studio"><div className="wrap"><h2 className="wfs-h"><span className="oa-k"><i aria-hidden="true" />Workflow Studio</span>Don’t build workflows. <span className="wfs-grad">Just tell AI what to do.</span></h2><div className="showcase wfs-showcase"><Pt2 /></div></div></section>;
}
const _ = [{
    id: "soc2",
    name: "SOC 2 Type II",
    color: "#2B6FD6",
    accent: "#BFD0FF",
    logo: "/home/img/compliance/soc2.webp",
    desc: "Independently audited security controls, reviewed every year.",
    lede: "Our controls are tested over a full observation period, not on a single day.",
    facts: [["Scope", "Security, availability and confidentiality"], ["Assessed by", "Independent CPA firm"], ["Observation", "12-month window"], ["Renewal", "Every year"]],
    ref: "STR-SOC2-2026"
  }, {
    id: "gdpr",
    name: "GDPR",
    color: "#003399",
    accent: "#F2C53D",
    logo: "/home/img/compliance/gdpr.webp",
    desc: "Personal data handled in line with EU data protection law.",
    lede: "Personal data in your documents is processed lawfully, minimally and only on your instruction.",
    facts: [["Covers", "Personal data in certificates, invoices and supplier records"], ["Data residency", "EU hosting available"], ["Your rights", "Access, export and deletion on request"], ["Agreement", "DPA with standard contractual clauses"]],
    ref: "STR-GDPR-2026"
  }, {
    id: "iso",
    name: "ISO 27001",
    color: "#1E5AA8",
    accent: "#C9D3E2",
    logo: "/home/img/compliance/iso27001.webp",
    desc: "An information security management system to the global standard.",
    lede: "Security is run as a managed system with owners, risk reviews and continual improvement.",
    facts: [["Scope", "Product, engineering and support"], ["Certified by", "Accredited certification body"], ["Certificate", "3-year cycle"], ["Surveillance", "Audited every year"]],
    ref: "STR-ISO-27001"
  }, {
    id: "hipaa",
    name: "HIPAA",
    color: "#3B5BA5",
    accent: "#D6CCFF",
    logo: "/home/img/compliance/hipaa.webp",
    desc: "Safeguards for protected health information, with a BAA on request.",
    lede: "Administrative, physical and technical safeguards protect any health information you process.",
    facts: [["Safeguards", "Administrative, physical and technical"], ["Encryption", "In transit and at rest"], ["Access", "Logged and role-based"], ["Agreement", "BAA available on request"]],
    ref: "STR-HIPAA-2026"
  }],
  _e = 600,
  ft = 700,
  vt = Array.from({
    length: 34
  }, (s, t) => {
    let a = "";
    for (let n = 0; n <= _e; n += 4) {
      const i = 14 + t * 20 + 11 * Math.sin(n / 38 + t * .45) + 5 * Math.sin(n / 15 - t * .9);
      a += `${n ? "L" : "M"}${n},${i.toFixed(1)}`;
    }
    return a;
  }),
  gt = Array.from({
    length: 6
  }, (s, t) => {
    let a = "";
    for (let n = 0; n <= 720; n++) {
      const i = n / 720 * Math.PI * 2,
        r = 97 + 7 * Math.sin(22 * i + t * (Math.PI / 6.5));
      a += `${n ? "L" : "M"}${(r * Math.cos(i)).toFixed(2)},${(r * Math.sin(i)).toFixed(2)}`;
    }
    return `${a}Z`;
  }),
  yt = 180,
  wt = "(max-width: 900px)";
function Ae({
  s,
  out: t = false,
  stamp: a = 0,
  ...n
}) {
  const i = `INDEPENDENTLY VERIFIED • ${s.name.toUpperCase()} • `.repeat(2);
  return <article className="cp-cert" style={{
    "--seal": s.color,
    "--seal-accent": s.accent
  }} {...n}><svg className="cp-guil" viewBox={`0 0 ${_e} ${ft}`} preserveAspectRatio="none" aria-hidden="true">{vt.map(r => <path key={r} d={r} />)}</svg><div className={`cp-head cp-swap${t ? " is-out" : ""}`}><span><strong>Star Software</strong> · Compliance record</span><span className="cp-ref">Ref. {s.ref}</span></div><div className="cp-seal-wrap"><svg key={a} className={`cp-seal${a ? " is-stamp" : ""}`} viewBox="-110 -110 220 220" role="img" aria-label={`${s.name} seal`}><g className="cp-rosette">{gt.map(r => <path key={r} d={r} />)}</g><defs><path id={`cp-ringpath-${s.id}`} d="M 0,0 m -79,0 a 79,79 0 1,1 158,0 a 79,79 0 1,1 -158,0" /></defs><circle className="cp-ring" r="86" /><circle className="cp-ring" r="70" /><text className="cp-ringtext"><textPath href={`#cp-ringpath-${s.id}`} startOffset="0">{i}</textPath></text><circle className="cp-core" r="64" /><image href={s.logo} x="-56" y="-56" width="112" height="112" preserveAspectRatio="xMidYMid meet" /></svg></div><div className={`cp-swap${t ? " is-out" : ""}`}><h3>{s.name}</h3><p className="cp-lede">{s.lede}</p><dl className="cp-facts">{s.facts.map(([r, o]) => <div key={r}><dt>{r}</dt><dd>{o}</dd></div>)}</dl></div></article>;
}
function CE({
  x: s
}) {
  return <><span className="cp-dot" aria-hidden="true"><img src={s.logo} alt="" loading="lazy" /></span><span><span className="cp-name">{s.name}</span><span className="cp-desc">{s.desc}</span></span><svg className="cp-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></>;
}
function Nt() {
  const s = useReducedMotion(),
    t = useMediaQuery(wt),
    [a, n] = useState(0),
    [i, r] = useState(0),
    [o, c] = useState(false),
    [d, p] = useState(0),
    f = useRef(null),
    m = useRef(null),
    x = useRef(null);
  useEffect(() => () => clearTimeout(m.current), []), useEffect(() => {
    !t && a < 0 && n(i);
  }, [t, a, i]), useLayoutEffect(() => {
    const v = x.current;
    if (!v) return;
    x.current = null;
    const w = v.el.getBoundingClientRect().top - v.top;
    Math.abs(w) > 1 && window.scrollBy(0, w);
  }, [a]);
  const j = (v, w) => {
      if (v !== a) {
        if (n(v), w && f.current.children[v].focus(), clearTimeout(m.current), s) {
          r(v);
          return;
        }
        c(true), m.current = setTimeout(() => {
          r(v), c(false), p(k => k + 1);
        }, yt);
      }
    },
    u = (v, w) => {
      const k = w.currentTarget;
      if (x.current = {
        el: k,
        top: k.getBoundingClientRect().top
      }, clearTimeout(m.current), c(false), v === a) {
        n(-1);
        return;
      }
      n(v), r(v), s || p(E => E + 1);
    },
    N = v => {
      const w = {
        ArrowDown: 1,
        ArrowRight: 1,
        ArrowUp: -1,
        ArrowLeft: -1
      }[v.key];
      let k = null;
      w && (k = (a + w + _.length) % _.length), v.key === "Home" && (k = 0), v.key === "End" && (k = _.length - 1), k !== null && (v.preventDefault(), j(k, true));
    },
    b = _[i];
  return <section className="sec cp" id="compliance" aria-labelledby="cp-title"><div className="wrap cp-grid"><div><p className="cp-kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>Enterprise security</p><h2 className="cp-h" id="cp-title">Compliance you can show your auditors.</h2><p className="cp-intro">Certificates, invoices and supplier records carry sensitive data. Star is built and audited to the standards your security and compliance teams expect.</p>{t ? <div className="cp-acc">{_.map((v, w) => <div key={v.id} className={`cp-item${w === a ? " is-open" : ""}`}><button type="button" id={`cp-std-${v.id}`} className="cp-std" aria-expanded={w === a} aria-controls={`cp-rec-${v.id}`} style={{
              "--c": v.color
            }} onClick={k => u(w, k)}><CE x={v} /></button>{w === a && <Ae s={v} stamp={d} id={`cp-rec-${v.id}`} role="region" aria-labelledby={`cp-std-${v.id}`} />}</div>)}</div> : <div className="cp-tabs" role="tablist" aria-label="Compliance standards" aria-orientation="vertical" ref={f} onKeyDown={N}>{_.map((v, w) => <button key={v.id} type="button" role="tab" id={`cp-tab-${v.id}`} className="cp-std" aria-selected={w === a} aria-controls="cp-panel" tabIndex={w === a ? 0 : -1} style={{
            "--c": v.color
          }} onClick={() => j(w)}><CE x={v} /></button>)}</div>}</div>{!t && <Ae s={b} out={o} stamp={d} role="tabpanel" id="cp-panel" aria-labelledby={`cp-tab-${b.id}`} aria-live="polite" />}</div></section>;
}
const Ee = [{
    value: "10M+",
    label: "documents processed for customers"
  }, {
    value: "80%+",
    label: "of documents handled with minimal manual work"
  }, {
    value: "98%",
    label: "target field-extraction accuracy"
  }, {
    value: "~90%",
    label: "of receivables work automated"
  }],
  bt = ["73,62,229", "99,91,255", "60,215,255"];
function Kt() {
  const s = useRef(null),
    t = useReducedMotion(),
    a = useOnScreen(s, {
      threshold: 0
    }),
    n = useRef({
      rays: [],
      width: 0,
      height: 0,
      dpr: 1
    }),
    i = r => {
      const o = s.current,
        {
          rays: c,
          width: d,
          height: p,
          dpr: f
        } = n.current,
        m = o.getContext("2d");
      m.setTransform(f, 0, 0, f, 0, 0), m.clearRect(0, 0, d, p);
      const x = d / 2,
        j = p + 6,
        u = m.createRadialGradient(x, j, 0, x, j, Math.min(d * .55, p * 1.7));
      u.addColorStop(0, "rgba(99,91,255,.34)"), u.addColorStop(.55, "rgba(60,215,255,.08)"), u.addColorStop(1, "rgba(248,249,255,0)"), m.fillStyle = u, m.fillRect(0, 0, d, p), c.forEach(N => {
        const b = N.len * (.92 + .08 * Math.sin(r * N.sp + N.ph)),
          v = x - Math.cos(N.a) * b,
          w = j - Math.sin(N.a) * b,
          k = m.createLinearGradient(x, j, v, w);
        k.addColorStop(0, `rgba(${N.colour},.9)`), k.addColorStop(1, `rgba(${N.colour},.15)`), m.strokeStyle = k, m.lineWidth = N.w, m.beginPath(), m.moveTo(x, j), m.lineTo(v, w), m.stroke(), N.dot && (m.fillStyle = `rgba(${N.colour},.85)`, m.beginPath(), m.arc(v, w, N.w > 1 ? 2.6 : 1.8, 0, Math.PI * 2), m.fill());
      });
    };
  return useEffect(() => {
    const r = s.current,
      o = () => {
        const c = Math.min(2, window.devicePixelRatio || 1),
          d = r.clientWidth,
          p = r.clientHeight;
        r.width = d * c, r.height = p * c;
        const f = d < 600 ? 120 : 230,
          m = Math.min(d * .48, p * .97),
          x = Array.from({
            length: f
          }, () => {
            const j = Math.random();
            return {
              a: Math.PI * (.03 + .94 * Math.random()),
              len: m * (.35 + .65 * Math.pow(Math.random(), .6)),
              w: Math.random() < .15 ? 1.4 : .7,
              dot: Math.random() < .55,
              ph: Math.random() * 6.28,
              sp: .4 + Math.random() * .8,
              colour: bt[j < .6 ? 0 : j < .85 ? 1 : 2]
            };
          });
        n.current = {
          rays: x,
          width: d,
          height: p,
          dpr: c
        }, i(0);
      };
    return o(), window.addEventListener("resize", o), () => window.removeEventListener("resize", o);
  }, []), useEffect(() => {
    if (t || !a) return;
    let r = 0,
      o = null;
    const c = d => {
      o === null && (o = d), i((d - o) / 1e3), r = requestAnimationFrame(c);
    };
    return r = requestAnimationFrame(c), () => cancelAnimationFrame(r);
  }, [t, a]), <canvas className="burst" ref={s} aria-hidden="true" />;
}
function Mt() {
  const s = useRef(null),
    t = useReducedMotion(),
    a = useOnScreen(s, {
      threshold: .5
    }),
    [n, i] = useState(0),
    [r, o] = useState(false);
  return useEffect(() => {
    if (t || r || !a) return;
    const c = setInterval(() => i(d => (d + 1) % Ee.length), 2600);
    return () => clearInterval(c);
  }, [t, r, a]), <section className="sec sec-soft stats-sec" id="scale"><div className="wrap"><h2 className="stats-h">The engine behind<br /> document-heavy operations</h2></div><div className="stats-band"><div className="wrap"><dl className="stats" ref={s}>{Ee.map((c, d) => <div key={c.value} className={d === n ? "is-on" : void 0} onMouseEnter={() => {
            o(true), i(d);
          }}><dt>{c.value}</dt><dd>{c.label}</dd></div>)}</dl><span className="stats-line" aria-hidden="true" style={{
          "--k": n
        }}><i /></span></div></div><Kt /></section>;
}
const St = [{
    slug: "success-story-nucor-skyline-transforms-financial-operations-with-invoice-automation",
    icon: "invoice",
    title: "Nucor Skyline cuts manual handling across financial operations with invoice automation."
  }, {
    slug: "friedman-steel-streamlines-payments-with-automation-solution",
    icon: "payment",
    title: "Friedman Steel processes 3,000+ invoices a month, faster and more accurately."
  }, {
    slug: "success-story-apollo-scientific-transforms-operations-with-ap-automation",
    icon: "order",
    title: "Apollo Scientific transforms high-volume accounts payable with AP automation."
  }],
  Ct = {
    ap: "AP automation",
    ar: "AR automation",
    po: "Sales order automation",
    mtr: "MTR automation",
    coa: "COA and MTR automation"
  },
  P = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  Rt = {
    certificate: <><path d="M5 3.5h9l4.5 4.5v12.5H5z M14 3.5V8h4.5 M8 9h3.5 M8 12h6" {...P} /><circle cx="14.5" cy="16.2" r="2.4" fill="#fff" stroke="currentColor" strokeWidth={1.6} /><path d="M13.3 18.3l-.7 2.7 1.9-.9 1.9.9-.7-2.7" {...P} /></>,
    invoice: <><path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4z M8.5 8h4 M8.5 11h7" {...P} /><path d="M9.2 14.6l1.6 1.6 3.4-3.6" {...P} /></>,
    payment: <><rect x="2.5" y="5" width="11" height="7.5" rx="1.8" {...P} /><circle cx="8" cy="8.75" r="1.7" {...P} /><path d="M7.5 13.8v2.7a2.5 2.5 0 0 0 2.5 2.5h1.8M10.6 17.3l1.7 1.7-1.7 1.7" {...P} /><path d="M14 11.5h6.5v9H14z M16 14.5h2.5M16 17.5h2.5" {...P} /></>,
    order: <><path d="M4 4h2l2.2 10.5h9.6L20 7H7" {...P} /><circle cx="9.5" cy="19" r="1.5" {...P} /><circle cx="16.5" cy="19" r="1.5" {...P} /><path d="M11 10.6l1.6 1.6 3-3.2" {...P} /></>
  };
function Ue({
  kind: s
}) {
  return <span className="story-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{Rt[s]}</svg></span>;
}
const At = [{
    icon: "checkSquare",
    title: "Readiness assessment.",
    text: "A 5-minute, 12-question diagnostic that shows where your MTR and COA process stands today.",
    file: "/home/downloads/star-mtr-coa-readiness-assessment.pdf"
  }, {
    icon: "book",
    title: "MTR and COA buyer's guide.",
    text: "Standards complexity, validation, traceability and a 20-point vendor evaluation checklist.",
    file: "/home/downloads/star-mtr-coa-buyers-guide.pdf"
  }, {
    icon: "layers",
    title: "Enterprise guide to IDP.",
    text: "The six layers that turn documents into trusted, decision-ready data, from intake to ERP.",
    file: "/home/downloads/star-enterprise-guide-idp.pdf"
  }],
  X = [{
    name: "Steel and metals",
    text: "MTRs and COAs checked against ASTM and ASME, heat numbers traced to inventory.",
    img: "/home/img/photos/car-steel.webp",
    href: "/industries/metal-service-centers"
  }, {
    name: "Pharma and chemicals",
    text: "Lab results checked against your specification, not just the supplier's limits.",
    img: "/home/img/photos/car-pharma.webp",
    href: "/industries/pharmaceutical-manufacturing"
  }, {
    name: "Manufacturing",
    text: "Certificates, drawings and supplier invoices flowing straight into quality and ERP.",
    img: "/home/img/photos/car-manufacturing.webp",
    href: "/industries/steel-metal-manufacturing"
  }, {
    name: "Construction",
    text: "Mill certificates and submittals verified before material reaches the site.",
    img: "/home/img/photos/car-construction.webp",
    href: "/industries/construction"
  }, {
    name: "Financial services",
    text: "Identity documents, statements and tax forms checked for audit-ready KYC.",
    img: "/home/img/photos/car-finance.webp",
    href: "/the-role-of-idp-in-audit-ready-kyc-processes/"
  }, {
    name: "Healthcare",
    text: "Invoices and insurance forms processed with the controls compliance expects.",
    img: "/home/img/photos/car-healthcare.webp",
    href: "/how-ap-automation-helps-healthcare-companies-ensure-regulatory-compliance/"
  }],
  z = [{
    id: "q1",
    photo: "/home/img/photos/steel-tubes.webp",
    quote: "In our business, the test certificate is the value of our product, so maintaining traceability is critical. The software Star developed to read the certificate and map that output to the Quality Data System in our ERP makes the data very accessible to all of our users.",
    name: "John Consolino",
    role: "Director of Purchasing, American Piping Products",
    logo: {
      src: "/home/img/color/american-piping-products.png",
      width: 115,
      height: 34
    }
  }, {
    id: "q2",
    photo: "/home/img/photos/coils-close.webp",
    quote: "Star Software was able to not only create our forms and tags, but their software allowed us to add additional fields not available out of the box. That proved to be the difference between a good implementation and a great one.",
    name: "David Kirkland",
    role: "General Manager of IT, Coilplus",
    logo: {
      src: "/home/img/color/coilplus.png",
      width: 122,
      height: 30
    }
  }, {
    id: "q3",
    photo: "/home/img/photos/voice-ap-office.webp",
    quote: "Star Automation is a game changer. Best in class invoice data extraction. High accuracy, easy to implement, excellent support team!",
    name: "Carly Malone",
    role: "Application Manager"
  }],
  $t = 8e3;
function Et() {
  const [s, t] = useState(-1);
  return <div className="acc">{St.map((a, n) => {
      const i = CUSTOMER_STORIES.find(r => r.slug === a.slug);
      return <div key={a.slug} className={`acc-i${s === n ? " open" : ""}`}><button type="button" aria-expanded={s === n} onClick={() => t(s === n ? -1 : n)}><Ue kind={a.icon} /><span className="acc-t">{a.title}</span><i><Icon name="plus" /></i></button><div className="acc-b"><div className="acc-b-in"><div className="acc-story"><div className="acc-photo"><img src={`/home/img/stories/${a.slug}.webp`} alt="" width="1200" height="735" loading="lazy" /></div><div className="acc-copy"><p className="acc-k">{i.company}<span>{Ct[i.topic] || "Customer story"}</span></p><p>{i.summary}</p><dl className="acc-figs">{i.metrics.slice(0, 3).map(r => <div key={r.label}><dt>{r.value}</dt><dd>{r.label}</dd></div>)}</dl><Link className="link" to={storyPath(a.slug)}>Read the full story<Icon name="arr" /></Link></div></div></div></div></div>;
    })}</div>;
}
const Pt = 14,
  Lt = 650;
function Ot() {
  const s = useRef(null),
    t = useRef(null),
    a = useReducedMotion(),
    n = useOnScreen(s, {
      threshold: 0
    }),
    i = useRef(false),
    r = useRef(0),
    o = useRef(null),
    c = useRef(null),
    d = !a,
    p = u => u.firstElementChild.getBoundingClientRect().width + 16,
    f = u => {
      if (!d) {
        s.current.scrollBy({
          left: p(s.current) * u,
          behavior: "auto"
        });
        return;
      }
      o.current = {
        from: r.current,
        to: r.current + p(t.current) * u,
        start: performance.now()
      };
    };
  useEffect(() => {
    const u = t.current;
    if (!d || !u || !n) return;
    let N,
      b = performance.now();
    const v = () => u.children[X.length].offsetLeft - u.children[0].offsetLeft,
      w = k => {
        const E = Math.min(k - b, 50) / 1e3;
        b = k;
        const F = o.current;
        if (F) {
          const D = Math.min(1, (k - F.start) / Lt);
          r.current = F.from + (F.to - F.from) * (1 - (1 - D) ** 3), D === 1 && (o.current = null);
        } else !i.current && !c.current && !document.hidden && (r.current += Pt * E);
        const B = v();
        if (B > 0) {
          const D = (r.current % B + B) % B;
          F && (F.from += D - r.current, F.to += D - r.current), r.current = D;
        }
        u.style.transform = `translate3d(${-r.current}px, 0, 0)`, N = requestAnimationFrame(w);
      };
    return N = requestAnimationFrame(w), () => cancelAnimationFrame(N);
  }, [d, n]);
  const m = u => () => {
      i.current = u;
    },
    x = {
      onTouchStart: u => {
        c.current = {
          x: u.touches[0].clientX,
          from: r.current
        }, o.current = null;
      },
      onTouchMove: u => {
        c.current && (r.current = c.current.from - (u.touches[0].clientX - c.current.x));
      },
      onTouchEnd: () => {
        c.current = null;
      }
    },
    j = (d ? [...X, ...X] : X).map((u, N) => {
      const b = N >= X.length;
      return <a key={`${N}-${u.name}`} className="car-i" href={u.href} aria-hidden={b || void 0} tabIndex={b ? -1 : void 0}><span className="car-img"><img src={u.img} alt="" width="1600" height="1067" loading="lazy" decoding="async" draggable="false" /><b>{u.name}</b></span><span className="car-t">{u.text}</span><span className="link">Explore {u.name.toLowerCase()}<Icon name="arr" /></span></a>;
    });
  return <><div className="car-nav"><button type="button" className="car-b" aria-label="Previous" onClick={() => f(-1)}><Icon name="left" /></button><button type="button" className="car-b" aria-label="Next" onClick={() => f(1)}><Icon name="right" /></button></div>{d ? <div className="car is-drift" ref={s} onMouseEnter={m(true)} onMouseLeave={m(false)} onFocus={m(true)} onBlur={u => {
      s.current.contains(u.relatedTarget) || (i.current = false);
    }} {...x}><div className="car-track" ref={t}>{j}</div></div> : <div className="car" ref={s}>{j}</div>}</>;
}
function Ft() {
  const s = useRef(null),
    t = useRef(null),
    a = useRef(null),
    n = useReducedMotion(),
    i = useOnScreen(s, {
      threshold: .35
    }),
    [r, o] = useState(0),
    c = !n && i;
  useEffect(() => {
    if (!c) return;
    const x = setTimeout(() => o(j => (j + 1) % z.length), $t);
    return () => clearTimeout(x);
  }, [c, r]);
  const d = (x, j) => {
      o(x), j && t.current.children[x].focus();
    },
    p = (x, j) => {
      const u = {
        ArrowRight: 1,
        ArrowDown: 1,
        ArrowLeft: -1,
        ArrowUp: -1
      }[x.key];
      u && (x.preventDefault(), d((j + u + z.length) % z.length, true));
    },
    f = x => {
      a.current = {
        x: x.touches[0].clientX,
        y: x.touches[0].clientY
      };
    },
    m = x => {
      if (!a.current) return;
      const j = x.changedTouches[0].clientX - a.current.x,
        u = x.changedTouches[0].clientY - a.current.y;
      a.current = null, !(Math.abs(j) < 40 || Math.abs(j) < Math.abs(u)) && d((r + (j < 0 ? 1 : z.length - 1)) % z.length);
    };
  return <div className={`voices${c ? " auto" : ""}`} ref={s}><div className="voice-media" aria-hidden="true">{z.map((x, j) => <img key={x.id} className={`vm${j === r ? " is-on" : ""}`} src={x.photo} alt="" width="1600" height="1067" loading="lazy" />)}</div><div className="voice-body"><div className="voice-stage" aria-live="polite" onTouchStart={f} onTouchEnd={m}>{z.map((x, j) => <figure key={x.id} className={`voice${j === r ? " is-active" : ""}`} id={`hp-${x.id}`} hidden={j !== r}><blockquote>“{x.quote}”</blockquote><figcaption>{x.logo && <img src={x.logo.src} alt="" width={x.logo.width} height={x.logo.height} loading="lazy" />}<span><b>{x.name}</b>{x.role}</span></figcaption></figure>)}</div><div className="voice-pick" role="tablist" aria-label="Customer quotes" ref={t}>{z.map((x, j) => <button key={x.id} type="button" role="tab" aria-selected={j === r} aria-controls={`hp-${x.id}`} tabIndex={j === r ? 0 : -1} onClick={() => d(j)} onKeyDown={u => p(u, j)}><b>{x.name}</b><i key={j === r ? `on-${r}` : "off"} /></button>)}</div></div></div>;
}
function Tt() {
  return <section className="sec" id="company"><div className="wrap"><h2 className="statement">Trusted where documents carry the risk.{" "}<span>Steel service centers, mills and finance teams run their paperwork on Star.</span></h2></div><div className="rule" /><div className="wrap"><div className="split"><div><h3 className="h-sm">Automate certificates across every mill and supplier</h3><Link className="btn btn-primary" to="/resources#stories">See all customer stories<Icon name="arr" /></Link></div><p className="split-p">From mill test certificates to supplier invoices, metals companies use Star to take manual keying out of receiving, quality and accounts payable.</p></div><div className="story"><div className="story-h"><Ue kind="certificate" /><p>Flack Global Metals boosts efficiency with automated MTC processing.</p><Link className="btn btn-outline" to="/our-story/flack-global-metals-boosts-efficiency-with-automated-mtc-processing/">Read the story<Icon name="arr" /></Link></div><div className="story-img"><img src="/home/img/photos/service-center-coils.webp" alt="Rows of steel coils and plate stacks in a bright service center warehouse" width="2560" height="1104" loading="lazy" /></div><div className="story-meta"><span><b>MTC automation</b></span><span><b>ASME and ASTM</b> workflows</span><span><b>Used for</b> extraction, standards conversion and ERP sync</span></div><Et /></div><h3 className="h-sm h-gap" id="guides">Free guides for teams automating certificates</h3><div className="cols3">{At.map(s => <a key={s.file} className="col" href={s.file} download={true}><span className="ico"><Icon name={s.icon} /></span><p><b>{s.title}</b>{" "}{s.text}</p><span className="link">Download PDF<Icon name="arr" /></span></a>)}</div></div><div className="rule" /><div className="wrap" id="industry-stories"><div className="split"><div><h3 className="h-sm">Built for every document-heavy industry</h3><a className="btn btn-primary" href="/#industries">Explore all industries<Icon name="arr" /></a></div><p className="split-p">Every industry has its own documents and rules. The same agents read certificates in a steel yard, lab reports in pharma and transcripts at a university.</p></div><Ot /></div><div className="rule" /><div className="wrap"><Ft /></div></section>;
}
function It() {
  return <section className="sec sec-dark" id="products"><div className="wrap"><h2 className="statement">Your systems don't need another database.{" "}<span>They need better data. Star turns documents into structured, validated records and sends them where the work happens.</span></h2><DocTypes /></div></section>;
}
const Pe = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true
  },
  Dt = {
    access: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
    audit: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
    provenance: <><circle cx="6" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="M9 6h4a4 4 0 0 1 4 4v5" /></>,
    review: <><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
    retention: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    monitoring: <path d="M3 12h4l3-8 4 16 3-8h4" />
  },
  U = () => <span className="gv-yes" aria-label="Allowed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg></span>,
  K = () => <span className="gv-no" aria-label="Not allowed"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M6 12h12" /></svg></span>;
function Le({
  to: s,
  dec: t = 0,
  suffix: a = "",
  reduce: n
}) {
  const [i, r] = useState(n ? s : 0);
  return useEffect(() => {
    if (n) return;
    const o = performance.now();
    let c = 0;
    const d = p => {
      const f = Math.min(1, (p - o) / 900);
      r(s * (1 - (1 - f) ** 3)), f < 1 && (c = requestAnimationFrame(d));
    };
    return c = requestAnimationFrame(d), () => cancelAnimationFrame(c);
  }, [s, n]), <>{i.toLocaleString("en-US", {
      minimumFractionDigits: t,
      maximumFractionDigits: t
    })}{a}</>;
}
function Wt({
  onDone: s
}) {
  const [t, a] = useState(null),
    n = i => {
      a(i), s(i);
    };
  return <div className={`gv-review${t ? " is-ok" : ""}`}><strong>Line 2 price needs a second look</strong>Read as 1,240.00, but this supplier’s contract rate is 1,210.00. This invoice won’t post until it’s approved or corrected.<div className="gv-conf"><span /></div><div className="gv-conf-l"><span>Read confidence</span><span>62%</span></div><div className="gv-actions"><button type="button" className="gv-btn" onClick={() => n("approve")}>Approve 1,240.00</button><button type="button" className="gv-btn is-ghost" onClick={() => n("correct")}>Correct value</button></div><div className="gv-done">{t === "approve" ? "Approved by you. The invoice is released to post." : "Sent back for correction. The invoice stays on hold."}</div></div>;
}
const G = [{
    id: "access",
    title: "Role-based access",
    desc: "Decide who can view, edit and approve each document type.",
    chip: "Visible to Accounts payable",
    chipColor: "#8B8FFF",
    rot: "visible only to the right roles",
    panel: () => <><p className="gv-p-label">Permissions for supplier invoices</p><p className="gv-p-title">Each role sees only what it needs</p><table className="gv-matrix"><thead><tr><th>Role</th><th>View</th><th>Edit</th><th>Approve</th></tr></thead><tbody><tr><td>AP clerk</td><td><U /></td><td><U /></td><td><K /></td></tr><tr><td>Controller</td><td><U /></td><td><U /></td><td><U /></td></tr><tr><td>Auditor</td><td><U /></td><td><K /></td><td><K /></td></tr><tr><td>Procurement</td><td><K /></td><td><K /></td><td><K /></td></tr></tbody></table></>
  }, {
    id: "audit",
    title: "Full audit trail",
    desc: "Every extraction, edit and approval is recorded with who made it and when.",
    chip: "5 events recorded",
    chipColor: "#3CCB8A",
    rot: "logged with who changed it and when",
    panel: () => <><p className="gv-p-label">History for INV-20481</p><p className="gv-p-title">Nothing changes without a record</p><ol className="gv-trail"><li><b>Received</b> from ap@northgate-steel.example<time>14 Oct, 09:02</time></li><li><b>Extracted</b> 14 fields by Star<time>14 Oct, 09:02</time></li><li className="is-hot"><b>Edited</b> line 2 price, 1,210.00 to 1,240.00 by Priya Nair<time>14 Oct, 10:47</time></li><li><b>Approved</b> by Daniel Okafor, Controller<time>14 Oct, 11:15</time></li><li><b>Posted</b> to ERP as AP-559203<time>14 Oct, 11:15</time></li></ol></>
  }, {
    id: "provenance",
    title: "Source provenance",
    desc: "Trace any value in your ERP back to the exact spot on the source document.",
    chip: "Linked to ERP record",
    chipColor: "#8B8FFF",
    rot: "traceable to the exact spot it came from",
    panel: () => <><p className="gv-p-label">ERP record AP-559203</p><p className="gv-p-title">Click a value, land on its source</p><div className="gv-erp"><div className="gv-erp-row"><span>Field</span><span>Value</span></div><div className="gv-erp-row"><span>Vendor</span><span>Northgate Steel Ltd</span></div><div className="gv-erp-row"><span>Invoice number</span><span>INV-20481</span></div><div className="gv-erp-row is-linked"><span>Gross amount</span><span>18,420.00</span></div></div><dl className="gv-src"><dt>Source</dt><dd>INV-20481.pdf, page 1</dd><dt>Location</dt><dd>Total due, bottom right</dd><dt>Read by</dt><dd>Star, 99% confidence</dd></dl></>
  }, {
    id: "review",
    title: "Human review gates",
    desc: "Low-confidence values and failed checks wait for a person before they post.",
    chip: "1 field waiting for review",
    chipColor: "#F5B53D",
    rot: "held for a person when confidence is low",
    panel: ({
      onReview: s
    }) => <><p className="gv-p-label">Review queue</p><p className="gv-p-title">Held until someone checks it</p><Wt onDone={s} /></>
  }, {
    id: "retention",
    title: "Retention policies",
    desc: "Keep or purge documents on the schedule your compliance team sets.",
    chip: "Policy: Supplier invoices",
    chipColor: "#8B8FFF",
    rot: "kept or purged on your schedule",
    panel: () => <><p className="gv-p-label">Retention policy</p><p className="gv-p-title">Kept for as long as the law requires</p><div className="gv-policy"><div className="gv-policy-name">Supplier invoices, 7 years from posting</div><div className="gv-bar"><div className="is-a">Active</div><div className="is-b">Archived, read-only</div><div className="is-c">Purged</div></div><div className="gv-ticks"><span>Oct 2026</span><span>Oct 2027</span><span>Oct 2033</span></div><p>Legal holds pause the clock. Every purge is logged, so you can show when and why a record was removed.</p></div></>
  }, {
    id: "monitoring",
    title: "Monitoring and reporting",
    desc: "See volumes, exception causes and processing times for every workflow.",
    chip: "1 of 1,284 this week",
    chipColor: "#8B8FFF",
    rot: "measured across every workflow",
    panel: ({
      reduce: s
    }) => <><p className="gv-p-label">Supplier invoices, last 8 weeks</p><p className="gv-p-title">How the workflow is running</p><div className="gv-stats"><div className="gv-stat"><b><Le to={1284} reduce={s} /></b><span>This week</span></div><div className="gv-stat"><b><Le to={3.1} dec={1} suffix="%" reduce={s} /></b><span>Exceptions</span></div><div className="gv-stat"><b>2m 40s</b><span>Median time</span></div></div><div className="gv-chart" aria-label="Weekly invoice volume with exceptions">{[62, 70, 66, 78, 74, 85, 90, 100].map((t, a) => <div key={a} style={{
          height: `${t}%`,
          animationDelay: `${a * 45}ms`
        }}><i style={{
            height: `${[6, 5, 7, 4, 5, 4, 3, 3][a]}%`
          }} /></div>)}</div><div className="gv-legend"><span>Processed</span><span>Exceptions</span></div></>
  }],
  Oe = ["#3B3FD8", "#C02656", "#0E8A9E"],
  zt = 5800,
  Ht = 160,
  Bt = ".gv-p-label, .gv-p-title, .gv-matrix tr, .gv-trail li, .gv-erp-row, .gv-src dt, .gv-src dd, .gv-review, .gv-policy-name, .gv-bar, .gv-ticks, .gv-policy p, .gv-stat, .gv-legend";
function Qt() {
  const s = useReducedMotion(),
    [t, a] = useState(0),
    [n, i] = useState(0),
    [r, o] = useState(false),
    [c, d] = useState(null),
    [p, f] = useState(false),
    [m, x] = useState(false),
    [j, u] = useState(false),
    [N, b] = useState(false),
    [v, w] = useState(() => typeof document < "u" && document.hidden),
    k = useRef(null),
    E = useRef(null),
    F = useRef(null),
    B = useRef(null),
    D = useRef(null),
    Y = useRef(0),
    re = useRef(null),
    Ke = p || m || j || !N || v,
    V = G[n],
    he = useCallback((g, C) => {
      if (g === Y.current) return;
      Y.current = g, a(g), C && E.current.querySelectorAll(".gv-ctl")[g].focus(), clearTimeout(re.current);
      const $ = () => {
        i(g), d(null), o(false);
        const R = () => {
          const T = E.current,
            q = T == null ? void 0 : T.querySelectorAll(".gv-ctl")[g];
          q && T.scrollWidth > T.clientWidth && T.scrollTo({
            left: q.offsetLeft - (T.clientWidth - q.offsetWidth) / 2,
            behavior: s ? "auto" : "smooth"
          });
        };
        R(), s || (re.current = setTimeout(R, 950));
      };
      s ? $() : (o(true), re.current = setTimeout($, Ht));
    }, [s]);
  useEffect(() => () => clearTimeout(re.current), []), useLayoutEffect(() => {
    var C;
    if (s) return;
    (C = B.current) == null || C.querySelectorAll(Bt).forEach(($, R) => {
      $.style.animationDelay = `${R * 55}ms`, $.classList.add("gv-st");
    });
    const g = D.current;
    g && (g.classList.remove("is-scanning"), g.offsetWidth, g.classList.add("is-scanning"));
  }, [n, s]), useEffect(() => {
    let g = 0,
      C = false,
      $ = 0;
    const R = {
        x: 0,
        y: 0,
        w: 0,
        h: 0
      },
      T = q => {
        var ge;
        const Q = (ge = E.current) == null ? void 0 : ge.querySelectorAll(".gv-ctl")[Y.current],
          ne = F.current;
        if (Q && ne) {
          const ye = Q.offsetLeft,
            we = Q.offsetTop,
            Ne = Q.offsetWidth,
            be = Q.offsetHeight;
          if (!C || s) Object.assign(R, {
            x: ye,
            y: we,
            w: Ne,
            h: be
          }), C = true;else {
            const ie = 1 - Math.exp(-Math.min(64, q - ($ || q)) / 140);
            R.x += (ye - R.x) * ie, R.y += (we - R.y) * ie, R.w += (Ne - R.w) * ie, R.h += (be - R.h) * ie;
          }
          ne.style.transform = `translate(${R.x.toFixed(2)}px, ${R.y.toFixed(2)}px)`, ne.style.width = `${R.w.toFixed(2)}px`, ne.style.height = `${R.h.toFixed(2)}px`;
        }
        $ = q, g = requestAnimationFrame(T);
      };
    return g = requestAnimationFrame(T), () => cancelAnimationFrame(g);
  }, [s]), useEffect(() => {
    const g = () => w(document.hidden);
    if (document.addEventListener("visibilitychange", g), !("IntersectionObserver" in window)) return b(true), () => document.removeEventListener("visibilitychange", g);
    const C = new IntersectionObserver(([$]) => b($.isIntersecting), {
      threshold: .3
    });
    return C.observe(k.current), () => {
      C.disconnect(), document.removeEventListener("visibilitychange", g);
    };
  }, []);
  const Ge = g => {
      const C = {
        ArrowDown: 1,
        ArrowRight: 1,
        ArrowUp: -1,
        ArrowLeft: -1
      }[g.key];
      let $ = null;
      C && ($ = (Y.current + C + G.length) % G.length), g.key === "Home" && ($ = 0), g.key === "End" && ($ = G.length - 1), $ !== null && (g.preventDefault(), he($, true));
    },
    Ye = g => d([g === "approve" ? "Review complete" : "Correction requested", "#3CCB8A"]),
    Qe = c ? c[0] : V.chip,
    Xe = c ? c[1] : V.chipColor;
  return <section className={`sec gv${Ke ? " is-paused" : ""}`} id="security" aria-labelledby="gv-title" ref={k} style={{
    "--dur": `${zt}ms`
  }}><div className="wrap"><div className="gv-head"><div><p className="gv-kicker"><svg {...Pe}><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>Governance</p><h2 className="gv-h" id="gv-title">Governed like any system that writes business records.</h2><p className="gv-lede">Certificates and invoices carry supplier, product and pricing data. In Star, every value is{" "}<span key={n} className={`gv-rot${s ? "" : " is-swap"}`} style={{
              "--kc": Oe[n % Oe.length]
            }}>{V.rot}</span>.</p></div>{!s && <button className="gv-toggle" type="button" aria-pressed={p} onClick={() => f(g => !g)}><span className="gv-toggle-ring" aria-hidden="true">{p ? <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" /></svg> : <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>}</span><span><span>{p ? "Play the walkthrough" : "Pause the walkthrough"}</span><span className="gv-toggle-sub">Six controls on one sample invoice</span></span></button>}</div><div className="gv-body" onMouseEnter={() => x(true)} onMouseLeave={() => x(false)} onFocus={() => u(true)} onBlur={g => {
        g.currentTarget.contains(g.relatedTarget) || u(false);
      }}><div className="gv-stage" id="gv-stage" role="tabpanel" aria-labelledby={`gv-tab-${V.id}`} aria-live="polite" data-view={V.id}><div className="gv-doc-wrap"><span className={`gv-chip${r ? " is-out" : ""}`} style={{
              "--chip": Xe
            }}><i />{Qe}</span><div className="gv-doc" ref={D} aria-label="Sample supplier invoice"><div className="gv-scan" aria-hidden="true" /><div className="gv-doc-top"><div className="gv-doc-logo">Northgate Steel Ltd<small>Unit 4, Riverside Works</small></div><div className="gv-doc-kind">Invoice</div></div><dl className="gv-meta"><dt>Invoice no.</dt><dd>INV-20481</dd><dt>Date</dt><dd>14 Oct 2026</dd><dt>PO</dt><dd>PO-7731</dd></dl><table className="gv-lines"><thead><tr><th>Item</th><th className="r">Qty</th><th className="r">Price</th><th className="r">Amount</th></tr></thead><tbody><tr><td>Hot-rolled coil 2mm</td><td className="r">12 t</td><td className="r">1,050.00</td><td className="r">12,600.00</td></tr><tr><td>Cutting service</td><td className="r">1</td><td className="r"><span className="gv-f" data-f="price2">1,240.00</span></td><td className="r">1,240.00</td></tr><tr><td>Freight</td><td className="r">1</td><td className="r">1,510.00</td><td className="r">1,510.00</td></tr></tbody></table><div className="gv-sum"><div><span>Subtotal</span><span>15,350.00</span></div><div><span>VAT 20%</span><span>3,070.00</span></div><div className="gv-total"><span>Total due</span><span className="gv-f" data-f="total">18,420.00</span></div></div></div><div className="gv-stamp">Retain until<br />Oct 2033<small>then purge</small></div></div><div key={n} className={`gv-panel${r ? " is-out" : ""}`} ref={B}>{V.panel({
              reduce: s,
              onReview: Ye
            })}</div></div><div className="gv-dock"><div className="gv-controls" role="tablist" aria-label="Governance controls" aria-orientation="horizontal" ref={E} onKeyDown={Ge}>{G.map((g, C) => <button key={g.id} type="button" role="tab" id={`gv-tab-${g.id}`} className="gv-ctl" aria-selected={C === t} aria-controls="gv-stage" aria-label={g.title} title={g.title} tabIndex={C === t ? 0 : -1} onClick={() => he(C)}><span className="gv-ico"><svg {...Pe}>{Dt[g.id]}</svg></span><span className="gv-tx"><span className="gv-tx-in"><span className="gv-t">{g.title}</span><span className="gv-d">{g.desc}</span></span></span><span className="gv-prog" aria-hidden="true">{C === t && <i onAnimationEnd={() => he((Y.current + 1) % G.length)} />}</span></button>)}<span className="gv-glider" ref={F} aria-hidden="true" /></div></div></div></div></section>;
}
function Vt() {
  const {
    hash: s
  } = useLocation();
  useEffect(() => {
    if (!s) return;
    const t = requestAnimationFrame(() => {
      var a;
      (a = document.getElementById(decodeURIComponent(s.slice(1)))) == null || a.scrollIntoView();
    });
    return () => cancelAnimationFrame(t);
  }, [s]);
}
function Jt() {
  return Vt(), <div className="home-page home-light"><IconSprite /><Navbar /><main><Ms2 /><Ms /><St2 /><Jt2 /><IndustriesSection /><Mt /><Tt /><It /><Qt /><Nt /><SampleSection /></main><Footer /></div>;
}
export default Jt;
