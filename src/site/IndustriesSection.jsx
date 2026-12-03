// Ported from the live site (starsoftware.co), chunk IndustriesSection-BpJAo-YM.js.
import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion, Icon } from './useHomeMotion';

const xe = "http://www.w3.org/2000/svg",
  ae = "/home/img/systems/",
  J = 1136,
  W = 460,
  me = ["MTR", "COA", "Invoice", "Insurance form", "Transcript"],
  ne = [{
    t: "ERP",
    s: "Purchasing, inventory, finance",
    n: ["SAP", "Oracle", "NetSuite", "Dynamics 365", "Infor", "INVEX"]
  }, {
    t: "CRM",
    s: "Customers and accounts",
    n: ["Salesforce", "HubSpot", "Zoho"]
  }, {
    t: "Workflow",
    s: "Route, notify, automate",
    n: ["Workato", "MuleSoft", "Power Automate", "Zapier"]
  }, {
    t: "Quality and data",
    s: "Compliance and analytics",
    n: ["LIMS", "QMS", "MES", "MasterControl", "Snowflake"]
  }],
  z = {
    SAP: ["sap.svg", 2.016, 21],
    Oracle: ["oracle.svg", 7.642, 12],
    NetSuite: ["netsuite.png", 2.737, 19],
    "Dynamics 365": ["dynamics365.svg", 2.865, 24],
    Infor: ["infor.png", 2.55, 18],
    INVEX: ["invex.png", 6.138, 10, "INVEX"],
    Salesforce: ["salesforce.svg", 1.422, 24],
    HubSpot: ["hubspot.svg", 3.436, 18],
    Zoho: ["zoho.svg", 2.327, 21],
    Workato: ["workato.png", 6.225, 14],
    MuleSoft: ["mulesoft.svg", 3.306, 19],
    "Power Automate": ["powerautomate.svg", 1, 19, "Power Automate"],
    Zapier: ["zapier.svg", 3.683, 16],
    Snowflake: ["snowflake.svg", 4.414, 17],
    MasterControl: ["mastercontrol.svg", 8.423, 14]
  },
  ee = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"',
  ge = {
    LIMS: `<path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3" ${ee}/>`,
    QMS: `<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M8.5 12l2.5 2.5 4.5-5" ${ee}/>`,
    MES: `<path d="M3 21V10l5 3V10l5 3V6h3l1 15z M3 21h18" ${ee}/>`
  },
  de = {
    MTR: ["#493ee5", "Mill test report"],
    COA: ["#00647a", "Certificate of analysis"],
    Invoice: ["#DD7A0E", "AP and AR documents"],
    "Insurance form": ["#5b4fe0", "ACORD and claims"],
    Transcript: ["#2160D9", "Academic records"]
  },
  ve = {
    MTR: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3.5 1.5h17l6 6v29h-23z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><path d="M4.0 2.0h16.3v5.5h-16.3z" fill="currentColor"/><rect x="6.5" y="10" width="9" height="1.6" rx="0.8" fill="#8a94a6"/><rect x="6.5" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="6.5" y="16.3" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="10.7" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="10.7" y="16.3" width="4.2" height="3.3" fill="currentColor" fill-opacity="0.25" stroke="#cfd5df" stroke-width=".7"/><rect x="14.9" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="14.9" y="16.3" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="19.1" y="13.0" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="19.1" y="16.3" width="4.2" height="3.3" fill="#fff" fill-opacity="1" stroke="#cfd5df" stroke-width=".7"/><rect x="6.5" y="22" width="9" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="6.5" y="25" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><path d="M18.6 31.5l-1.4 5 2.8-1.4 2.8 1.4-1.4-5" fill="currentColor"/><circle cx="20" cy="28.5" r="4.6" fill="currentColor"/><circle cx="20" cy="28.5" r="3.1" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="1 .8"/></svg>',
    COA: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3.5 1.5h17l6 6v29h-23z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><path d="M4.0 2.0h16.3v5.5h-16.3z" fill="currentColor"/><rect x="6.5" y="10" width="10" height="1.6" rx="0.8" fill="#8a94a6"/><rect x="6.5" y="13.5" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="14.3" r="1.1" fill="currentColor"/><rect x="6.5" y="16.9" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="17.7" r="1.1" fill="currentColor"/><rect x="6.5" y="20.3" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="21.1" r="1.1" fill="currentColor"/><rect x="6.5" y="23.7" width="8" height="1.6" rx="0.8" fill="#cfd5df"/><circle cx="19" cy="24.5" r="1.1" fill="currentColor"/><circle cx="21.5" cy="30" r="5.2" fill="currentColor"/><path d="M20.4 26.9h2.2M20.9 26.9v2l-1.9 3.3a.7.7 0 0 0 .6 1h3.8a.7.7 0 0 0 .6-1l-1.9-3.3v-2" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    Invoice: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M7 1.5h16v31l-2 1.6-2-1.6-2 1.6-2-1.6-2 1.6-2-1.6-2 1.6-2-1.6z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><path d="M7.5 2h15v5.5h-15z" fill="currentColor"/><rect x="10" y="11.0" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="11.0" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="10" y="14.2" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="14.2" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="10" y="17.4" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="17.4" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="10" y="20.6" width="6" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18" y="20.6" width="3" height="1.6" rx="0.8" fill="#cfd5df"/><path d="M10 24.5h11" stroke="#cfd5df" stroke-width=".8" stroke-dasharray="1.2 1"/><rect x="10" y="26.5" width="11" height="4" rx="1" fill="currentColor"/><rect x="11.5" y="27.7" width="5" height="1.6" rx="0.8" fill="#fff"/></svg>',
    "Insurance form": '<svg viewBox="0 0 30 38" aria-hidden="true"><rect x="4" y="3.5" width="21" height="33" rx="2.5" fill="currentColor" fill-opacity=".85"/><rect x="6.5" y="6" width="16" height="28" rx="1" fill="#fff"/><rect x="10.5" y="1.5" width="8" height="4" rx="1.2" fill="#5b6475"/><rect x="8.5" y="9.5" width="5.5" height="3.2" rx=".4" fill="none" stroke="#cfd5df" stroke-width=".7"/><rect x="15" y="9.5" width="5.5" height="3.2" rx=".4" fill="none" stroke="#cfd5df" stroke-width=".7"/><rect x="8.5" y="14" width="12" height="3.2" rx=".4" fill="none" stroke="#cfd5df" stroke-width=".7"/><rect x="8.5" y="20" width="7" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="8.5" y="23" width="5" height="1.6" rx="0.8" fill="#cfd5df"/><path d="M21 23.5l5 2v3.6c0 3.2-2.1 5.6-5 7-2.9-1.4-5-3.8-5-7v-3.6z" fill="currentColor" stroke="#fff" stroke-width=".9" stroke-linejoin="round"/><path d="M19 29.6l1.4 1.4 2.8-3" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    Transcript: '<svg viewBox="0 0 30 38" aria-hidden="true"><path d="M3.5 6h17l6 6v24.5h-23z" fill="#fff" stroke="#bcc4d1" stroke-linejoin="round"/><rect x="6.5" y="13.5" width="10" height="1.6" rx="0.8" fill="#8a94a6"/><rect x="6.5" y="17.5" width="9" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="16.9" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.9"/><rect x="6.5" y="21.1" width="7" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="20.5" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.75"/><rect x="6.5" y="24.7" width="9" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="24.099999999999998" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.6000000000000001"/><rect x="6.5" y="28.3" width="7" height="1.6" rx="0.8" fill="#cfd5df"/><rect x="18.5" y="27.7" width="4.5" height="2.8" rx="1.2" fill="currentColor" fill-opacity="0.45000000000000007"/><path d="M15 1.2l9.5 4.3-9.5 4.3-9.5-4.3z" fill="currentColor"/><path d="M9.2 7.2v3c0 1.1 2.6 2.1 5.8 2.1s5.8-1 5.8-2.1v-3" fill="currentColor" fill-opacity=".85"/><path d="M24.5 5.5v4.6" stroke="currentColor" stroke-width=".9" stroke-linecap="round"/><circle cx="24.5" cy="10.6" r=".9" fill="currentColor"/></svg>'
  };
function oe(t) {
  return `<span class="di di-paper" style="color:${de[t][0]}">${ve[t]}</span>`;
}
function he(t) {
  const i = z[t];
  if (i) {
    const r = i[2],
      o = Math.round(r * i[1]);
    return `<li class="lg"><img src="${ae}${i[0]}" alt="${t}" width="${o}" height="${r}" loading="lazy" decoding="async">${i[3] ? `<span>${i[3]}</span>` : ""}</li>`;
  }
  return `<li class="cat"><svg class="bl bc" viewBox="0 0 24 24" aria-hidden="true">${ge[t] || ""}</svg><span>${t}</span></li>`;
}
const te = t => z[t] && (z[t][3] || z[t][1] >= 3.8) ? 1 : 0;
function we(t) {
  const i = z[t];
  if (!i) return he(t);
  const r = 16,
    o = Math.round(r * i[1]);
  return `<li class="lg${te(t) ? " full" : ""}${i[3] ? " lbl" : ""}"><img src="${ae}${i[0]}" alt="${t}" width="${o}" height="${r}" decoding="async">${i[3] ? `<span>${i[3]}</span>` : ""}</li>`;
}
function $(t, i) {
  const r = document.createElementNS(xe, t);
  return Object.entries(i).forEach(([o, c]) => r.setAttribute(o, c)), r;
}
function q(t, i, r, o, c, S) {
  if (S) return;
  const a = $("circle", {
    r: 3.5,
    visibility: "hidden"
  });
  c && a.setAttribute("class", c), a.appendChild($("animateMotion", {
    dur: `${r}s`,
    repeatCount: "indefinite",
    begin: `${o}s`,
    path: i
  })), a.appendChild($("set", {
    attributeName: "visibility",
    to: "visible",
    begin: `${o}s`
  })), t.appendChild(a);
}
function le(t, i) {
  if (!("IntersectionObserver" in window)) return null;
  const r = new IntersectionObserver(([o]) => {
    i.pauseAnimations && (o.isIntersecting ? i.unpauseAnimations() : i.pauseAnimations());
  });
  return r.observe(t), r;
}
function DocTypes({
  docs: t = me
}) {
  const i = useRef(null),
    r = useRef(null),
    o = useRef(null),
    c = useReducedMotion();
  return useEffect(() => {
    const S = i.current,
      a = r.current,
      v = a.querySelector(".hub-lines"),
      T = a.querySelector(".hub-docs"),
      F = a.querySelector(".hub-groups"),
      V = a.querySelector(".hub-core");
    v.innerHTML = "", T.innerHTML = "", F.innerHTML = "";
    let y = W;
    const N = () => {
        const s = S.clientWidth;
        if (!s) return;
        const n = Math.min(1, s / J);
        S.style.height = `${y * n}px`, a.style.transform = `scale(${n})`;
      },
      O = ne.map(s => {
        const n = document.createElement("div");
        return n.className = "hub-group", n.innerHTML = `<h4>${s.t} <small>${s.s}</small></h4><ul>${s.n.map(he).join("")}</ul>`, F.appendChild(n), n;
      }),
      f = 10,
      l = O.reduce((s, n) => s + n.offsetHeight, 0) + f * (O.length - 1);
    y = Math.max(W, Math.ceil(l) + 8);
    const u = (y - W) / 2,
      d = 548,
      A = 230 + u;
    a.style.height = `${y}px`, v.style.height = `${y}px`, v.setAttribute("viewBox", `0 0 ${J} ${y}`), V.style.top = `${130 + u}px`;
    const D = Math.max(0, (y - l) / 2),
      L = 12,
      G = (l - L * (t.length - 1)) / t.length,
      ue = 290;
    t.forEach((s, n) => {
      const x = D + n * (G + L),
        M = Math.round(x + G / 2),
        h = document.createElement("div");
      h.className = "hub-doc", h.style.top = `${x}px`, h.style.height = `${G}px`, h.innerHTML = `${oe(s)}<span class="dt"><b>${s}</b><small>${de[s][1]}</small></span>`, T.appendChild(h);
      const m = `M${ue} ${M} C 380 ${M}, 390 ${A}, ${d - 78} ${A}`;
      v.appendChild($("path", {
        d: m
      })), q(v, m, 2.8, (n * .55).toFixed(2), null, c);
    });
    let Y = D;
    O.forEach((s, n) => {
      s.style.top = `${Y}px`;
      const x = Math.round(Y + s.offsetHeight / 2);
      Y += s.offsetHeight + f;
      const M = s.offsetLeft,
        h = `M${d + 78} ${A} C ${M - 54} ${A}, ${M - 44} ${x}, ${M} ${x}`;
      v.appendChild($("path", {
        d: h
      })), q(v, h, 2.8, (1.4 + n * .55).toFixed(2), "out", c);
    }), N();
    const R = "ResizeObserver" in window ? new ResizeObserver(N) : null;
    R == null || R.observe(S), window.addEventListener("resize", N);
    const K = le(a, v),
      b = o.current;
    b.innerHTML = `<svg class="hub-lines hm-lines" aria-hidden="true"></svg><div class="hm-docs">${t.map(s => `<div class="hm-doc">${oe(s)}<b>${s.split(" ")[0]}</b></div>`).join("")}</div><div class="hm-orb"><div class="core-rings"><i></i><i></i><i></i></div><div class="core-in"><img class="core-logo" src="/home/img/logo-star-white.png" alt="" width="132" height="100"><b class="core-name">Star AI</b><span class="core-steps">Extract, understand, validate</span></div></div><div class="hm-outs">${ne.map(s => `<div class="hm-group"><h4>${s.t} <small>${s.s}</small></h4><ul>${s.n.slice().sort((n, x) => te(n) - te(x)).map(we).join("")}</ul></div>`).join("")}</div>`;
    const p = b.querySelector(".hm-lines");
    let ie = 0,
      se = 0;
    const Q = () => {
      const s = b.getBoundingClientRect(),
        n = Math.round(s.width),
        x = Math.round(s.height);
      if (!n || n === ie && x === se) return;
      ie = n, se = x, p.innerHTML = "", p.setAttribute("viewBox", `0 0 ${n} ${x}`), p.style.width = `${n}px`, p.style.height = `${x}px`;
      const M = P => {
          const j = P.getBoundingClientRect();
          return {
            x: j.left - s.left,
            y: j.top - s.top,
            w: j.width,
            h: j.height
          };
        },
        h = M(b.querySelector(".hm-orb .core-in")),
        m = Math.round(h.x + h.w / 2),
        U = Math.round(h.y),
        X = Math.round(h.y + h.h);
      b.querySelectorAll(".hm-doc").forEach((P, j) => {
        const g = M(P),
          k = Math.round(g.x + g.w / 2),
          I = Math.round(g.y + g.h + 4),
          H = (U - I) / 2,
          re = `M${k} ${I} C ${k} ${I + H}, ${m} ${U - H}, ${m} ${U}`;
        p.appendChild($("path", {
          d: re
        })), q(p, re, 2.2, (j * .45).toFixed(2), null, c);
      });
      let Z = X;
      b.querySelectorAll(".hm-group").forEach((P, j) => {
        const g = M(P),
          k = Math.round(g.y + g.h / 2),
          I = g.x + g.w / 2 < m,
          H = Math.round(I ? g.x + g.w : g.x);
        Z = Math.max(Z, k), p.appendChild($("path", {
          d: `M${m} ${k} L ${H} ${k}`
        })), I && p.appendChild($("circle", {
          cx: m,
          cy: k,
          r: 3.5,
          class: "node"
        })), q(p, `M${m} ${X} L ${m} ${k} L ${H} ${k}`, (2 + Math.floor(j / 2) * .6).toFixed(2), (1.2 + j * .5).toFixed(2), "out", c);
      }), p.insertBefore($("path", {
        d: `M${m} ${X} L ${m} ${Z}`
      }), p.firstChild);
    };
    Q();
    const E = "ResizeObserver" in window ? new ResizeObserver(Q) : null;
    E == null || E.observe(b), b.querySelectorAll("img").forEach(s => {
      s.complete || s.addEventListener("load", Q);
    });
    const _ = le(b, p);
    return () => {
      R == null || R.disconnect(), E == null || E.disconnect(), K == null || K.disconnect(), _ == null || _.disconnect(), window.removeEventListener("resize", N);
    };
  }, [c, t]), <div className="hub"><div className="scene-wrap hub-desktop" ref={i}><div className="stage hub-stage" ref={r} role="img" aria-label="Diagram: MTRs, COAs, invoices, insurance forms and transcripts flow into Star AI, which extracts, understands and validates them, then sends data to ERP, CRM, workflow and quality systems."><svg className="hub-lines" viewBox={`0 0 ${J} ${W}`} aria-hidden="true" /><div className="hub-docs" /><div className="hub-core"><div className="core-rings"><i /><i /><i /></div><div className="core-in"><img className="core-logo" src="/home/img/logo-star-white.png" alt="" width="132" height="100" loading="lazy" /><b className="core-name">Star AI</b><span className="core-steps">Extract, understand, validate</span></div></div><div className="hub-groups" /></div></div><div className="hub-mobile" ref={o} /></div>;
}
const w = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  },
  fe = [{
    name: "Steel and metals",
    doc: {
      title: "Mill test report",
      id: "Heat 24A8871",
      fields: [["Grade", "ASTM A572 Gr. 50"], ["Yield strength", "58.2 ksi"], ["Carbon", "0.21%"], ["Heat number", "24A8871"]],
      action: "Matched to PO 4417 and posted to inventory"
    },
    photo: "/home/img/photos/hero-coils.webp",
    colour: "#8a85f5",
    icon: <><circle cx="12" cy="12" r="8.5" {...w} /><circle cx="12" cy="12" r="5.2" {...w} /><circle cx="12" cy="12" r="2" {...w} /></>,
    text: "Mill certificates checked against ASTM and ASME, heat numbers traced to inventory, and metal invoices matched to purchase orders.",
    tags: ["MTRs and MTCs", "COAs", "Metal invoices", "Bills of lading", "Packing slips"],
    link: ["Explore steel and metals", "/industries/metal-service-centers"]
  }, {
    name: "Pharma and chemicals",
    doc: {
      title: "Certificate of analysis",
      id: "Lot PC-24-0917",
      fields: [["Assay", "99.8%"], ["Water (KF)", "0.2%"], ["Related substances", "0.08%"], ["Spec revision", "Rev. 7, current"]],
      action: "Batch cleared against your specification"
    },
    photo: "/home/img/photos/pharma-lab.webp",
    colour: "#2DD4BF",
    icon: <path d="M9.5 3h5M10.5 3v6l-5 8.6A2 2 0 007.2 21h9.6a2 2 0 001.7-3.4l-5-8.6V3M7.6 15h8.8" {...w} />,
    text: "Certificates of analysis checked against your specification, the pharmacopeial grade and the latest specification revision before a batch is released.",
    tags: ["COAs", "Specifications", "Supplier qualification", "Batch records"],
    link: ["Explore pharma and chemicals", "/industries/pharmaceutical-manufacturing"]
  }, {
    name: "Manufacturing",
    doc: {
      title: "Supplier certificate",
      id: "PO 7731",
      fields: [["Part number", "4471-B"], ["Material", "6061-T6"], ["Hardness", "95 HRB"], ["Drawing revision", "Rev. C"]],
      action: "Recorded in your QMS"
    },
    photo: "/home/img/photos/worker-tablet.webp",
    colour: "#F5A524",
    icon: <><circle cx="12" cy="12" r="3.2" {...w} /><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8" {...w} /></>,
    text: "Engineering documents, invoices, quality records and supplier data read and validated before they reach your ERP or QMS.",
    tags: ["Quality records", "Supplier certificates", "Invoices", "Drawings and RFQs"],
    link: ["Explore manufacturing", "/industries/steel-metal-manufacturing"]
  }, {
    name: "Construction",
    doc: {
      title: "Mill certificate",
      id: "Job 2207",
      fields: [["Grade", "ASTM A992"], ["Heat number", "73-1180"], ["Delivery ticket", "DT-5521"], ["Submittal", "S-014"]],
      action: "Filed against job 2207"
    },
    photo: "/home/img/photos/foundry.webp",
    colour: "#F97316",
    icon: <path d="M4 21V9l6-4v16M10 21h10V11l-5-3M4 21h17M14 13h2M14 16.5h2M6.5 12h1M6.5 15.5h1" {...w} />,
    text: "Mill certificates for structural steel, procurement documents and project paperwork checked and filed against each job.",
    tags: ["Mill certificates", "Delivery tickets", "Invoices", "Submittals"],
    link: ["Explore construction", "/industries/construction"]
  }, {
    name: "Healthcare",
    doc: {
      title: "Supplier invoice",
      id: "INV-30412",
      fields: [["Supplier", "Northfield Medical"], ["Amount", "$12,480.00"], ["Purchase order", "PO 8812, matched"], ["Contract rate", "Within terms"]],
      action: "Approved, with the audit trail kept"
    },
    photo: "/home/img/photos/qa-inspector.webp",
    colour: "#3cd7ff",
    icon: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M12 8.5v6M9 11.5h6" {...w} />,
    text: "Supplier invoices and compliance records processed with the audit trail that regulated operations need.",
    tags: ["Invoices", "Supplier contracts", "Compliance records"],
    link: ["How AP automation helps healthcare companies stay compliant", "/how-ap-automation-helps-healthcare-companies-ensure-regulatory-compliance/"]
  }, {
    name: "Financial services",
    doc: {
      title: "KYC file",
      id: "Applicant 0981",
      fields: [["ID document", "Passport"], ["Name match", "All documents"], ["Proof of address", "Bank statement"], ["Tax ID", "Verified"]],
      action: "Ready for onboarding review"
    },
    photo: "/home/img/photos/reviewing-forms.webp",
    colour: "#60A5FA",
    icon: <path d="M3 9.5L12 4l9 5.5M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20.5h18" {...w} />,
    text: "KYC documents, bank statements and lending files extracted and verified for audit-ready onboarding.",
    tags: ["Bank statements", "Passports and IDs", "Tax returns", "Balance sheets"],
    link: ["The role of IDP in audit-ready KYC", "/the-role-of-idp-in-audit-ready-kyc-processes/"]
  }, {
    name: "Education",
    doc: {
      title: "Transcript",
      id: "Student 20391",
      fields: [["Institution", "Accredited"], ["Cumulative GPA", "3.62"], ["Credits earned", "96"], ["Courses", "32 recorded"]],
      action: "Entered in your student system"
    },
    photo: "/home/img/photos/paper-stack.webp",
    colour: "#a9a4ff",
    icon: <path d="M2.5 9.5L12 5l9.5 4.5L12 14zM6.5 11.5v4.2c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2M21.5 9.5v5" {...w} />,
    text: "Transcripts and student records read and entered automatically, so registrars can spend their time on students.",
    tags: ["Transcripts", "Applications", "Student records"],
    link: ["How automation frees registrars for high-value work", "/how-intelligent-automation-frees-u-s-registrars-for-high-value-work/"]
  }];
function Ye({
  item: t
}) {
  const i = t.doc;
  return <div className="ip" style={{
    "--c": t.colour
  }}><div className="ip-bar"><span className="ip-dots"><i /><i /><i /></span><span className="ip-name"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8.5L19 7.5V21H6z M14.5 3v4.5H19" {...w} /></svg>{i.title}</span><span className="ip-id">{i.id}</span><span className="ip-ok"><Icon name="check" />Verified</span></div><div className="ip-body"><div className="ip-page" aria-hidden="true"><i className="ip-h" /><i className="ip-s" />{i.fields.map((r, o) => <span key={r[0]} style={{
          "--n": o
        }}><i /><i /></span>)}<i className="ip-l" /><i className="ip-l ip-l2" /></div><ul className="ip-fields">{i.fields.map(([r, o], c) => <li key={r} style={{
          "--n": c
        }}><span>{r}</span><b>{o}</b><em><Icon name="check" /></em></li>)}</ul></div><div className="ip-foot"><span className="ip-pulse" />{i.action}</div></div>;
}
const INDUSTRY_DOCS = Object.fromEntries(fe.map(t => [t.name, t.doc]));
function IndustriesSection({
  items: t = fe,
  heading: i,
  id: r = "industries"
}) {
  const o = useRef(null),
    c = useReducedMotion(),
    [S, a] = useState(0),
    [v, T] = useState(0),
    [F, V] = useState(false),
    y = useRef(null),
    N = (l, u) => {
      a(l);
      const d = o.current,
        A = d.children[l];
      if (u && A.focus({
        preventScroll: true
      }), d.scrollWidth > d.clientWidth + 1) {
        const D = d.getBoundingClientRect(),
          L = A.getBoundingClientRect();
        d.scrollTo({
          left: d.scrollLeft + (L.left - D.left) - (D.width - L.width) / 2,
          behavior: c ? "auto" : "smooth"
        });
      }
      if (clearTimeout(y.current), c) {
        T(l);
        return;
      }
      V(true), y.current = setTimeout(() => {
        T(l), V(false);
      }, 220);
    },
    O = (l, u) => {
      const d = {
        ArrowRight: 1,
        ArrowDown: 1,
        ArrowLeft: -1,
        ArrowUp: -1
      }[l.key];
      d && (l.preventDefault(), N((u + d + t.length) % t.length, true));
    },
    f = t[v];
  return <section className="sec ind-sec" id={r}><div className="wrap"><h2 className="statement">{i ? i[0] : "One automation engine."}{" "}<span>{i ? i[1] : "Many industries, each with its own documents and rules."}</span></h2><div className="ind"><div className="ind-rail"><p className="ind-k"><b>{t.length}</b> industries we serve</p><div className="ind-list" role="tablist" aria-label="Industries" aria-orientation="vertical" ref={o}>{t.map((l, u) => <button key={l.name} type="button" role="tab" id={`hp-ind-tab-${u}`} aria-selected={u === S} aria-controls="hp-ind-panel" tabIndex={u === S ? 0 : -1} onClick={() => N(u)} onKeyDown={d => O(d, u)}><span className="ind-ic" style={{
                "--c": l.colour
              }}><svg viewBox="0 0 24 24" aria-hidden="true">{l.icon}</svg></span><span className="ind-name"><b>{l.name}</b><small>{l.tags.slice(0, 3).join(" · ")}</small></span><Icon name="arr" className="ind-go" /></button>)}</div></div><div className={`ind-panel${F ? " swap" : ""}`} id="hp-ind-panel" role="tabpanel" aria-labelledby={`hp-ind-tab-${v}`}><div className="ind-visual"><img src={f.photo} alt="" loading="lazy" decoding="async" /><div className="ind-docs"><Ye item={f} /></div></div><div className="ind-text"><h3 className="ind-title">{f.name}</h3><p className="ind-desc">{f.text}</p><ul className="ind-tags">{f.tags.map(l => <li key={l}>{l}</li>)}</ul>{f.link[1].startsWith("/") ? <Link className="ind-page" to={f.link[1]}>{f.link[0]}<Icon name="arr" /></Link> : <a className="link ind-link" href={f.link[1]}>{f.link[0]}<Icon name="arr" /></a>}</div></div></div></div></section>;
}
export { DocTypes, IndustriesSection, INDUSTRY_DOCS };
