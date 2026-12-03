// Ported from the live site (starsoftware.co), chunk ProductHero-C_bQ4Zbp.js.
import { useRef } from 'react';
import { Breadcrumb } from './Breadcrumb';
import { Icon } from './useHomeMotion';
import { useLoop } from './useLoop';

const L = 50,
  E = 56;
function A(i) {
  if (typeof i != "string") return [i, null];
  if (i.split(/\s+/).length <= E) return [i, null];
  const e = i.split(new RegExp('(?<=[.!?])\\s+(?=[A-Z“"(])'));
  let l = 0,
    a = 0;
  for (; a < e.length;) {
    const c = e[a].split(/\s+/).length;
    if (a > 0 && l + c > L) break;
    l += c, a += 1;
  }
  return [e.slice(0, a).join(" "), a < e.length ? e.slice(a).join(" ") : null];
}
function ProductHero({
  className: i = "",
  trail: e,
  eyebrow: l,
  title: a,
  tagline: c,
  sub: p,
  lead: j,
  ctas: g = [],
  figures: m,
  below: u,
  more: N,
  visual: k,
  after: v,
  id: b
}) {
  const [t, h] = g,
    [r, x] = A(j),
    n = c || p;
  return <section className={`ph ${i}`} id={b}><div className="wrap ph-grid"><div className="ph-copy"><Breadcrumb trail={e} className="ph-crumbs" />{l && <p className="ph-eyebrow"><i aria-hidden="true" />{l}</p>}<h1 className="ph-h">{a}</h1>{n && <p className="ph-sub">{n}</p>}{r && <p className="ph-p">{r}</p>}{(t || h) && <div className="ph-cta">{t && <a className="btn btn-primary btn-lg" href={t[1]}>{t[2] && <Icon name={t[2]} />}{t[0]}<Icon name="arr" /></a>}{h && <a className="ph-link" href={h[1]}>{h[0]}<Icon name="arr" /></a>}</div>}{m && m.length > 0 && <dl className="ph-figs">{m.map(([d, f]) => <div key={f}><dt className={String(d).length > 8 ? "is-long" : void 0}>{d}</dt><dd>{f}</dd></div>)}</dl>}{u && <div className="ph-below">{u}</div>}</div><div className="ph-visual">{k}</div></div>{(x || N) && <div className="wrap ph-more">{x && <p className="ph-more-p">{x}</p>}{N}</div>}{v}</section>;
}
function HeroFigure({
  title: i,
  status: e,
  done: l = false,
  className: a = "",
  label: c,
  children: p,
  innerRef: j
}) {
  return <figure className={`ph-win ${a}`} aria-label={c} ref={j}><div className="ph-win-bar"><span className="ph-dots" aria-hidden="true"><i /><i /><i /></span><b>{i}</b>{e && <em className={l ? "is-done" : void 0}><i aria-hidden="true" />{e}</em>}</div><div className="ph-win-body">{p}</div></figure>;
}
function D({
  items: i
}) {
  return <div className="ph-kpis" aria-hidden="true" style={{
    gridTemplateColumns: `repeat(${i.length}, minmax(0, 1fr))`
  }}>{i.map(([e, l, a]) => <span key={l} className={a ? `is-${a}` : void 0}><b>{e}</b>{l}</span>)}</div>;
}
const w = ["#635bff", "#0092b8", "#8b5cf6", "#0e7a55", "#d97706", "#e5484d", "#493ee5"];
function HeroPanel({
  title: i,
  status: e,
  label: l,
  kpis: a,
  rows: c,
  panelLabel: p,
  foot: j,
  dense: g = false,
  className: m = "",
  gap: u = 1800,
  hold: N = 4200,
  innerRef: k
}) {
  const v = useRef(null),
    b = k || v,
    [t] = useLoop(b, c.length, {
      gap: u,
      hold: N,
      threshold: .2
    }),
    h = Math.min(Math.max(t, 1), c.length) - 1,
    r = c[h],
    x = r.checks || (r.sub ? r.sub.split(" · ").map(n => [n, r.tone === "warn" ? "warn" : "ok"]) : []);
  return <figure className={`ph-win ph-desk${g ? " is-dense" : ""} ${m}`} aria-label={l} ref={b}><div className="ph-win-bar"><span className="ph-dots" aria-hidden="true"><i /><i /><i /></span><b>{i}</b>{e && <em className="is-done"><i aria-hidden="true" />{e}</em>}</div>{a && <D items={a} />}<ol className="ph-desk-rows" aria-hidden="true">{c.map((n, d) => <li key={`${n.title}-${d}`} className={d < h ? "is-done" : d === h ? "is-now" : "is-next"}><span className="ph-desk-ic" style={{
          background: n.c || w[d % w.length]
        }}>{n.ic}</span><span className="ph-desk-doc"><b>{n.title}</b>{n.sub && <small>{n.sub}</small>}</span>{n.tag && <span className="ph-desk-tag">{n.tag}</span>}<span className={`ph-desk-st is-${n.tone || "ok"}`}><i />{n.st}</span></li>)}</ol><div className="ph-desk-panel" aria-hidden="true"><p className="ph-desk-ph">{(p || r.tag || r.ic) && <span>{p || r.tag || r.ic}</span>}<b>{r.title}</b></p><ul key={h}>{x.map(([n, d], f) => <li key={n} className={`is-${d}`} style={{
          "--d": f
        }}>{n}</li>)}</ul>{r.st && <span className="ph-desk-out">→ {r.st}</span>}</div>{j && <p className="ph-desk-foot">{j}</p>}</figure>;
}
function HeroChip({
  icon: i = "check",
  tone: e = "ok",
  at: l = "top",
  title: a,
  note: c
}) {
  return <p className={`ph-chip is-${l} is-${e}`} aria-hidden="true"><span><Icon name={i} /></span><span><b>{a}</b>{c && <small>{c}</small>}</span></p>;
}
function HeroChecks({
  items: i,
  label: e
}) {
  return <ul className="ph-checks" aria-label={e}>{i.map(l => <li key={l}><Icon name="check" />{l}</li>)}</ul>;
}
export { HeroPanel, ProductHero, HeroChip, HeroFigure, HeroChecks };
