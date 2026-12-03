// Ported from the live site (starsoftware.co), chunk enhanceArticle-Cg8ridTT.js.
import { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { buildRoller } from './RollingNumber';
import * as ReactDOM from 'react-dom';

const Q = {
    ap: {
      title: "Invoice and AP automation",
      description: "Header fields and every line item from any invoice layout, matched to the PO and GRN, with only the exceptions left for your team."
    },
    ar: {
      title: "AR and remittance automation",
      description: "Remittances, payment advices and credit documents read and matched to open invoices, so cash posts the same day."
    },
    coa: {
      title: "CoA extraction and validation",
      description: "Every test result on a Certificate of Analysis read and checked against your specs, with out-of-range values flagged before release."
    },
    mtr: {
      title: "MTR extraction and validation",
      description: "Heat numbers, chemistry and mechanical results pulled from any mill format and checked against ASTM and ASME limits."
    },
    qa: {
      title: "Quality document automation",
      description: "Inspection reports and quality records read, verified and filed, with discrepancies caught before shipment."
    },
    transcript: {
      title: "Transcript processing",
      description: "Courses, grades and credits read from any institution’s transcript and mapped to your equivalency rules."
    }
  },
  J = {
    title: "Document automation",
    description: "Extraction, validation and workflow automation for the documents your teams still key in by hand."
  },
  DEMO_ANCHOR = "/#demo";
function categoryInfo(t) {
  return Q[t] || J;
}
const ee = "h2",
  te = 120;
function ne(t) {
  return t.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "section";
}
function se(t) {
  const e = new Set();
  return [...t.querySelectorAll(ee)].map(n => {
    const o = n.textContent.trim();
    if (!o) return null;
    if (!n.id) {
      const s = ne(o);
      let l = s;
      for (let i = 2; e.has(l) || document.getElementById(l); i += 1) l = `${s}-${i}`;
      n.id = l;
    }
    return n.hasAttribute("tabindex") || n.setAttribute("tabindex", "-1"), e.add(n.id), {
      id: n.id,
      text: o
    };
  }).filter(Boolean);
}
function oe(t, e) {
  return t.length === e.length && t.every((n, o) => n.id === e[o].id && n.text === e[o].text);
}
function useHeadings(t, e) {
  const [n, o] = useState([]);
  return useEffect(() => {
    const s = t.current;
    if (!s) {
      o([]);
      return;
    }
    let l = !!window.location.hash;
    const i = () => {
      const a = se(s);
      if (o(c => oe(c, a) ? c : a), l) {
        const c = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        c && s.contains(c) && (l = false, c.scrollIntoView({
          block: "start"
        }));
      }
    };
    i();
    const r = new MutationObserver(i);
    return r.observe(s, {
      childList: true,
      subtree: true,
      characterData: true
    }), () => r.disconnect();
  }, [t, e]), n;
}
function _(t) {
  const [e, n] = useState(null),
    o = useRef(null),
    s = useCallback(() => {
      var a;
      const r = o.current;
      r && (o.current = null, clearTimeout(r.timer), (a = document.getElementById(r.id)) == null || a.focus({
        preventScroll: true
      }));
    }, []),
    l = useCallback(r => {
      const a = o.current;
      a && (clearTimeout(a.timer), a.timer = setTimeout(s, r));
    }, [s]);
  useEffect(() => {
    if (t.length === 0) return;
    let r = 0;
    const a = () => {
        r = 0;
        const m = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        let f = t[0].id;
        for (const {
          id: h
        } of t) {
          const b = document.getElementById(h);
          b && b.getBoundingClientRect().top <= te && (f = h);
        }
        if (m) {
          const h = document.getElementById(t[t.length - 1].id);
          h && h.getBoundingClientRect().top < window.innerHeight && (f = h.id);
        }
        n(f);
      },
      c = () => {
        r || (r = requestAnimationFrame(a));
      },
      u = () => {
        o.current ? l(150) : c();
      };
    return a(), window.addEventListener("scroll", u, {
      passive: true
    }), window.addEventListener("scrollend", s), window.addEventListener("resize", c), () => {
      window.removeEventListener("scroll", u), window.removeEventListener("scrollend", s), window.removeEventListener("resize", c), r && cancelAnimationFrame(r);
    };
  }, [t, l, s]), useEffect(() => () => {
    var r;
    return clearTimeout((r = o.current) == null ? void 0 : r.timer);
  }, []);
  const i = useCallback((r, a) => {
    var m;
    const c = document.getElementById(a);
    if (!c) return;
    r.preventDefault(), clearTimeout((m = o.current) == null ? void 0 : m.timer), o.current = {
      id: a,
      timer: 0
    }, l(300), n(a);
    const u = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    c.scrollIntoView({
      behavior: u ? "auto" : "smooth",
      block: "start"
    }), window.history.replaceState(window.history.state, "", `#${a}`);
  }, [l]);
  return [e, i];
}
function B({
  headings: t,
  activeId: e,
  onJump: n
}) {
  return <ol className="rh-toc-list">{t.map(({
      id: o,
      text: s
    }) => <li key={o} className={`rh-toc-item${o === e ? " rh-toc-item--active" : ""}`}><a href={`#${o}`} className="rh-toc-link" aria-current={o === e ? "location" : void 0} onClick={l => n(l, o)}>{s}</a></li>)}</ol>;
}
function ArticleAside({
  headings: t,
  category: e
}) {
  const [n, o] = _(t),
    s = categoryInfo(e),
    l = s.title.lastIndexOf(" ") + 1,
    i = s.title.slice(0, l),
    r = s.title.slice(l);
  return <aside className="rh-article-aside"><div className="rh-article-aside-inner">{t.length > 1 && <nav className="rh-toc" aria-labelledby="rh-toc-title"><p id="rh-toc-title" className="rh-toc-title">On this page</p><B headings={t} activeId={n} onJump={o} /></nav>}<a className="rh-promo" href={DEMO_ANCHOR}><span className="rh-promo-kicker">Star Software for this</span><span className="rh-promo-title">{i}<span className="rh-promo-title-end">{r}<ArrowRight size={18} aria-hidden="true" /></span></span><span className="rh-promo-desc">{s.description}</span></a></div></aside>;
}
function ArticleToc({
  headings: t
}) {
  const [e, n] = _(t),
    [o, s] = useState(false);
  return t.length < 2 ? null : <nav className="rh-toc-inline" aria-labelledby="rh-toc-inline-title"><button type="button" id="rh-toc-inline-title" className="rh-toc-inline-toggle" aria-expanded={o} aria-controls="rh-toc-inline-list" onClick={() => s(l => !l)}><span className="rh-toc-title">On this page</span><ChevronDown size={18} aria-hidden="true" className="rh-toc-inline-chevron" /></button><div id="rh-toc-inline-list" hidden={!o}><B headings={t} activeId={e} onJump={(l, i) => {
        ReactDOM.flushSync(() => s(false)), n(l, i);
      }} /></div></nav>;
}
const j = 3,
  $ = 2,
  M = "(?:[~≈]\\s?)?(?:\\$\\s?\\d[\\d,]*(?:\\.\\d+)?(?:\\s?(?:[–-]|to)\\s?\\$\\s?\\d[\\d,]*(?:\\.\\d+)?)?\\s?(?:million|billion|[kmb]\\b)?\\+?|\\d[\\d,]*(?:\\.\\d+)?(?:%?\\s?[–-]\\s?\\d[\\d,]*(?:\\.\\d+)?|%?\\s+to\\s+\\d[\\d,]*(?:\\.\\d+)?(?=\\s?(?:%|percent\\b|x\\b|×|\\+?\\s?(?:hours?|hrs?|days?|weeks?|minutes?|mins?|months?|years?|seconds?)\\b)))?\\s?(?:%|percent\\b|x\\b|×|\\+?\\s?(?:hours?|hrs?|days?|weeks?|minutes?|mins?|months?|years?|seconds?)\\b))",
  le = new RegExp(M, "gi"),
  re = new RegExp(`=\\s*(${M})`, "gi"),
  ie = /\s+(?:by|of|to|at|in|for|from|with|on|nearly|about|around|over|under|than|more|less|only|just|up|almost|approximately|approx|roughly|some|the|a|an|is|are|was|were|be|been|as|much|many|reportedly|average|estimated|staggering|whopping|impressive|remarkable)$/i,
  ae = /^(?:by|of|to|at|in|for|from|with|on|than)$/i,
  ce = /[\s~≈=“"‘'(\[{\-–—:/&+#*]+$/,
  ue = /^(?:of|per|in|on|faster|fewer|less|more|lower|higher|reduction|increase|decrease|savings?|cut|drop|growth)\b/i,
  de = /^(?:to|and|or|but|nor|than|vs)\b/i,
  me = /\b(?:and|or|nor|but|that|which|who|whom|whose|where|when|if|because|while|whether|than|like|including|such as|vs)$/i,
  he = /^(?:a|an|the|and|or|but|nor|so|yet|as|at|by|for|from|in|into|of|off|on|onto|out|over|per|to|up|upon|with|within|without|than|that|this|these|those|which|who|whom|whose|what|when|where|while|why|how|is|are|was|were|be|been|being|has|have|had|do|does|did|can|could|will|would|shall|should|may|might|must|it|its|they|their|them|we|our|you|your|he|she|his|her|i|my|me|us|if|because|since|until|after|before|during|across|between|among|through|via|vs)\b/i,
  fe = /^(?:what|how|why|when|where|which|who|does|do|did|is|are|can|could|would|will|should)\b/i,
  D = /^(real[- ]world example|example|case in point|key takeaways?|takeaway|note|tip|pro tip|did you know\??|quick fact|in practice|bottom line|risks? if (?:missed|mishandled|ignored|skipped)|why it matters|important|warning|caution|the result|result|outcome|impact)$/i,
  pe = /\b(must|ensure|scrutini[sz]e|checklist|require|requires|key steps|steps to|best practices|tips|with automation|how to)\b/i,
  ge = /\b(enables?|provides?|helps?|ensures?|allows?|will|delivers?|improves?|benefits?)\b/i,
  be = /^(final thoughts|conclusion|in conclusion|the bottom line|in summary|summary|key takeaways?)\b/i,
  xe = [[/best practices?/i, "Best practices"], [/key takeaways?/i, "Key takeaways"], [/benefits?/i, "Key benefits"], [/advantages?/i, "Key advantages"]],
  ye = /frequently asked questions|\bfaqs?\b/i,
  A = /^\s*(?:(\d{1,2})\s*[.):]\s+|(\d)️?⃣\s*|(🔟)\s*)/u,
  Ne = 45,
  we = 5,
  Ee = /^(best (?:fit|for)|ideal for|who it'?s for|good for|impact|business impact|outcome|results?|the result|bottom line|verdict|key takeaway)$/i,
  Ce = /\s*(?:→|->|⟶|➝|➔|⇒)\s*/,
  H = /\bstar\s?software\b/i,
  Se = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  g = t => t.split(/\s+/).filter(Boolean);
function d(t) {
  return t.replace(/\s+/g, " ").trim();
}
function ve(t) {
  return d(t).split(new RegExp('(?<=[a-z0-9)”"%][.!?])\\s+(?=[A-Z“"])'));
}
const Ae = /^(?:BR|P|DIV|LI|UL|OL|DL|DT|DD|H[1-6]|BLOCKQUOTE|FIGURE|FIGCAPTION|TABLE|TR|TD|TH)$/,
  Le = ".rh-feature-title, .rh-step-t, .rh-item-title, .rh-callout-label, .rh-flow-label";
function Te(t) {
  let e = "";
  const n = o => {
    for (const s of o.childNodes) {
      if (s.nodeType === 3 && (e += s.textContent), s.nodeType !== 1) continue;
      const l = Ae.test(s.tagName) || s.matches(Le);
      l && (e += `
`), n(s), l && (e += `
`);
    }
  };
  return n(t), e.split(`
`).map(d).filter(Boolean);
}
function Ie(t) {
  return t.filter(e => /^[^:]{2,40}:\s*[~≈$]?\d/.test(e)).length >= 3;
}
function P(t) {
  return d(t).replace(/^([~≈])\s+/, "$1").replace(/\s?percent\b/i, "%").replace(/%?\s*(?:[–-]|\bto\b)\s*(?=[$\d])/, "–");
}
const $e = t => g(t).filter(e => /[a-z]/i.test(e)).length;
function q(t) {
  return $e(t) >= 2 && !de.test(t) && !me.test(t);
}
function qe(t, e) {
  const n = e.index,
    o = n + e[0].length,
    s = t.slice(0, n);
  if (/\bfrom\b(?:\s+\S+){0,3}\s*$/i.test(s) || /\bfrom\b.*\d.*\bto\b(?:\s+\S+){0,2}\s*$/i.test(s)) return null;
  const l = t.slice(o).replace(/^\s*[”"’')\]]+/, ""),
    i = /^\s*(?:and|but|while)\s/i.test(l),
    r = l.split(/[,;:—()]|\.(?=\s+[A-Z“"]|\s*$)|\s(?:but|while|whereas)\s/)[0].trim().replace(/[.?!…\s]+$/, ""),
    a = s.match(/^\s*([A-Z][^:]{2,60}):\s*$/);
  if (a) {
    const y = /^per\s+\S+(?:\s+\S+)?$/i.test(r) ? ` ${r}` : "";
    return `${a[1]}${y}`;
  }
  let c = s.split(/[,;:—–()]/).pop().trim().replace(/^(?:and|but|so|while|with|yet)\s+/i, ""),
    u = false;
  for (let y = null; y !== c;) {
    y = c, c = c.replace(ce, "");
    const C = c.match(ie);
    C && (ae.test(C[0].trim()) && (u = true), c = c.slice(0, C.index));
  }
  const m = /\?\s*$/.test(t),
    f = !i && q(r),
    h = !m && q(c) && !fe.test(c) && !/\b[a-z]+ing$/.test(c),
    b = f && ue.test(r) && g(r).length >= 3 && r || !m && f && !u && /^[a-z]/.test(r) && !he.test(r) && !/^[a-z]+ly\b/.test(r) && g(r).length >= 3 && r || h && c || !m && f && g(r).length >= 3 && r || null;
  return !b || g(b).length > 16 ? null : b;
}
function Oe(t, e, n) {
  const o = t.createElement("div");
  if (o.className = "rh-stats", n) {
    const s = t.createElement("p");
    s.className = "rh-stats-caption", s.textContent = n, o.append(s);
  }
  for (const {
    value: s,
    label: l
  } of e) {
    const i = t.createElement("div");
    i.className = "rh-stat";
    const r = t.createElement("p");
    r.className = s.length > 6 ? "rh-stat-value rh-stat-value--long" : "rh-stat-value", r.append(buildRoller(t, s));
    const a = t.createElement("p");
    a.className = "rh-stat-label", a.textContent = l, i.append(r, a), o.append(i);
  }
  return o;
}
function N(t, e) {
  const n = t.createElement("div");
  if (n.className = "rh-callout", e) {
    const o = t.createElement("p");
    o.className = "rh-callout-label", o.textContent = e, n.append(o);
  }
  return n;
}
function L(t) {
  return t.tagName === "UL" && t.classList.add("rh-checklist"), t;
}
function Re(t) {
  for (const e of [...t.body.querySelectorAll("p")]) {
    if (e.closest(".rh-item, .rh-facts, .rh-steps")) continue;
    const n = e.firstElementChild;
    if (!n || n.tagName !== "STRONG" || e.firstChild !== n) continue;
    const o = d(n.textContent).replace(/:$/, "");
    if (!D.test(o)) continue;
    if (!d(e.textContent.slice(n.textContent.length)).replace(/^:/, "")) {
      const l = e.nextElementSibling;
      if (l && /^(UL|OL)$/.test(l.tagName) && !l.className) {
        const i = N(t, o);
        e.replaceWith(i), i.append(L(l));
      }
      continue;
    }
    for (n.remove(); e.firstChild && (e.firstChild.nodeName === "BR" || !d(e.firstChild.textContent || "").replace(/^:/, ""));) e.firstChild.remove();
    if (e.firstChild && e.firstChild.nodeType === 3 && (e.firstChild.textContent = e.firstChild.textContent.replace(/^\s*:\s*/, "")), !d(e.textContent)) continue;
    const s = N(t, o);
    e.replaceWith(s), s.append(e);
  }
}
function ke(t) {
  for (const e of [...t.body.querySelectorAll("p")]) {
    const n = e.nextElementSibling;
    if (!n || !/^(UL|OL)$/.test(n.tagName) || e.closest(".rh-callout, table, details, .rh-item, .rh-facts, .rh-steps") || e.className) continue;
    const o = d(e.textContent),
      s = o.replace(/:$/, ""),
      l = e.querySelector("strong"),
      i = l && d(l.textContent).replace(/:$/, "") === s,
      r = i && g(s).length <= 8 && (/:$/.test(o) || pe.test(s)),
      a = !i && /:$/.test(o) && g(o).length <= 25 && ge.test(o);
    if (!r && !a) continue;
    const c = g(s).length <= 6 && r,
      u = N(t, c ? s : null);
    e.replaceWith(u), c || (e.classList.add("rh-callout-lead"), u.append(e)), u.append(L(n));
  }
}
function _e(t) {
  for (const e of [...t.body.querySelectorAll("h3, h4")]) {
    const n = d(e.textContent);
    if (!be.test(n)) continue;
    const o = N(t, n);
    let s = e.nextElementSibling;
    for (; s && !/^H[1-4]$/.test(s.tagName);) {
      const l = s.nextElementSibling;
      o.append(s), s = l;
    }
    o.children.length > 1 && e.replaceWith(o);
  }
}
function Be(t, e) {
  const n = xe.find(([l]) => l.test(e));
  if (!n) return;
  const o = [...t.body.children].find(l => /^(UL|OL)$/.test(l.tagName));
  if (!o || o.closest(".rh-callout")) return;
  const s = N(t, n[1]);
  o.replaceWith(s), s.append(L(o));
}
function je(t) {
  const e = [...t.body.querySelectorAll("h3, h4")];
  for (const n of e) {
    const o = t.createElement("details");
    o.className = "rh-faq";
    const s = t.createElement("summary");
    s.textContent = d(n.textContent);
    const l = t.createElement("div");
    l.className = "rh-faq-answer";
    let i = n.nextElementSibling;
    for (; i && !/^H[1-4]$/.test(i.tagName);) {
      const r = i.nextElementSibling;
      l.append(i), i = r;
    }
    o.append(s, l), n.replaceWith(o);
  }
}
function Me(t) {
  for (const e of t.body.querySelectorAll("ul, ol")) {
    if (e.closest(".rh-callout, table, details") || e.classList.length) continue;
    const n = [...e.children].filter(i => i.tagName === "LI");
    if (n.length < 3 || !n.every(i => {
      const r = [...i.childNodes].find(a => a.nodeType === 1 || d(a.textContent || ""));
      return r && r.nodeName === "STRONG" && g(d(r.textContent)).length <= 10;
    })) continue;
    const s = n.map(i => {
        const r = i.querySelector("strong"),
          a = r.nextSibling,
          c = /[:–—-]\s*$/.test(r.textContent),
          u = a && a.nodeType === 3 && /^\s*[:–—-]/.test(a.textContent);
        return c || u ? {
          strong: r,
          next: u ? a : null
        } : null;
      }),
      l = e.tagName === "UL" && n.length <= 6 && !e.closest(".rh-item") && s.every(Boolean) && n.every(i => g(d(i.textContent)).length <= 32);
    e.classList.add(l ? "rh-cards" : "rh-feature-list"), n.forEach((i, r) => {
      const a = s[r];
      if (!a) return;
      const {
        strong: c,
        next: u
      } = a;
      c.classList.add("rh-feature-title"), c.textContent = c.textContent.replace(/\s*[:–—-]\s*$/, ""), u && (u.textContent = u.textContent.replace(/^\s*[:–—-]\s*/, ""));
      const m = c.nextSibling;
      if (m && !(m.nodeType === 3 && /^\s/.test(m.textContent)) && c.after(" "), l) {
        const f = t.createElement("span");
        f.className = "rh-cards-ic", f.innerHTML = Se, i.prepend(f);
      }
    });
  }
}
function De(t) {
  for (const e of t.body.querySelectorAll("p")) {
    if (e.closest(".rh-callout, table, details, li") || e.className || e.querySelector("img")) continue;
    const n = d(e.textContent),
      o = g(n).length,
      s = e.previousElementSibling,
      l = /\?$/.test(n) && o <= 22 && s && /:$/.test(d(s.textContent)),
      i = /^[“"]/.test(n) && /[”"]$/.test(n) && o <= 40;
    (l || i) && e.classList.add("rh-pullquote");
  }
}
const E = t => String(t).padStart(2, "0");
function w(t) {
  return [...t].find(e => e.nodeType === 1 || d(e.textContent || ""));
}
function S(t) {
  for (;;) {
    const e = t.firstChild;
    if (!e) return;
    if (e.nodeName === "BR" || e.nodeType === 3 && !d(e.textContent)) {
      e.remove();
      continue;
    }
    if (e.nodeType === 3 && (e.textContent = e.textContent.replace(/^\s*[:：–—-]?\s*/, ""), !e.textContent)) {
      e.remove();
      continue;
    }
    return;
  }
}
function T(t) {
  const e = w(t);
  if (!e || e.nodeType !== 1 || !/^(STRONG|B)$/.test(e.tagName)) return null;
  const n = d(e.textContent),
    o = n.replace(/\s*[:：]\s*$/, "");
  if (!o || g(o).length > we || /[.?!]$/.test(o)) return null;
  const s = [...t],
    l = d(s.slice(s.indexOf(e) + 1).map(r => r.textContent || "").join(" "));
  return !(/[:：]$/.test(n) || /^[:：–—-]/.test(l)) && l ? null : {
    label: o,
    strong: e,
    empty: !l.replace(/^[:：–—-]\s*/, "")
  };
}
function He(t, e) {
  if (e.tagName !== "P" || e.className) return null;
  const n = [[]];
  for (const a of [...e.childNodes]) a.nodeName === "BR" ? n.push([]) : n[n.length - 1].push(a);
  const o = n.filter(a => a.some(c => d(c.textContent || ""))),
    s = o.map(T);
  if (!s[0]) return null;
  const l = (a, c) => {
    const u = t.createElement("dd");
    return u.append(...a.filter(m => m !== c).map(m => m.cloneNode(true))), S(u), u;
  };
  if (o.length >= 2 && s.every(a => a && !a.empty)) return o.map((a, c) => ({
    label: s[c].label,
    value: l(a, s[c].strong)
  }));
  const i = l([...e.childNodes], s[0].strong),
    r = d(i.textContent) || i.querySelector("img");
  return [{
    label: s[0].label,
    value: r ? i : null
  }];
}
function Pe(t, e, n) {
  const o = t.createElement("div");
  o.className = "rh-fact";
  const s = t.createElement("dt");
  return s.textContent = e, o.append(s, n), o;
}
function F(t, e, n) {
  const o = l => {
    if (l.facts.length < n) return;
    const i = t.createElement("dl");
    i.className = "rh-facts", l.first.before(i);
    for (const {
      label: r,
      value: a
    } of l.facts) i.append(Pe(t, r, a));
    l.used.forEach(r => r.remove());
  };
  let s = null;
  for (const l of [...e.children]) {
    if (s && s.used.includes(l)) continue;
    const i = l.tagName === "P" ? He(t, l) : null;
    let r = null;
    if (i) {
      const [a] = i;
      if (i.length === 1 && !a.value) {
        const c = l.nextElementSibling;
        if (c && /^(UL|OL)$/.test(c.tagName) && !c.className) {
          const u = t.createElement("dd");
          u.append(c.cloneNode(true)), r = {
            facts: [{
              label: a.label,
              value: u
            }],
            used: [l, c]
          };
        }
      } else r = {
        facts: i,
        used: [l]
      };
    }
    r ? (s || (s = {
      first: l,
      facts: [],
      used: []
    }), s.facts.push(...r.facts), s.used.push(...r.used)) : s && (o(s), s = null);
  }
  s && o(s);
}
const O = t => /^H[3-5]$/.test(t.tagName) && A.test(t.textContent) && I(t);
function I(t) {
  return d(t.textContent).replace(A, "").replace(/^[:.\-–—\s]+/, "").trim();
}
function G(t) {
  const e = d(t.textContent).match(A);
  return e[1] || e[2] || (e[3] ? "10" : "");
}
function Fe(t) {
  const e = [];
  let n = t.firstElementChild;
  for (; n;) {
    if (!O(n)) {
      n = n.nextElementSibling;
      continue;
    }
    const o = n.tagName,
      s = Number(o[1]),
      l = [];
    let i = n;
    for (; i && i.tagName === o && O(i);) {
      const r = [];
      let a = i.nextElementSibling;
      for (; a && !(/^H[1-6]$/.test(a.tagName) && Number(a.tagName[1]) <= s);) r.push(a), a = a.nextElementSibling;
      l.push({
        heading: i,
        nodes: r
      }), i = a;
    }
    l.length >= 2 && e.push(l), n = i;
  }
  return e;
}
function Ge(t, e) {
  const n = t.createElement("ol");
  n.className = "rh-steps", e.forEach(({
    heading: o,
    nodes: s
  }, l) => {
    const i = t.createElement("li");
    i.dataset.n = E(G(o) || l + 1);
    const r = t.createElement(o.tagName.toLowerCase());
    if (r.className = "rh-step-t", r.textContent = I(o), i.append(r), s.length) {
      const a = t.createElement("div");
      a.className = "rh-step-b", a.append(...s), i.append(a);
    }
    n.append(i);
  }), e[0].heading.before(n), e.forEach(({
    heading: o
  }) => o.remove());
}
function Ue(t, {
  heading: e,
  nodes: n
}) {
  if (!n.some(h => {
    var b;
    return d(h.textContent) || ((b = h.querySelector) == null ? void 0 : b.call(h, "img"));
  })) return;
  const o = I(e),
    s = t.createElement("article");
  s.className = "rh-item";
  const l = H.test(o);
  l && s.classList.add("rh-item--ours");
  const i = t.createElement("header");
  i.className = "rh-item-head";
  const r = t.createElement("span");
  r.className = "rh-item-n", r.textContent = E(G(e));
  const a = t.createElement(e.tagName.toLowerCase());
  if (a.className = "rh-item-title", a.textContent = o, i.append(r, a), l) {
    const h = t.createElement("span");
    h.className = "rh-badge", h.textContent = "Our product", i.append(h);
  }
  const c = t.createElement("div");
  c.className = "rh-item-body", c.append(...n), s.append(i, c), e.replaceWith(s), F(t, c, 1);
  const u = c.firstElementChild;
  u && u.tagName === "P" && !u.className && u.classList.add("rh-item-over");
  const m = c.lastElementChild,
    f = m && m.classList.contains("rh-facts") ? m.lastElementChild : null;
  if (f && Ee.test(d(f.firstElementChild.textContent))) {
    const h = t.createElement("div");
    h.className = "rh-item-foot";
    const b = t.createElement("span");
    b.className = "rh-item-foot-label", b.textContent = f.firstElementChild.textContent;
    const y = t.createElement("div");
    y.className = "rh-item-foot-value", y.append(...f.lastElementChild.childNodes), h.append(b, y), f.remove(), m.children.length || m.remove(), s.append(h);
  }
  !c.children.length && !d(c.textContent) && c.remove();
}
function We(t) {
  for (const e of Fe(t.body)) e.every(({
    nodes: o
  }) => o.length <= 2 && o.every(s => s.tagName === "P" && !T(s.childNodes)) && g(d(o.map(s => s.textContent).join(" "))).length <= Ne) ? Ge(t, e) : e.forEach(o => Ue(t, o));
}
function ze(t) {
  for (const e of [...t.body.querySelectorAll("ol")]) {
    if (e.className || e.closest("table, details, .rh-callout, .rh-item")) continue;
    const n = [...e.children].filter(i => i.tagName === "LI");
    if (n.length < 3 || n.length > 12) continue;
    const o = i => {
        const r = w(i.childNodes),
          a = r && r.nodeType === 1 && r.tagName === "P" ? r : i,
          c = w(a.childNodes);
        return c && c.nodeType === 1 && /^(STRONG|B)$/.test(c.tagName) && g(d(c.textContent)).length <= 10 ? {
          holder: a,
          lead: c
        } : null;
      },
      s = n.map(o);
    if (!s.every(Boolean)) continue;
    const l = Number(e.getAttribute("start")) || 1;
    e.className = "rh-steps", n.forEach((i, r) => {
      const {
        holder: a,
        lead: c
      } = s[r];
      i.dataset.n = E(l + r);
      const u = t.createElement("p");
      u.className = "rh-step-t", u.textContent = d(c.textContent).replace(/\s*[:：–—-]\s*$/, ""), c.remove(), S(a), a !== i && !d(a.textContent) && !a.querySelector("img") && a.remove();
      const m = t.createElement("div");
      m.className = "rh-step-b", m.append(...i.childNodes), S(m), i.append(u), (d(m.textContent) || m.querySelector("img")) && i.append(m);
    });
  }
}
function Ke(t) {
  for (const e of [...t.body.querySelectorAll("p")]) {
    if (e.closest("table, details, li")) continue;
    const n = d(e.textContent).split(Ce).map(o => o.replace(/^[“"'](.*)[”"']$/, "$1").trim());
    n.length < 3 || n.length > 9 || n.some(o => !o || g(o).length > 7) || e.replaceWith(k(t, n, e.previousElementSibling));
  }
  for (const e of [...t.body.querySelectorAll("p")]) {
    if (!e.isConnected || !v(e) || e.closest("table, details, li")) continue;
    const n = e.previousElementSibling;
    if (!R(n)) continue;
    const o = [n],
      s = [];
    let l = e;
    for (; v(l) && R(l.nextElementSibling);) s.push(l), o.push(l.nextElementSibling), l = l.nextElementSibling.nextElementSibling;
    const i = o.map(r => d(r.textContent));
    if (!(i.length < 3 || i.length > 9 || i.some(r => g(r).length > 7))) {
      n.before(k(t, i, n.previousElementSibling));
      for (const r of [...o, ...s]) r.remove();
    }
  }
}
const v = t => !!t && t.tagName === "P" && /^[↓⬇⇓↡]$/u.test(d(t.textContent)),
  R = t => !!t && t.tagName === "P" && !t.className && !v(t) && !t.querySelector("img") && !!d(t.textContent);
function k(t, e, n) {
  const o = t.createElement("figure");
  o.className = "rh-flow";
  const s = n && n.tagName === "P" ? T(n.childNodes) : null;
  if (s && s.empty) {
    const i = t.createElement("p");
    i.className = "rh-flow-label", i.textContent = s.label, o.append(i), n.remove();
  }
  const l = t.createElement("ol");
  return l.className = "rh-flow-steps", e.forEach((i, r) => {
    const a = t.createElement("li"),
      c = t.createElement("span");
    c.className = "rh-flow-n", c.textContent = E(r + 1);
    const u = t.createElement("span");
    u.className = "rh-flow-t", u.textContent = i, a.append(c, " ", u), l.append(a);
  }), o.append(l), o;
}
function Ve(t) {
  for (const e of [...t.body.querySelectorAll("table")]) {
    if (e.closest(".rh-table")) continue;
    const n = [...e.querySelectorAll("tr")],
      o = Math.max(0, ...n.map(r => r.children.length)),
      s = n[0];
    if (s && s.children.length === 1 && o > 1 && d(s.textContent)) {
      const r = t.createElement("caption");
      r.textContent = d(s.textContent), s.remove(), e.prepend(r);
    }
    for (const r of [...e.querySelectorAll("tr")]) !d(r.textContent) && !r.querySelector("img") && r.remove();
    if (!e.querySelector("thead")) {
      const r = e.querySelector("tr"),
        a = r ? [...r.children] : [],
        c = m => [...m.querySelectorAll("strong, b")].map(h => h.textContent).join("").replace(/\s/g, "").length >= m.textContent.replace(/\s/g, "").length * .6;
      if (a.filter(m => d(m.textContent)).length >= 2 && e.querySelectorAll("tr").length >= 2 && a.every(m => m.tagName === "TH" || !d(m.textContent) || c(m))) {
        const m = t.createElement("thead");
        for (const f of a) {
          if (f.tagName === "TH") continue;
          const h = t.createElement("th");
          h.innerHTML = f.innerHTML, f.replaceWith(h);
        }
        m.append(r), e.prepend(m);
      }
    }
    const l = [...e.querySelectorAll("tbody tr")];
    if (l.length >= 2) for (const r of l) {
      const a = r.firstElementChild;
      if (!a || !H.test(d(a.textContent))) continue;
      r.classList.add("rh-row-ours");
      const c = t.createElement("span");
      c.className = "rh-badge", c.textContent = "Our product", a.append(c);
    }
    const i = t.createElement("div");
    i.className = "rh-table", e.replaceWith(i), i.append(e);
  }
}
function Xe(t) {
  for (const e of [...t.body.querySelectorAll("ul, ol")]) {
    if (!e.isConnected || e.className) continue;
    let n = e.nextElementSibling;
    for (; n && n.tagName === e.tagName && !n.className && e.nextSibling && Qe(e, n);) e.append(...n.children), n.remove(), n = e.nextElementSibling;
  }
}
function Qe(t, e) {
  for (let n = t.nextSibling; n && n !== e; n = n.nextSibling) if (n.nodeType === 1 || n.nodeType === 3 && n.textContent.trim()) return false;
  return true;
}
function Je(t) {
  const e = /^\s*[•●▪◦‣]\s*/;
  let n = null;
  for (const o of [...t.body.children]) {
    if (o.tagName !== "P" || !e.test(o.textContent)) {
      n = null;
      continue;
    }
    const s = t.createElement("li");
    s.append(...o.childNodes);
    const l = [...s.childNodes].find(i => i.nodeType === 3 && i.textContent.trim());
    l && (l.textContent = l.textContent.replace(e, "")), n || (n = t.createElement("ul"), o.before(n)), n.append(s), o.remove();
  }
}
function Ze(t) {
  for (const e of [...t.body.querySelectorAll("p, h2, h3, h4, h5")]) if (/^[\s\-–—_=~*•.]{3,}$/.test(e.textContent) && !e.querySelector("img")) {
    const n = t.createElement("hr");
    n.className = "rh-divider", e.replaceWith(n);
  }
}
const U = /^\s*(?:[•▪●◦‣∙·]\s*|[*-]\s+)/,
  W = /\s*[:：–—-]\s*$/;
function Ye(t) {
  return t.replace(U, "").replace(W, "");
}
function et(t) {
  for (const e of t.body.querySelectorAll("h2, h3, h4, h5")) {
    const n = [],
      o = t.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (; o.nextNode();) o.currentNode.textContent.trim() && n.push(o.currentNode);
    if (!n.length) continue;
    n[0].textContent = n[0].textContent.replace(U, "");
    const s = n[n.length - 1];
    s.textContent = s.textContent.replace(W, ""), !d(e.textContent) && !e.querySelector("img") && e.remove();
  }
}
function tt(t) {
  for (const e of [...t.body.querySelectorAll("p")]) {
    if (e.className || e.closest(".rh-callout, .rh-item, .rh-facts, .rh-steps, details, li, td, th, blockquote, figure")) continue;
    const n = w(e.childNodes);
    if (!n || n.nodeType !== 1 || !/^(STRONG|B)$/.test(n.tagName)) continue;
    const o = d(e.textContent);
    if (d(n.textContent) !== o || !o || g(o).length > 12 || /[:：.,;]$/.test(o) || D.test(o.replace(/:$/, "")) || !e.nextElementSibling) continue;
    if (/\?$/.test(o)) {
      e.classList.add("rh-pullquote");
      continue;
    }
    const s = t.createElement("h3");
    s.textContent = o, e.replaceWith(s);
  }
}
const nt = 700;
function st(t) {
  for (const e of [...t.body.querySelectorAll("img")]) {
    if (e.closest("table, .rh-cards, .rh-item-head")) continue;
    const n = (e.getAttribute("srcset") || "").split(",").map(l => parseInt(l.trim().split(/\s+/)[1], 10)).filter(l => l > 0);
    Math.max(Number(e.getAttribute("width")) || 0, ...n) >= nt ? (e.classList.add("rh-img-full"), e.setAttribute("sizes", "(max-width: 860px) 100vw, 920px")) : e.classList.add("rh-img-small");
    const s = e.closest("p");
    if (s && !s.className && !d(s.textContent) && s.querySelectorAll("img").length === 1) {
      const l = t.createElement("figure");
      l.className = "rh-figure", s.replaceWith(l), l.append(...s.childNodes);
    }
  }
}
function ot(t) {
  for (const e of [...t.body.querySelectorAll("p")]) !d(e.textContent) && !e.querySelector("img") && e.remove();
}
function dropTitleSection(t, e) {
  const n = o => d(o || "").toLowerCase() === d(e || "").toLowerCase();
  return t.map(o => o.title && n(o.title) ? {
    ...o,
    title: null
  } : o);
}
function withMarkup(t) {
  return t.map(e => ({
    ...e,
    markup: {
      __html: e.html
    }
  }));
}
function enhanceArticle(t, e = null, {
  figures: n = true
} = {}) {
  const o = new DOMParser(),
    s = t.map(a => ({
      title: a.title && /[a-z0-9]/i.test(a.title) ? Ye(a.title) : null,
      afterDivider: !!a.title && !/[a-z0-9]/i.test(a.title),
      id: a.id,
      doc: o.parseFromString(`<body>${a.html}</body>`, "text/html")
    }));
  for (const {
    title: a,
    afterDivider: c,
    doc: u
  } of s) {
    if (a && ye.test(a)) {
      je(u);
      continue;
    }
    if (Xe(u), Je(u), Ze(u), Ke(u), Ve(u), We(u), F(u, u.body, 2), ze(u), Re(u), ke(u), _e(u), a && Be(u, a), Me(u), De(u), tt(u), et(u), st(u), ot(u), c && u.body.children.length) {
      const m = N(u, "The bottom line");
      m.append(...u.body.children), u.body.append(m);
    }
  }
  const l = n ? lt(s) : [],
    i = l.length >= $,
    r = i ? l : (e == null ? void 0 : e.stats) || [];
  if (r.length >= $) {
    const a = s[0],
      c = Oe(a.doc, r.slice(0, j), i ? null : e.caption);
    !i || s.length > 1 || a.title ? a.doc.body.append(c) : (r[0].block.closest("body > *") || a.doc.body.lastElementChild).after(c);
  }
  // Links to our contact or demo page ("Want to see it in action? ...") are
  // the article's call to action: shown as a button, opened in the same tab.
  // Other links in the article text open in a new tab, so the reader keeps
  // their place; links to a heading on the same page stay in the tab.
  // Applies to every article and story as it loads from WordPress, so new
  // posts get it automatically: the link may point at the site
  // (starsoftware.co, www.) or the CMS (cms.starsoftware.co), with or
  // without a trailing slash, query or #fragment.
  const CTA = /^(?:https?:\/\/(?:www\.|cms\.)?starsoftware\.co)?(?:(\/)(?:contact(?:-us)?|book-a-demo|demo)\/?(?:[?#].*)?|\/?#(?:demo|contact))$/i;
  const ctaPath = (href) => (/#demo$/i.test(href) ? "/#demo" : /#contact$/i.test(href) && !/\/contact/i.test(href) ? "/#contact" : /book-a-demo|\/demo\b/i.test(href) ? "/book-a-demo/" : "/contact/");
  for (const {
    doc: u
  } of s) for (const a of u.body.querySelectorAll("a[href]")) {
    const href = a.getAttribute("href").trim();
    if (href.startsWith("#")) continue;
    if (CTA.test(href) && !(href.startsWith("#") && !/^#(demo|contact)$/i.test(href))) {
      a.setAttribute("href", ctaPath(href));
      a.removeAttribute("target");
      a.className = "rh-article-cta";
      const row = a.parentElement;
      if (row && row.tagName === "P") {
        row.classList.add("rh-article-cta-row");
        // A lone full stop after the button reads oddly.
        const next = a.nextSibling;
        if (next && next.nodeType === 3 && /^\s*\.\s*$/.test(next.textContent)) next.remove();
      }
      continue;
    }
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  }
  return s.map(({
    id: a,
    title: c,
    doc: u
  }) => ({
    id: a,
    title: c,
    html: u.body.innerHTML
  }));
}
function lt(t) {
  const e = [],
    n = new Set(t.flatMap(({
      doc: o
    }) => [...o.body.textContent.matchAll(re)].map(s => P(s[1]))));
  for (const {
    doc: o
  } of t) for (const s of o.body.querySelectorAll("p, li")) {
    if (e.length >= j) return e;
    if (s.closest("table, details")) continue;
    const l = Te(s);
    if (Ie(l)) continue;
    const i = rt(l.flatMap(ve), n);
    i && (n.add(i.value), e.push({
      ...i,
      block: s
    }));
  }
  return e;
}
function rt(t, e) {
  for (const n of t) for (const o of n.matchAll(le)) {
    const s = P(o[0]);
    if (e.has(s)) continue;
    const l = qe(n, o);
    if (l) return {
      value: s,
      label: l
    };
  }
  return null;
}
export { ArticleAside, ArticleToc, DEMO_ANCHOR, dropTitleSection, enhanceArticle, categoryInfo, useHeadings, withMarkup };
