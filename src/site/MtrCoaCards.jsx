// Ported from the live site (starsoftware.co), chunk MtrCoaCards-B8pGeBWC.js.
import { useRef, useLayoutEffect, useEffect } from 'react';
import { useOnScreen, useReducedMotion } from './useHomeMotion';

const j = 1040;
function MtrCard() {
  const e = useRef(null),
    a = useRef(null),
    h = useOnScreen(e, {
      threshold: 0
    });
  return useLayoutEffect(() => {
    const s = e.current,
      t = () => {
        a.current.style.transform = `scale(${s.clientWidth / j})`;
      };
    t();
    const o = "ResizeObserver" in window ? new ResizeObserver(t) : null;
    return o == null || o.observe(s), () => o == null ? void 0 : o.disconnect();
  }, []), useEffect(() => {
    var s, t;
    (t = (s = a.current) == null ? void 0 : s.contentWindow) == null || t.postMessage(h ? "play" : "pause", "*");
  }, [h]), <div className="mc-panel mc-flow"><div className="mc-flowhead"><span className="mc-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 14l2 2 4-4" /></svg></span><div><div className="mc-name">Mill test report</div><div className="mc-meta">Checked against ASTM / ASME, customer asked for anything missing</div></div><span className="mc-botchip"><i />STAR AI BOT</span></div><div className="mc-flowbox" ref={e}><iframe ref={a} src="/home/mtr-flow.html" title="STAR AI BOT checks an MTR against ASTM and ASME and emails the customer about a missing Charpy result" tabIndex={-1} loading="lazy" onLoad={() => {
        var s, t;
        return (t = (s = a.current) == null ? void 0 : s.contentWindow) == null ? void 0 : t.postMessage(h ? "play" : "pause", "*");
      }} /></div></div>;
}
const E = '<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M2.5 6.5l2.3 2.3L9.5 3.8"/></svg>',
  O = '<svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2.5v4.5M6 9.2v.3"/></svg>',
  T = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></svg>',
  N = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg>',
  P = '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 13a6 6 0 1 1 12 0"/><path d="M9 13l3-4"/></svg>',
  B = '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></svg>',
  u = {
    title: "Certificate of analysis",
    label: "COA check",
    items: [{
      chip: "Portal",
      from: "Halden Pharma Ingredients",
      item: "Paracetamol USP",
      id: "Lot PC-24-0917",
      rows: [["Assay", "99.8%, 98.0 to 101.0%", 1], ["Water (KF)", "0.2%, max 0.5%", 1], ["4-Aminophenol", "0.002%, max 0.005%", 1], ["Microbial count (TAMC)", "<10 cfu/g, max 1000", 1], ["Retest date", "12 Sep 2028", 1]],
      done: ["Released", "ok"]
    }, {
      search: "LT-2408-117",
      title: "Cert lookup",
      label: "Lookup",
      word: "found",
      chip: "Search",
      from: "Every cert, PO and order",
      rows: [["Certificate of analysis", "Arden Chemical, 2 pages", 2], ["PO-10510", "Ordered 26 Aug, 800 L", 2], ["Receipt IR-7812", "Received 03 Sep, 4 drums", 2], ["SO-22871", "Shipped to Keystone Fab.", 2]],
      done: ["4 records found", "ok"]
    }, {
      chip: "PDF",
      from: "Arden Chemical",
      item: "Rust preventive oil",
      id: "Lot LT-2408-121",
      rows: [["Viscosity", "31 cSt, 28 to 36", 1], ["Flash point", "176 °C, min 150", 1], ["Expiry date", "Missing", 0], ["QC signature", "Present", 1]],
      done: ["Blocked, supplier asked", "hold"]
    }]
  },
  y = e => String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"),
  x = e => y(e).replace(/[A-Z]{1,4}-\d[\dA-Z-]*/g, a => '<span class="mc-nw">' + a + "</span>");
function C(e) {
  const a = `<div class="mc-head"><span class="mc-icon" aria-hidden="true">${e.search ? T : N}</span>
      <div class="mc-who"><div class="mc-name">${e.title || u.title}</div>
        <div class="mc-meta"><span class="mc-chip">${e.chip}</span><span class="mc-from">${y(e.from)}</span></div></div>
      <span class="mc-status"><span class="mc-dots">Reading</span></span></div>`,
    h = e.search ? `<div class="mc-search">${B}<span class="mc-q"></span><span class="mc-caret"></span></div>` : `<div class="mc-item">${y(e.item)}<span class="mc-mono">${x(e.id)}</span></div>`,
    s = e.rows.map(t => `<div class="mc-row ${t[2] === 2 ? "info" : t[2] ? "ok" : "fail"}"><span>${x(t[0])}</span><span class="v">${x(t[1])}</span><span class="mc-mark" aria-hidden="true">${t[2] ? E : O}</span></div>`).join("");
  return `<div class="mc-body out">${a}${h}<div class="mc-rows">${s}</div>
    <div class="mc-meter-row"><span class="mc-meter-label">${P}${e.label || u.label}</span>
      <span class="mc-count"><span class="n">0</span> of ${e.rows.length} ${e.word || "passed"}</span></div>
    <div class="mc-meter"><div class="mc-fill"></div></div></div>`;
}
function CoaCard() {
  const e = useRef(null),
    a = useReducedMotion(),
    h = useOnScreen(e, {
      threshold: .2
    });
  return useEffect(() => {
    const s = e.current;
    if (!s) return;
    let t = 0,
      o = [];
    const i = (n, r) => o.push(setTimeout(n, r)),
      l = n => {
        const r = s.querySelector(".mc-status");
        r.className = `mc-status ${n.done[1]}`, r.textContent = n.done[0];
      },
      f = () => {
        const n = u.items[t];
        s.innerHTML = C(n);
        const r = s.querySelector(".mc-body"),
          v = [...r.querySelectorAll(".mc-row")],
          M = r.querySelector(".mc-fill"),
          k = r.querySelector(".n"),
          w = r.querySelector(".mc-q");
        if (a) {
          w && (w.textContent = n.search), r.classList.remove("out"), v.forEach(d => d.classList.add("in", "done"));
          const m = n.rows.filter(d => d[2]).length;
          k.textContent = m, M.style.width = `${m / n.rows.length * 100}%`, l(n);
          return;
        }
        let b = 0;
        const A = n.search ? n.search.length * 90 + 500 : 0;
        w && [...n.search].forEach((m, d) => i(() => {
          w.textContent += m;
        }, 450 + d * 90)), i(() => r.classList.remove("out"), 50);
        const R = n.search ? 380 : 600;
        v.forEach((m, d) => {
          const S = 700 + A + d * R;
          i(() => m.classList.add("in"), S), i(() => {
            m.classList.add("done"), n.rows[d][2] && (b += 1, k.textContent = b), M.style.width = `${(d + 1) / v.length * 100}%`;
          }, S + 380);
        });
        const g = 700 + A + v.length * R + 200;
        i(() => l(n), g), i(() => r.classList.add("out"), g + 2300), i(() => {
          t = (t + 1) % u.items.length, f();
        }, g + 2700);
      };
    return a || h ? f() : s.innerHTML = C(u.items[0]).replace("mc-body out", "mc-body"), () => o.forEach(clearTimeout);
  }, [a, h]), useLayoutEffect(() => {
    const s = e.current;
    if (!s || !("ResizeObserver" in window)) return;
    let t = 0;
    const o = () => {
      if (s.clientWidth === t) return;
      t = s.clientWidth;
      const l = document.createElement("div");
      l.className = "mc-probe", l.setAttribute("aria-hidden", "true"), l.innerHTML = u.items.map(C).join(""), s.appendChild(l);
      const f = Math.max(...[...l.children].map(n => n.offsetHeight));
      l.remove(), s.style.setProperty("--mc-h", `${Math.ceil(f)}px`);
    };
    o();
    const i = new ResizeObserver(o);
    return i.observe(s), () => i.disconnect();
  }, []), <div className="mc-panel mc-coa" ref={e} aria-label="Certificate of analysis check, animated example" role="img" />;
}
export { CoaCard, MtrCard };
