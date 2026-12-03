// Ported from the live site (starsoftware.co), chunk Faq-DnSMdSDh.js.
import { useRef, useId, useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X as X2, MessageCircleQuestionMark, ChevronDown, BookOpen } from 'lucide-react';
import { CONTACT_PATH } from './core';

/* empty css                      */const P = 6,
  Y = 1400,
  ee = 2,
  $ = 6,
  O = "all";
function se(s, o) {
  const t = new DOMParser().parseFromString(`<body>${s}</body>`, "text/html"),
    u = [];
  t.body.querySelectorAll("h2, h3").forEach((x, d) => {
    x.id = `${o}-t${d}`, u.push({
      id: x.id,
      text: x.textContent.trim(),
      level: x.tagName === "H2" ? 2 : 3
    });
  });
  const c = [];
  for (const x of t.body.children) {
    if (/^H[1-6]$/.test(x.tagName) || c.length >= ee) break;
    x.tagName === "P" && c.push(x.outerHTML);
  }
  const m = t.body.textContent.split(/\s+/).filter(Boolean).length;
  return {
    previewHtml: c.join(""),
    fullHtml: t.body.innerHTML,
    outline: u,
    minutes: Math.max(1, Math.round(m / 225))
  };
}
function Re({
  faq: s,
  label: o,
  prepared: t,
  onClose: u
}) {
  var S;
  const c = useRef(null),
    m = useRef(null),
    x = useId(),
    d = useRef(null),
    [p, a] = useState((S = t.outline[0]) == null ? void 0 : S.id);
  useEffect(() => {
    const n = c.current;
    n && !n.open && n.showModal();
  }, []), useEffect(() => {
    const n = m.current;
    if (!n) return;
    const j = () => {
      var g;
      if (d.current) {
        clearTimeout(d.current), d.current = setTimeout(() => {
          d.current = null;
        }, 150);
        return;
      }
      const b = n.getBoundingClientRect().top + 24;
      let y = (g = t.outline[0]) == null ? void 0 : g.id;
      for (const w of t.outline) {
        const v = n.querySelector(`#${CSS.escape(w.id)}`);
        v && v.getBoundingClientRect().top <= b && (y = w.id);
      }
      a(y);
    };
    return n.addEventListener("scroll", j, {
      passive: true
    }), () => {
      n.removeEventListener("scroll", j), clearTimeout(d.current);
    };
  }, [t]);
  const f = () => {
      var n;
      (n = c.current) == null || n.close(), u();
    },
    h = (n, j) => {
      var g;
      n.preventDefault();
      const b = (g = m.current) == null ? void 0 : g.querySelector(`#${CSS.escape(j)}`);
      if (!b) return;
      const y = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      clearTimeout(d.current), d.current = setTimeout(() => {
        d.current = null;
      }, 400), m.current.scrollTo({
        top: b.offsetTop - 16,
        behavior: y ? "auto" : "smooth"
      }), a(j);
    };
  return <dialog ref={c} className="rx-reader" aria-labelledby={x} onClose={u} onClick={n => {
    n.target === n.currentTarget && f();
  }}><div className="rx-reader-panel"><header className="rx-reader-head"><div><span className="rx-faq-tag">{o} · {t.minutes} min read</span><h2 id={x} className="rx-reader-title">{s.question}</h2></div><button type="button" className="rx-reader-close" aria-label="Close" onClick={f}><X2 size={20} aria-hidden="true" /></button></header><div className="rx-reader-main">{t.outline.length > 1 && <nav className="rx-reader-toc" aria-label="In this answer"><p className="rx-reader-toc-label">In this answer</p><ol>{t.outline.map(n => <li key={n.id} className={n.level === 3 ? "rx-reader-toc-sub" : void 0}><a href={`#${n.id}`} className={p === n.id ? "rx-reader-toc-current" : void 0} aria-current={p === n.id ? "location" : void 0} onClick={j => h(j, n.id)}>{n.text}</a></li>)}</ol></nav>}<div ref={m} className="rh-article-html rx-faq-body rx-reader-body" dangerouslySetInnerHTML={{
          __html: t.fullHtml
        }} /></div></div></dialog>;
}
function Te({
  faq: s,
  label: o,
  open: t,
  onToggle: u
}) {
  const c = useId(),
    m = useRef(null),
    [x, d] = useState(false),
    p = s.html.length > Y,
    a = useMemo(() => p ? se(s.html, `rx-${s.id}`) : null, [p, s.html, s.id]),
    f = () => {
      var h;
      d(false), (h = m.current) == null || h.focus();
    };
  return <li className={`rx-faq${t ? " rx-faq--open" : ""}`}><h3 className="rx-faq-q"><button type="button" className="rx-faq-trigger" aria-expanded={t} aria-controls={`${c}-answer`} onClick={u}><span className="rx-faq-text">{s.question}</span><span className="rx-faq-icon" aria-hidden="true" /></button></h3><div id={`${c}-answer`} className="rx-faq-answer" hidden={!t}><span className="rx-faq-tag">{o}</span>{p ? <><div className="rh-article-html rx-faq-body" dangerouslySetInnerHTML={{
          __html: a.previewHtml
        }} />{a.outline.length > 0 && <div className="rx-covers"><p className="rx-covers-label">What this answer covers</p><ul className="rx-covers-list">{a.outline.slice(0, $).map(h => <li key={h.id}>{h.text}</li>)}</ul>{a.outline.length > $ && <p className="rx-covers-more">+ {a.outline.length - $} more topics</p>}</div>}<button ref={m} type="button" className="rx-read-full" onClick={() => d(true)}><BookOpen size={16} aria-hidden="true" />Read the full answer<span className="rx-read-full-time">{a.minutes} min</span></button>{x && <Re faq={s} label={o} prepared={a} onClose={f} />}</> : <div className="rh-article-html rx-faq-body" dangerouslySetInnerHTML={{
        __html: s.html
      }} />}</div></li>;
}
function CZ({
  href: s,
  className: o,
  children: t
}) {
  return s.startsWith("/") ? <Link to={s} className={o}>{t}</Link> : <a href={s} className={o}>{t}</a>;
}
function FaqTabs({
  groups: s,
  allTab: o = false,
  allItems: t,
  topic: u,
  resetKey: c,
  eyebrow: m = "FAQs",
  heading: x = "Answers to common questions",
  lede: d,
  helpHref: p = CONTACT_PATH,
  links: a = [],
  sectionId: f = "faq",
  page: h = false,
  className: S = ""
}) {
  var L;
  const n = useId(),
    j = useRef(null),
    b = o ? O : (L = s[0]) == null ? void 0 : L.id,
    y = r => r === b || s.some(l => l.id === r),
    [g, w] = useState(() => y(u) ? u : b),
    [v, E] = useState(false),
    [D, M] = useState(null);
  useEffect(() => {
    w(y(u) ? u : b);
  }, [u, c, s]), useEffect(() => {
    E(false), M(null);
  }, [g]);
  const W = useMemo(() => {
      const r = new Map();
      return s.forEach(l => l.items.forEach(R => r.set(R, l.label))), r;
    }, [s]),
    N = useMemo(() => {
      const r = s.map(l => ({
        id: l.id,
        label: l.label,
        items: l.items
      }));
      return o ? [{
        id: O,
        label: "All questions",
        items: t || s.flatMap(l => l.items)
      }, ...r] : r;
    }, [s, o, t]),
    A = N.find(r => r.id === g) || N[0];
  if (!A) return null;
  const k = A.items,
    B = v ? k : k.slice(0, P),
    I = r => `${n}-tab-${r}`,
    C = `${n}-panel`,
    Q = r => {
      var H, _;
      const l = {
          ArrowRight: 1,
          ArrowDown: 1,
          ArrowLeft: -1,
          ArrowUp: -1
        },
        R = N.findIndex(U => U.id === A.id);
      let q = null;
      r.key in l ? q = (R + l[r.key] + N.length) % N.length : r.key === "Home" ? q = 0 : r.key === "End" && (q = N.length - 1), q !== null && (r.preventDefault(), w(N[q].id), (_ = (H = j.current) == null ? void 0 : H.querySelectorAll('[role="tab"]')[q]) == null || _.focus());
    },
    T = <div className="rx-faqs-grid"><div className="rx-faqs-side"><span className="rx-faqs-eyebrow">{m}</span><h2 id={`${f}-heading`} className="rx-faqs-title">{x}</h2>{d && <p className="rx-lede">{d}</p>}<div className="rx-faq-tabs" role="tablist" aria-label="FAQ topics" ref={j} onKeyDown={Q}>{N.map(r => {
            const l = r.id === A.id;
            return <button key={r.id} id={I(r.id)} type="button" role="tab" aria-selected={l} aria-controls={C} tabIndex={l ? 0 : -1} className={`rx-faq-tab${l ? " rx-faq-tab--active" : ""}`} onClick={() => w(r.id)}><span>{r.label}</span><span className="rx-faq-tab-count">{r.items.length}</span></button>;
          })}</div><div className="rx-faq-help"><MessageCircleQuestionMark size={20} aria-hidden="true" /><div><p className="rx-faq-help-title">Still have a question?</p><CZ href={p} className="rx-faq-help-link">Talk to our team <ArrowRight size={15} aria-hidden="true" /></CZ>{a.map(([r, l]) => <CZ key={l} href={l} className="rx-faq-help-link rx-faq-help-link--more">{r}{" "}<ArrowRight size={15} aria-hidden="true" /></CZ>)}</div></div></div><div className="rx-faqs-main" role="tabpanel" id={C} aria-labelledby={I(A.id)}><ul className="rx-faq-list">{B.map(r => <Te key={r.id} faq={r} label={W.get(r)} open={D === r.id} onToggle={() => M(l => l === r.id ? null : r.id)} />)}</ul>{k.length > P && <button type="button" className="rx-faq-more" aria-expanded={v} aria-controls={C} onClick={() => E(r => !r)}>{v ? "Show fewer questions" : `Show all ${k.length} questions`}<ChevronDown size={16} aria-hidden="true" className={v ? "rx-chevron--up" : void 0} /></button>}</div></div>;
  return <section id={f} className={`rx-faqs${h ? " rx-faqs--page" : ""}${S ? ` ${S}` : ""}`} aria-labelledby={`${f}-heading`}>{h ? <div className="rx-faqs-wrap">{T}</div> : T}</section>;
}
const ae = s => /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s,
  le = s => s[0].toUpperCase() + s.slice(1);
function PageFaq({
  faq: s,
  topics: o,
  label: t,
  lede: u,
  sectionId: c = "faq",
  helpHref: m,
  className: x
}) {
  const d = useMemo(() => {
    if (!o) return [{
      id: "t0",
      label: le(t),
      items: s.items
    }];
    const p = o.map((a, f) => ({
      id: `t${f}`,
      label: Array.isArray(a) ? a[0] : a,
      items: []
    }));
    return s.items.forEach(a => {
      const f = o.findIndex(h => Array.isArray(h) ? h[1].test(a.question) : h === a.topic);
      p[f >= 0 ? f : p.length - 1].items.push(a);
    }), p.filter(a => a.items.length);
  }, [s.items, o, t]);
  return <FaqTabs page={true} groups={d} eyebrow={s.kicker || s.eyebrow || "FAQs"} heading={s.heading} lede={u || s.lede || `Straight answers about ${ae(t)} from the Star Software team.`} links={s.links || []} sectionId={c} helpHref={m} className={x} />;
}
const ie = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function toFaqItems(s, o, {
  q: t = 0,
  a: u = 1
} = {}) {
  return s.map((c, m) => ({
    ...(Array.isArray(c) ? {} : c),
    id: `${o}-${m}`,
    question: c[t],
    html: `<p>${ie(String(c[u]))}</p>`
  }));
}
export { FaqTabs, PageFaq, toFaqItems };
