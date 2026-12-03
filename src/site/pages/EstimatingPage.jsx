// Ported from the live site (starsoftware.co), chunk EstimatingPreview-boF8VMwD.js.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TRAILS } from '../Breadcrumb';
import { CertPage } from '../CertPage';
import { PageFaq } from '../Faq';
import '../Footer';
import { ProductHero, HeroFigure, HeroChip, HeroChecks } from '../ProductHero';
import { useAutoSteps, AutoStepsToggle, LiveRegion } from '../useAutoSteps';
import { Icon } from '../useHomeMotion';
import { useLoop } from '../useLoop';
import '../useMotion';
import './EstimatingPage.page.css';

/* empty css                      */const w = ", and answer every RFQ first",
  v = "Quote in minutes",
  S = ["00:00", "00:21", "00:46", "01:09", "01:27", "01:40", "01:48"],
  $ = s => s.replace(/\s*→\s*$/, "");
function D({
  hero: s,
  stats: t
}) {
  const i = useRef(null),
    a = s.console,
    r = a.lines.length + 2,
    [l] = useLoop(i, r, {
      gap: 950,
      hold: 4200,
      threshold: .2
    }),
    [c, u] = s.title.includes(w) ? [s.title.slice(0, s.title.indexOf(w) + 1), w.slice(2)] : [s.title, null],
    o = t.slice(0, 3),
    p = [...new Set(o.map(d => d.source))].join(" · "),
    n = l >= r,
    m = l >= a.lines.length + 1;
  return <ProductHero className="es-ph" trail={TRAILS.team("Sales & Estimating")} eyebrow={s.eyebrow} title={c.startsWith(v) ? <><em>{v}</em>{c.slice(v.length)}</> : c} tagline={u} lead={s.text} ctas={s.ctas.map(([d, b]) => [$(d), b])} figures={o.map(d => [d.value, d.label])} below={<p className="ph-fine">{p}</p>} more={<HeroChecks items={s.roles} label={s.rolesLabel} />} visual={<div ref={i}><HeroFigure className="es-console" title={a.top} status={a.live} done={n} label={a.label}><div className="es-mail"><p className="es-mail-from">{a.from}</p><p className="es-mail-sub">{a.subject}</p><pre>{a.body}</pre></div><ol className="es-cl">{a.lines.map((d, b) => <li key={d.raw} className={b < l ? "is-in" : void 0}><span className="es-cl-raw">{d.raw}</span><span className="es-cl-match"><b>{d.item}</b><small>{d.sub}</small><em className={`es-tag t-${d.tone}`}>{d.tag}</em></span><span className="es-cl-price">{d.price}</span></li>)}</ol><div className={`es-console-foot${m ? " is-in" : ""}`}><span><span className="es-timer">{S[Math.min(l, S.length - 1)]}</span> · {a.margin}</span><b>{a.total}</b></div><p className="sr-only">{a.created}. {a.sent}</p></HeroFigure><HeroChip at="top" tone="brand" icon="check" title={a.lines[0].tag} note={a.lines[0].item} /><HeroChip at="bottom" tone="ok" icon="check" title={a.sent.replace(/\s*✓$/, "")} note={a.created} /></div>} after={<div className="wrap es-ph-after"><ul className="es-stats">{t.slice(3).map(d => <li key={d.value}><b>{d.value}</b><span>{d.label}</span><em>{d.source}</em></li>)}</ul><p className="es-trust">{s.trust}</p></div>} />;
}
function CJ({
  kicker: s,
  heading: t,
  lede: i,
  className: a = "",
  dark: r = false
}) {
  return <div className={`es-head${r ? " is-dark" : ""} ${a}`}>{s && <p className="es-kicker">{s}</p>}<h2>{t}</h2>{i && <p className="es-lede">{i}</p>}</div>;
}
function B({
  as: CS = "p",
  html: t,
  className: i
}) {
  return <CS className={i} dangerouslySetInnerHTML={{
    __html: t
  }} />;
}
function CF({
  id: s,
  label: t,
  items: i,
  active: a,
  onChange: r,
  className: l = "",
  render: c
}) {
  const u = useRef([]),
    o = n => {
      var d;
      const m = (n + i.length) % i.length;
      r(m), (d = u.current[m]) == null || d.focus();
    },
    p = (n, m) => {
      const d = n.currentTarget.parentElement.getAttribute("aria-orientation") === "vertical",
        b = d ? "ArrowDown" : "ArrowRight",
        P = d ? "ArrowUp" : "ArrowLeft";
      n.key === b ? (n.preventDefault(), o(m + 1)) : n.key === P ? (n.preventDefault(), o(m - 1)) : n.key === "Home" ? (n.preventDefault(), o(0)) : n.key === "End" && (n.preventDefault(), o(i.length - 1));
    };
  return <div className={`es-tabs ${l}`} role="tablist" aria-label={t} aria-orientation={l.includes("is-vertical") ? "vertical" : void 0}>{i.map((n, m) => <button key={m} ref={d => {
      u.current[m] = d;
    }} type="button" role="tab" id={`${s}-tab-${m}`} aria-selected={m === a} aria-controls={`${s}-panel`} tabIndex={m === a ? 0 : -1} onClick={() => r(m)} onKeyDown={d => p(d, m)}>{c ? c(n, m) : n}</button>)}</div>;
}
function CK({
  id: s,
  active: t,
  className: i = "",
  children: a
}) {
  return <div key={t} className={`es-panel ${i}`} role="tabpanel" id={`${s}-panel`} aria-labelledby={`${s}-tab-${t}`}>{a}</div>;
}
function H({
  answer: s
}) {
  return <section className="sec es-answer" id="what"><div className="wrap es-answer-grid"><figure className="es-answer-media"><img src="/team/img/sales-estimating-hero.webp" alt="An estimator marking up an engineering drawing beside a machined steel ring, with a quote spreadsheet open on the monitor behind" width="1536" height="1024" loading="lazy" /><svg className="es-answer-dim" viewBox="0 0 200 40" aria-hidden="true"><path d="M6 20h188M6 10v20M194 10v20" /><circle cx="100" cy="20" r="3" /></svg></figure><div className="es-answer-copy"><h2>{s.heading}</h2><B className="es-answer-p" html={s.html} /><ul className="es-takeaways">{s.takeaways.map(t => <li key={t}><Icon name="check" />{t}</li>)}</ul></div></div></section>;
}
function W({
  roles: s
}) {
  const [t, i] = useState(0),
    [a, r] = useState(false),
    l = s.items[t],
    c = a ? l.with : l.today,
    u = o => {
      i(o), r(false);
    };
  return <section className="sec es-roles" id="teams"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><CF id="es-role" label={s.kicker} items={s.items.map(o => o.tab)} active={t} onChange={u} className="es-tabs-pill" /><CK id="es-role" active={t} className="es-day-wrap"><div className={`es-day${a ? " is-with" : ""}`}><div className="es-flip" role="group" aria-label={l.tab}><button type="button" aria-pressed={!a} onClick={() => r(false)}>{s.todayLabel}</button><button type="button" aria-pressed={a} onClick={() => r(true)}>{s.withLabel}</button><i aria-hidden="true" /></div><div key={a ? "w" : "t"} className="es-day-body"><h3>{c.title}</h3><ul>{c.items.map(o => <li key={o}><span aria-hidden="true"><Icon name={a ? "check" : "x"} /></span>{o}</li>)}</ul></div><div className="es-day-side" aria-live="polite">{a ? <dl className="es-day-metrics">{l.metrics.map(([o, p]) => <div key={o}><dt>{o}</dt><dd>{p}</dd></div>)}</dl> : <div className="es-day-pile" aria-hidden="true"><i /><i /><i /><i /><i /></div>}{!a && <button type="button" className="es-day-next" onClick={() => r(true)}>{s.withLabel}<Icon name="right" /></button>}</div></div></CK><p className="es-note">{s.note}</p></div></section>;
}
function CZ({
  n: s
}) {
  return s === 0 ? <div className="es-pv es-pv-race" aria-hidden="true">{[.92, .64, .48, .3].map((t, i) => <div key={i} className={i === 0 ? "is-win" : i === 3 ? "is-you" : void 0}><i style={{
        "--w": t
      }} /></div>)}</div> : s === 1 ? <div className="es-pv es-pv-tr" aria-hidden="true"><div className="es-pv-col"><span>4 in sch 40 smls</span><span>1/2 PL</span><span>CUST# 88-1043</span></div><div className="es-pv-q">?</div><div className="es-pv-col is-codes"><span /><span /><span /></div></div> : s === 2 ? <div className="es-pv es-pv-leak" aria-hidden="true"><div className="es-pv-bar"><i /><i className="is-gap" /><i /><i className="is-gap" /><i className="is-gap" /></div><div className="es-pv-drips"><b /><b /><b /></div></div> : s === 3 ? <div className="es-pv es-pv-fine" aria-hidden="true"><i /><i /><i /><i className="is-hit"><span>DFARS</span></i><i /><i className="is-hit is-short"><span>domestic melt</span></i><i /></div> : s === 4 ? <div className="es-pv es-pv-twice" aria-hidden="true"><div><b>Q-10482</b><i /><i /><i className="is-diff" /><i /></div><div><b>PO 7781</b><i /><i /><i className="is-diff" /><i /></div></div> : <div className="es-pv es-pv-pipe" aria-hidden="true"><div><i /><i /><i /><i /><i /><i /></div><div><i /><i /><i /></div><div><span>?</span></div></div>;
}
function X({
  item: s,
  n: t,
  fixLabel: i
}) {
  return <div key={t} className="es-pain-detail"><CZ n={t} /><h3><span>{s.n}</span>{s.title}</h3><p>{s.text}</p><p className="es-fix"><b>{i}</b>{" "}{s.fix}</p></div>;
}
function U({
  pains: s
}) {
  const [t, i] = useState(0),
    a = s.items[t];
  return <section className="sec es-pains" id="problems"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} /><div className="es-pains-grid"><CF id="es-pain" label={s.kicker} items={s.items} active={t} onChange={i} className="es-pain-list is-vertical" render={r => <><span className="es-pain-n">{r.n}</span><span className="es-pain-t">{r.title}</span></>} /><div className="es-panel es-pain-panel" role="tabpanel" id="es-pain-panel" aria-labelledby={`es-pain-tab-${t}`}><X item={a} n={t} fixLabel={s.fixLabel} /></div></div></div></section>;
}
const q = 4;
function G({
  compare: s
}) {
  const [t, i] = useState(false),
    a = t ? s.rows : s.rows.slice(0, q),
    [, r, l] = s.cols,
    [c, u, o] = s.time;
  return <section className="sec es-cmp" id="compare"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} /><div className="es-cmp-time"><p className="es-cmp-time-h">{c}</p><div className="es-cmp-bar is-manual"><span>{r}</span><i /><b>{u}</b></div><div className="es-cmp-bar is-star"><span>{l}</span><i /><b>{o}</b></div></div><div className="es-cmp-table"><table><thead><tr>{s.cols.map(p => <th key={p} scope="col">{p}</th>)}</tr></thead><tbody>{a.map(([p, n, m]) => <tr key={p}><th scope="row">{p}</th><td className="is-manual"><span className="es-mark" aria-hidden="true"><Icon name="x" /></span><span className="es-cmp-lbl">{r}: </span>{n}</td><td className="is-star"><span className="es-mark" aria-hidden="true"><Icon name="check" /></span><span className="es-cmp-lbl">{l}: </span>{m}</td></tr>)}</tbody></table>{s.rows.length > q && <button type="button" className="es-more" aria-expanded={t} onClick={() => i(p => !p)}><Icon name={t ? "close" : "plus"} /><span>{t ? "Show fewer steps" : `Show all ${s.rows.length} steps`}</span></button>}</div></div></section>;
}
const V = 4e3;
function Y({
  n: s
}) {
  return s === 0 ? <div className="es-st es-st-cap" aria-hidden="true"><div className="es-st-src"><span><Icon name="mail" /></span><span><Icon name="doc" /></span><span><Icon name="list" /></span><span><Icon name="upload" /></span></div><svg viewBox="0 0 120 160" preserveAspectRatio="none"><path d="M0 20C60 20 60 80 120 80M0 60C60 60 60 80 120 80M0 100C60 100 60 80 120 80M0 140C60 140 60 80 120 80" /></svg><div className="es-st-queue"><i /><i /><i /></div></div> : s === 1 ? <div className="es-st es-st-und" aria-hidden="true"><p className="es-st-line">10 pcs 1/2 x 48 x 96 A36 PL</p><div className="es-st-fields"><span><em>quantity</em>10 pcs</span><span><em>size</em>1/2 x 48 x 96</span><span><em>grade</em>A36</span><span><em>PL</em>Plate</span></div></div> : s === 2 ? <div className="es-st es-st-match" aria-hidden="true"><div className="es-st-m"><span>1/2 x 48 x 96 A36 PL</span><Icon name="right" /><b>PL-A36-0500-4896</b><i style={{
        "--w": .98
      }} /><em>98%</em></div><div className="es-st-m is-flag"><span>2x2x1/4 angle galv</span><Icon name="right" /><b>ANG-2X2X025-G</b><i style={{
        "--w": .7
      }} /><em><Icon name="alert" /></em></div></div> : s === 3 ? <div className="es-st es-st-price" aria-hidden="true"><div className="es-st-stack"><i className="p1" /><i className="p2" /><i className="p3" /><i className="p4" /><hr /></div><p><b>Margin 22.4% ✓</b></p></div> : <div className="es-st es-st-send" aria-hidden="true"><div className="es-st-quote"><b>Q-10482</b><i /><i /><i /><strong>$3,358.70</strong><span><Icon name="check" /></span></div><div className="es-st-out"><span>ERP</span><span>CRM</span><span><Icon name="mail" /></span></div></div>;
}
function K({
  how: s
}) {
  const t = useRef(null),
    [i, a] = useState(0),
    r = useAutoSteps(t, {
      count: s.steps.length,
      setAt: a
    }),
    l = u => r.pick(u, `Step ${u + 1} of ${s.steps.length}: ${s.steps[u].title}. ${s.steps[u].text}`),
    c = s.steps[i];
  return <section className="sec es-how" id="how" ref={t} data-auto={r.running ? "run" : "hold"} {...r.focusProps}><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="es-how-stage" {...r.hoverProps}><CF id="es-how" label={s.kicker} items={s.steps} active={i} onChange={l} className="es-rail" render={(u, o) => <><i className={o < i ? "is-done" : void 0}>{o < i ? <Icon name="check" /> : o + 1}</i><span>{u.title}</span>{r.auto && o === i && <b className="es-prog" aria-hidden="true"><em style={{
              "--dur": `${V}ms`
            }} onAnimationEnd={r.onProgressEnd} /></b>}</>} /><div key={i} className="es-panel es-how-panel" role="tabpanel" id="es-how-panel" aria-labelledby={`es-how-tab-${i}`}><div className="es-how-copy"><p className="es-how-n">{String(i + 1).padStart(2, "0")} / {String(s.steps.length).padStart(2, "0")}</p><h3>{c.title}</h3><p>{c.text}</p><div className="es-how-nav"><button type="button" onClick={() => l(Math.max(0, i - 1))} disabled={i === 0} aria-label="Previous step"><Icon name="left" /></button><button type="button" onClick={() => l(Math.min(s.steps.length - 1, i + 1))} disabled={i === s.steps.length - 1} aria-label="Next step"><Icon name="right" /></button></div></div><Y n={i} /></div></div>{r.auto && <AutoStepsToggle className="es-auto" stopped={r.stopped} onToggle={r.toggle} />}<LiveRegion text={r.said} /></div></section>;
}
function CC({
  useCases: s
}) {
  const [t, i] = useState(0),
    [a, r] = useState(0),
    l = s.groups[t],
    c = l.items[a],
    u = o => {
      i(o), r(0);
    };
  return <section className="sec es-uc" id="use-cases"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><CF id="es-ucg" label={s.kicker} items={s.groups.map(o => o.tab)} active={t} onChange={u} className="es-tabs-seg" /><CK id="es-ucg" active={t} className={`es-uc-grid is-${l.id}`}><CF id={`es-uc-${l.id}`} label={l.tab} items={l.items} active={a} onChange={r} className="es-uc-list is-vertical" render={(o, p) => <><span className="es-uc-i">{String(p + 1).padStart(2, "0")}</span><span className="es-uc-t">{o.title}</span></>} /><article key={`${t}-${a}`} className="es-panel es-ticket" role="tabpanel" id={`es-uc-${l.id}-panel`} aria-labelledby={`es-uc-${l.id}-tab-${a}`}><p className="es-ticket-meta"><span className={`es-pill lvl-${l.id}`}>{l.level}</span><span className="es-pill"><Icon name="user" />{c.role}</span></p><h3>{c.title}</h3><p className="es-ticket-p">{c.text}</p><div className="es-io">{c.io.map(o => <code key={o}>{o}</code>)}</div><p className="es-ticket-res"><Icon name="check" />{c.result}</p></article></CK></div></section>;
}
const Z = {
  ssc: <><rect x="14" y="62" width="70" height="10" rx="2" /><rect x="20" y="50" width="70" height="10" rx="2" /><rect x="26" y="38" width="70" height="10" rx="2" /><circle cx="118" cy="56" r="18" /><circle cx="118" cy="56" r="7" /></>,
  pvf: <><path d="M10 52h40M10 64h40M50 44v28M58 44v28M58 52h22M58 64h22" /><path d="M80 46l20 12-20 12zM120 46l-20 12 20 12z" /><path d="M100 58v-20M92 36h16M120 52h20M120 64h20" /></>,
  fab: <><path d="M14 40h122M14 48h122M14 72h122M14 80h122M70 48v24M80 48v24" /><circle cx="30" cy="60" r="3" /><circle cx="120" cy="60" r="3" /></>,
  mfg: <><circle cx="52" cy="60" r="20" /><circle cx="52" cy="60" r="7" /><path d="M52 32v8M52 80v8M24 60h8M72 60h8M32 40l6 6M66 74l6 6M32 80l6-6M66 46l6-6" /><path d="M96 44h36v16h-12v16h-24z" /></>,
  dist: <><rect x="20" y="44" width="34" height="28" rx="2" /><rect x="58" y="44" width="34" height="28" rx="2" /><rect x="39" y="18" width="34" height="24" rx="2" /><rect x="96" y="52" width="34" height="20" rx="2" /><path d="M14 76h122M20 82h4M70 82h4M120 82h4" /></>
};
function J({
  industries: s
}) {
  const [t, i] = useState(0),
    a = s.items[t];
  return <section className="sec es-ind" id="industries"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} /><CF id="es-ind" label={s.kicker} items={s.items.map(r => r.tab)} active={t} onChange={i} className="es-tabs-line" /><CK id="es-ind" active={t} className="es-ind-panel"><svg className="es-ind-glyph" viewBox="0 0 150 100" aria-hidden="true">{Z[a.id]}</svg><div className="es-ind-hard"><h3>{s.hardLabel}</h3><p>{a.hard}</p></div><span className="es-ind-arrow" aria-hidden="true"><Icon name="right" /></span><div className="es-ind-does"><h3>{s.doesLabel}</h3><p>{a.does}</p></div></CK></div></section>;
}
const y = s => Math.round(s).toLocaleString("en-US");
function Ee({
  roi: s
}) {
  const [t, i] = useState(() => Object.fromEntries(s.fields.map(n => [n.id, n.value]))),
    a = n => m => i(d => ({
      ...d,
      [n]: Number(m.target.value)
    })),
    r = t.q * 12 * t.m * .85 / 60,
    l = r * t.c,
    c = r / 1880,
    u = t.q * 12 * t.u / 100,
    o = u * t.v,
    p = {
      q: y(t.q),
      v: y(t.v)
    };
  return <section className="sec es-roi" id="roi"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="es-roi-grid"><div className="es-roi-in">{s.fields.map(n => {
            const m = (t[n.id] - n.min) / (n.max - n.min) * 100;
            return <div key={n.id} className="es-field"><label htmlFor={`es-roi-${n.id}`}><span>{n.label}</span><output htmlFor={`es-roi-${n.id}`}>{p[n.id] ?? t[n.id]}</output></label><input type="range" id={`es-roi-${n.id}`} min={n.min} max={n.max} step={n.step} value={t[n.id]} onChange={a(n.id)} style={{
                "--p": `${m}%`
              }} /></div>;
          })}</div><div className="es-roi-out" aria-live="polite"><p className="es-roi-h">{s.out.hours}</p><p className="es-roi-big">{y(r)}</p><dl><div><dt>{s.out.labour}</dt><dd>${y(l)}</dd></div><div><dt>{s.out.fte}</dt><dd>{c.toFixed(1)}</dd></div><div><dt>{s.out.orders}</dt><dd>{y(u)}</dd></div><div><dt>{s.out.revenue}</dt><dd>${y(o)}</dd></div><div><dt>{s.out.response[0]}</dt><dd>{s.out.response[1]}</dd></div></dl><small>{s.note}</small></div></div></div></section>;
}
function Se({
  proof: s
}) {
  const [t, i] = useState(0),
    a = s.items.length,
    r = s.items[t],
    l = c => i((c + a) % a);
  return <section className="sec es-proof" id="proof"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="es-proof-card"><div key={t} className="es-proof-body" aria-live="polite"><p className="es-proof-who">{r.who}</p><blockquote>{r.quote}</blockquote><p className="es-proof-p">{r.text}</p></div><div className="es-proof-nav"><button type="button" className="es-round" onClick={() => l(t - 1)} aria-label="Previous request"><Icon name="left" /></button><div className="es-proof-dots">{s.items.map((c, u) => <button key={c.who} type="button" aria-label={c.who} aria-current={u === t ? "true" : void 0} onClick={() => i(u)}>{String(u + 1).padStart(2, "0")}</button>)}</div><button type="button" className="es-round" onClick={() => l(t + 1)} aria-label="Next request"><Icon name="right" /></button></div></div></div></section>;
}
function Te({
  docs: s
}) {
  const [t, i] = useState(0),
    a = s.items[t];
  return <section className="sec es-docs" id="documents"><div className="wrap es-docs-grid"><div><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><CF id="es-doc" label={s.kicker} items={s.items} active={t} onChange={i} className="es-shelf" render={r => <><span className={`es-file t-${r.type.toLowerCase()}`} aria-hidden="true"><i /><i /><i /><em>{r.type}</em></span><span className="es-shelf-t">{r.title}</span></>} /></div><div key={t} className="es-panel es-reader" role="tabpanel" id="es-doc-panel" aria-labelledby={`es-doc-tab-${t}`}><div className="es-reader-page" aria-hidden="true"><span className={`es-reader-type t-${a.type.toLowerCase()}`}>{a.type}</span><i /><i /><i /><i className="is-short" /><i /><i /><i className="is-short" /></div><h3>{a.title}</h3><p>{a.text}</p></div></div></section>;
}
function Ae({
  integrations: s
}) {
  return <section className="sec es-int" id="integrations"><div className="wrap"><CJ kicker={s.kicker} heading={s.heading} lede={s.lede} /><div className="es-flow"><ul className="es-flow-in">{s.inputs.map(t => <li key={t}>{t}</li>)}</ul><div className="es-flow-wire" aria-hidden="true"><i /></div><div className="es-flow-core" aria-hidden="true"><span>★</span></div><div className="es-flow-wire is-out" aria-hidden="true"><i /></div><div className="es-flow-out"><div><p>ERP</p><ul>{s.erp.map(t => <li key={t}>{t}</li>)}</ul></div><div><p>CRM</p><ul>{s.crm.map(t => <li key={t}>{t}</li>)}</ul></div></div></div></div></section>;
}
function Ie({
  pilot: s
}) {
  return <section className="sec es-pilot" id="pilot"><div className="wrap"><div className="es-pilot-card"><div className="es-pilot-copy"><h2>{s.heading}</h2><p>{s.text}</p><a className="btn btn-primary btn-lg es-pilot-btn" href={s.cta[1]}>{s.cta[0]}</a></div><div className="es-report"><div className="es-report-top" aria-hidden="true"><i /><i /><i /></div><ul>{s.items.map(t => <li key={t}><span aria-hidden="true"><Icon name="check" /></span>{t}</li>)}</ul></div></div><p className="es-related"><span>{s.relatedLabel}</span>{s.related.map(([t, i]) => <Link key={i} to={i}>{t}<Icon name="arr" /></Link>)}</p></div></section>;
}
const re = "Sales & Estimating Automation: RFQ to Quote, Takeoff & Order Entry | Star Software",
  ne = {
    crumb: ["Home", "Teams", "Sales & Estimating"],
    eyebrow: "For Sales & Estimating teams",
    title: "Quote in minutes, price with confidence, and answer every RFQ first",
    text: "Star AI Bots read the RFQs, drawings and purchase orders your team gets every day, match each line to your catalogue, apply your pricing and margin rules, and hand your reps a ready-to-send quote. When the PO arrives, it becomes a sales order without anyone re-typing it.",
    ctas: [["Run a free pilot on your own RFQs →", "#pilot"], ["See 14 use cases", "#use-cases"]],
    rolesLabel: "Built for",
    roles: ["Inside sales", "Outside sales", "Estimators", "Order desk", "Sales managers"],
    trust: "Works with INVEX, STRATIX, eSTELPLAN, SAP, Infor, NetSuite, Dynamics, Sage, Salesforce and HubSpot. Ten years building automation for metals service centres and distributors.",
    console: {
      label: "Animated example: an RFQ email is read, each line is matched to a catalogue item and priced, and a quote is sent in under two minutes",
      top: "Sales inbox → Quote",
      live: "Bot working",
      from: "From: buyer@fabshop-example.com",
      subject: "Subject: RFQ – need by Friday, job #4471",
      body: `Pls quote:
10 pcs 1/2 x 48 x 96 A36 PL
40' 4" sch 40 A106B smls, cut to 4 x 10'
6 ea 2x2x1/4 angle 20' galv
Need MTRs + domestic melt`,
      lines: [{
        raw: "1/2 x 48 x 96 A36 PL",
        item: "PL-A36-0500-4896",
        sub: 'Plate A36, 0.500" × 48" × 96"',
        tag: "98% match",
        tone: "ok",
        price: "$1,842.60"
      }, {
        raw: `4" sch40 A106B, cut 4×10'`,
        item: "PIPE-A106B-4-S40",
        sub: "+ saw cut × 3, processing added",
        tag: "Processing priced",
        tone: "acc",
        price: "$1,126.40"
      }, {
        raw: "2x2x1/4 angle galv",
        item: "ANG-2X2X025-G",
        sub: "Low stock: 4 of 6 at Branch 2",
        tag: "Check availability",
        tone: "warn",
        price: "$389.70"
      }, {
        raw: "MTRs + domestic melt",
        item: "Spec captured",
        sub: "Cert required · Melted & manufactured in USA",
        tag: "Added to quote terms",
        tone: "ok",
        price: "—"
      }],
      margin: "Margin 22.4% ✓",
      total: "$3,358.70",
      created: "Quote Q-10482 created in ERP · CRM updated",
      sent: "Sent to customer ✓"
    }
  },
  oe = [{
    value: "95%",
    label: "of document lines processed with no manual entry",
    source: "Star automation rate, INVEX deployments"
  }, {
    value: "3×",
    label: "faster processing than manual entry",
    source: "Star INVEX automation results"
  }, {
    value: "50%",
    label: "lower processing cost",
    source: "Star INVEX automation results"
  }, {
    value: "<15 min",
    label: "from RFQ email to draft quote on routine requests",
    source: "Target for pilot"
  }, {
    value: "24/7",
    label: "support with a night-shift team",
    source: "Star Software"
  }, {
    value: "10 yrs",
    label: "building automation for metals ERPs",
    source: "Invera partner since 2015"
  }],
  le = {
    heading: "What is sales and estimating automation?",
    html: "<strong>Sales and estimating automation</strong> uses AI agents to do the repetitive part of quoting and order entry: reading RFQs, drawings and customer purchase orders, matching each requested item to the seller's catalogue, applying price books, surcharges, processing costs and margin rules, and creating the quote or sales order in the ERP. People still own the decision and the customer relationship. The bot removes the re-typing, looking up and chasing, so a quote that took 45 minutes to build takes a few minutes to review.",
    takeaways: ["Answer RFQs the same day, often within the hour", "Stop margin leaks from stale prices and missed surcharges", "Catch spec, cert and melt requirements before you quote", "Turn won quotes into sales orders with no re-keying", "Keep your ERP and CRM as the system of record", "Use your own quote history to price and prioritise"]
  },
  de = {
    kicker: "Find your role",
    heading: "Your day today, and your day with Star",
    lede: "Sales and estimating is not one job. Pick yours and see what changes.",
    todayLabel: "Today",
    withLabel: "With Star",
    items: [{
      id: "inside",
      tab: "Inside sales",
      today: {
        title: "Forty RFQs before lunch, most of them shorthand",
        items: ["Copying lines from emails and PDFs into the quote screen one by one", 'Translating "1/2 PL A36 4x8" and customer part numbers into item codes', "Checking stock in one screen and price in another", "The big RFQ sits until the small ones are cleared, and the customer buys elsewhere"]
      },
      with: {
        title: "Every RFQ arrives as a priced draft",
        items: ["Lines are read, matched and priced before you open the email", "Only uncertain lines are flagged, with the bot's best guesses", "Stock, branch and lead time shown beside each line", "RFQs ranked by value and due date so the right one is answered first"]
      },
      metrics: [["30–45 → 5 min", "per routine quote"], ["2–3×", "quotes per rep per day"]]
    }, {
      id: "est",
      tab: "Estimators",
      today: {
        title: "Bid packages that take days to read",
        items: ["Paging through drawings, specs and addenda to build a material list", "Manual takeoff into spreadsheets, then re-keying into the ERP", "Chasing the latest mill and vendor prices before you can cost the job", "Processing, freight and margin worked out by hand on every bid"]
      },
      with: {
        title: "A BOM and cost build-up ready to check",
        items: ["Documents auto-classified: drawings, specs, terms, schedules", "Drawing analysis extracts parts, sizes and quantities into a BOM linked to the page it came from", "Material cost pulled from your price book and vendor quotes; processing and labour added by rule", "Price-for-margin calculator and a clean quote PDF at the end"]
      },
      metrics: [["Days → hours", "for multi-drawing bids"], ["Every line", "traceable to its source page"]]
    }, {
      id: "order",
      tab: "Order desk / CSR",
      today: {
        title: "The PO arrives and the typing starts again",
        items: ["Re-entering the customer PO even though you quoted it last week", "Finding that the PO price, quantity or spec does not match the quote", "Revised POs and change orders that overwrite each other", "Writing order acknowledgements by hand, specs missing"]
      },
      with: {
        title: "PO to sales order, checked against the quote",
        items: ["PO read, matched to the open quote and converted to a sales order", "Price, quantity, spec and ship-date differences flagged before release", "Revisions compared line by line, only the changes applied", "Acknowledgement generated with specs and terms printed, and emailed"]
      },
      metrics: [["Minutes", "from PO email to order in ERP"], ["Zero", "re-keyed lines on clean POs"]]
    }, {
      id: "outside",
      tab: "Outside sales",
      today: {
        title: "Selling from the truck, quoting from memory",
        items: ["Customers text or email you directly; requests sit in your inbox", "No quick way to see what this customer paid last time", "Quotes go out and nobody follows up", "CRM is always a week behind"]
      },
      with: {
        title: "Forward it and keep driving",
        items: ["Forward any request to the bot; a draft quote comes back for approval", "Last price, last quote and win/loss shown for each item and customer", "Automatic follow-ups on open quotes at the intervals you set", "Every quote and order logged in Salesforce or HubSpot"]
      },
      metrics: [["Same day", "response from the field"], ["100%", "of quotes followed up"]]
    }, {
      id: "mgr",
      tab: "Sales managers",
      today: {
        title: "You find out about lost deals after they are lost",
        items: ["No count of how many RFQs came in, or how many never got a quote", "Discounts and margin vary by rep with no visibility", "Price changes in the price book do not reach open orders", "Hiring is the only way to handle more volume"]
      },
      with: {
        title: "A live view of the whole funnel",
        items: ["RFQ volume, response time, quote value and hit rate by rep, customer and product", "Margin floors enforced, exceptions routed to you for approval", "Price book changes pushed to open sales orders by rule", "Handle seasonal spikes without adding headcount"]
      },
      metrics: [["Every RFQ", "counted and tracked"], ["Margin floor", "enforced on every quote"]]
    }],
    note: "Time figures are typical ranges from manual quoting workflows and pilot targets; your baseline is measured during the pilot."
  },
  ce = {
    kicker: "Sound familiar?",
    heading: "Six problems every sales & estimating team knows",
    fixLabel: "Fix:",
    items: [{
      n: "01",
      title: "Slow quotes lose orders",
      text: "Buyers send the same RFQ to three or four suppliers. The first credible price usually wins, and a manual quote can take hours to come back.",
      fix: "RFQs become priced drafts as they arrive, ranked by value and due date."
    }, {
      n: "02",
      title: "Customer language ≠ your item master",
      text: '"4 in sch 40 smls", "1/2 PL", a customer part number, a description from a ten-year-old drawing. Someone has to translate every line.',
      fix: "Fuzzy matching against your catalogue, customer cross-references and past quotes."
    }, {
      n: "03",
      title: "Margin leaks you never see",
      text: "Old prices, forgotten surcharges, processing quoted at zero, freight left off. Small misses on many quotes add up.",
      fix: "Price book, surcharge and processing rules applied every time, with margin floors."
    }, {
      n: "04",
      title: "Specs buried in the fine print",
      text: "Certs required, domestic melt, DFARS, special tolerances or packaging. Miss one and you get a rejection, a return or an NCR.",
      fix: "Requirements pulled out of the RFQ and printed on the quote and acknowledgement."
    }, {
      n: "05",
      title: "Typing the same order twice",
      text: "You quoted it, they sent a PO, and now the order desk enters it again, sometimes with differences no one spots.",
      fix: "PO matched to the quote, differences flagged, sales order created automatically."
    }, {
      n: "06",
      title: "No idea what is in the pipeline",
      text: "RFQs live in personal inboxes. Nobody can say how many came in, how many were quoted, or why deals were lost.",
      fix: "Every RFQ, quote and order tracked, with response time and hit rate dashboards."
    }]
  },
  he = {
    kicker: "Before and after",
    heading: "Manual quoting vs. Star AI Bots",
    cols: ["Step", "Manual today", "With Star"],
    rows: [["Pick up the RFQ", "Whoever sees the email first", "Captured from inbox, portal or folder; logged and assigned"], ["Read lines and attachments", "Copy-paste from PDF, Excel, email body", "Extracted automatically, including shorthand and tables"], ["Find the item", "Search by memory and item lookups", "Fuzzy-matched to item master and customer part numbers, with confidence score"], ["Price it", "Price book, spreadsheets, calls to purchasing", "Price book, contract price, surcharge, processing and freight rules applied"], ["Check stock and lead time", "Separate ERP screens per branch", "Shown beside each line; alternates suggested"], ["Capture specs and terms", "Easy to miss", "Extracted, printed on quote, carried to the order"], ["Send and follow up", "Manual email; follow-up if someone remembers", "Quote PDF emailed; follow-ups scheduled; CRM updated"], ["PO to sales order", "Re-keyed by the order desk", "Matched to the quote, checked, created in the ERP"]],
    time: ["Typical time per routine quote", "30–45 minutes", "About 5 minutes of review"]
  },
  ue = {
    kicker: "How it works",
    heading: "From RFQ to sent quote in five steps",
    lede: "The bot works inside the tools you already use. Your ERP stays the system of record; nothing is sent to a customer without the approval rules you set.",
    steps: [{
      title: "Capture",
      text: "Watches the sales inbox, web forms, portals and shared folders. Picks up emails, PDFs, Excel files, scans and drawings."
    }, {
      title: "Understand",
      text: "Reads every line, even shorthand and tables, and pulls grade, size, quantity, finish, processing, due date and spec requirements."
    }, {
      title: "Match",
      text: "Matches lines to your item master and customer part numbers using fuzzy search and your quote history. Uncertain lines are flagged."
    }, {
      title: "Price",
      text: "Applies price books, contract pricing, surcharges, processing, freight and margin floors. Checks stock and lead time in the ERP."
    }, {
      title: "Review & send",
      text: "The rep approves the draft. The quote is created in the ERP, emailed, logged in the CRM and followed up. Won quotes convert to orders."
    }]
  },
  me = {
    kicker: "Use cases",
    heading: "From the everyday RFQ to the bid package nobody wants to open",
    lede: "Start with the simple wins in week one. Add the complex ones as the bot learns your catalogue, customers and pricing.",
    groups: [{
      id: "simple",
      tab: "Simple: quick wins (7)",
      level: "Simple",
      items: [{
        role: "Inside sales",
        title: "Email RFQ to draft quote",
        text: "A buyer pastes five lines into an email. The bot reads them, matches items, prices them and builds the quote in your ERP.",
        io: [`IN: "Qty 25 – 3/8 x 4 FB A36 20'"`, "OUT: FB-A36-0375-4 · 25 pcs · $612.50 · in stock"],
        result: "30 min → 3 min"
      }, {
        role: "Inside sales",
        title: "Shorthand and customer part numbers to your items",
        text: "Fuzzy search over your item master, customer cross-references and past quotes turns customer wording into the right SKU, with a confidence score.",
        io: ['"4 sch40 smls A106" → PIPE-A106B-4-S40 (97%)', '"CUST# 88-1043" → TUBE-A513-2X2X120 (from history)'],
        result: "No more item-code hunting"
      }, {
        role: "Order desk",
        title: "Customer PO to sales order",
        text: "The PO arrives by email. The bot reads it, links it to the open quote and creates the sales order, ready for release.",
        io: ["PO 7781 (PDF, 12 lines) → SO 220914 created", "Linked to Q-10482 · 0 lines re-keyed"],
        result: "Order entry in minutes"
      }, {
        role: "Outside sales",
        title: "Automatic quote follow-up",
        text: "Open quotes get a polite reminder at day 2 and day 5, written in your tone. Replies are routed back to the rep and the CRM is updated.",
        io: ["Q-10466 · $18,400 · no reply 48h → follow-up sent", 'Reply "PO coming Monday" → rep notified'],
        result: "Every quote followed up"
      }, {
        role: "Order desk",
        title: "Quote and order acknowledgement with specs",
        text: "Quotes and acknowledgements are generated from your template with the customer's spec, cert and packaging requirements printed, so nothing is lost on the way to the plant.",
        io: ["Ack SO 220914 · Specs: ASTM A36, MTR req'd", "Emailed to buyer + filed in ERP"],
        result: "Specs always on the paperwork"
      }, {
        role: "Sales managers",
        title: "Price book change to open orders",
        text: "When a price book is updated, open sales orders that should follow it are repriced by rule, with a change log and approval for exceptions.",
        io: ["Price book HR coil +$40/cwt → 37 open SOs", "34 repriced · 3 sent for approval (fixed-price)"],
        result: "No stale prices shipping"
      }, {
        role: "Inside sales",
        title: "Bulk orders from spreadsheets",
        text: "Customers send releases or order lists in Excel. The bot maps the columns once and creates the sales orders every time after that.",
        io: ["release_wk46.xlsx · 64 rows → 9 SOs by ship-to", "Mapping remembered for this customer"],
        result: "Hours of keying removed weekly"
      }]
    }, {
      id: "complex",
      tab: "Complex: where the margin is (7)",
      level: "Complex",
      items: [{
        role: "Estimators",
        title: "Drawing package to BOM and takeoff",
        text: "A 40-page bid set with drawings, specs and addenda. Documents are classified, parts and quantities are pulled from the drawings into a BOM, and each line links back to the page and callout it came from.",
        io: ["Bid set 41 pp → 6 drawings, 2 specs, 1 terms", "BOM 118 lines · 9 flagged for estimator review"],
        result: "Days of takeoff → hours of review"
      }, {
        role: "Estimators",
        title: "Processed parts: cut, burn, saw, slit, bend",
        text: "RFQs for processed parts need material plus processing. The bot calculates yield and drop, adds cutting, burning or sawing time from your rate tables, and prices the finished piece.",
        io: ['12 burned rings OD 30" ID 18" from 1" A572-50', "Plate 1x96x240 · nest yield 71% · burn 14.2 min/pc"],
        result: "Consistent processing cost on every quote"
      }, {
        role: "Inside sales",
        title: "Weight-based pricing and metal surcharges",
        text: 'Prices per cwt, per lb or per foot; alloy and scrap surcharges; "price in effect at time of shipment" terms. The bot converts units, applies the current surcharge and prints the right clause.',
        io: ["304 SS sheet 16ga · $/lb base + alloy surcharge Nov", "Weight 1,284 lb · surcharge line added · terms clause printed"],
        result: "No missed surcharge, no unit errors"
      }, {
        role: "Estimators",
        title: "Spec, certification and melt requirements",
        text: "DFARS, domestic melt, ASTM/ASME editions, PMI, NACE, special tolerances, packaging. Requirements hidden in RFQ text or terms are extracted, checked against what you can supply, and carried to the order and the plant.",
        io: ['RFQ terms p.7: "DFARS 252.225-7009, MTR EN 10204 3.1"', "→ flagged · stock filter: domestic heats only"],
        result: "Fewer rejections, returns and NCRs"
      }, {
        role: "Order desk",
        title: "Quote-to-PO mismatch and change orders",
        text: "The PO says 1,200 ft, the quote said 1,000. The price is last month's. A revised PO arrives two days later. The bot compares every version and shows only what changed.",
        io: ["PO 7781 rev B vs rev A vs Q-10482", "Line 4 qty 1000→1200 · line 7 price below quote · hold"],
        result: "Errors caught before release"
      }, {
        role: "Sales managers",
        title: "Pricing from your own history",
        text: "For each line the bot shows what this customer paid, what you quoted competitors' accounts, and what won or lost. Suggested price respects your margin floor and recent market moves.",
        io: ["Customer A · HR plate · last 6 quotes: won 4 @ 19–21%", "Suggested 20.5% · floor 17% · approval if below"],
        result: "Higher hit rate without giving margin away"
      }, {
        role: "Order desk",
        title: "Multi-branch fulfilment and alternates",
        text: "When the quoted item is short at one branch, the bot checks other branches, suggests a substitute grade or size that meets the spec, and splits the order if the customer allows.",
        io: ["ANG-2X2X025-G short 2 pcs at Br 2", "→ 2 from Br 5 (transfer) · or sub ANG-2X2X025 + galv"],
        result: "Fewer lost lines, faster promise dates"
      }]
    }]
  },
  pe = {
    kicker: "By industry",
    heading: "Built for how your industry quotes",
    hardLabel: "What makes it hard",
    doesLabel: "What Star does",
    items: [{
      id: "ssc",
      tab: "Metals service centres",
      hard: "Shorthand descriptions, weight-based pricing, surcharges, processing (slitting, cut-to-length, burning, sawing), heat and cert requirements, and multiple branches.",
      does: "Reads shorthand into grade/size/finish, prices by cwt or lb with surcharges, adds processing from rate tables, filters stock by spec, and works natively with INVEX, STRATIX and eSTELPLAN."
    }, {
      id: "pvf",
      tab: "Pipe, valves & fittings",
      hard: "Long RFQs from contractors and EPCs with hundreds of lines, schedule/class/end-type variations, ASME/ASTM editions, NACE and PMI requirements, and frequent revisions.",
      does: "Normalises size, schedule, class and end connection, matches to your catalogue, flags requirements per line, and compares revised RFQs so you re-quote only what changed."
    }, {
      id: "fab",
      tab: "Fabrication & construction",
      hard: "Bid packages with drawings, specs, schedules and contract terms; quantities live in drawings, and bid deadlines are tight.",
      does: "Classifies the package, extracts members and quantities into a BOM, links every line to its drawing, costs material and labour, and produces the bid summary for the estimator to finalise."
    }, {
      id: "mfg",
      tab: "General manufacturing",
      hard: "Engineered-to-order and configured products, customer drawings, BOM roll-ups, routing and labour estimates, and blanket POs with releases.",
      does: "Matches customer parts to your parts or nearest prior job, rolls up material and routing cost, applies margin, and converts blanket releases to sales orders automatically."
    }, {
      id: "dist",
      tab: "Wholesale distribution",
      hard: "High volume of small orders, thousands of SKUs, customer-specific pricing, substitutions and drop-ship.",
      does: "Maps descriptions and customer part numbers to SKUs, applies contract pricing, suggests substitutes, creates drop-ship POs and sends acknowledgements, at any volume."
    }]
  },
  xe = {
    kicker: "Calculate your benefit",
    heading: "What would faster quoting be worth to your team?",
    lede: "Move the sliders to your numbers. The model assumes Star removes about 85% of the manual effort on each quote and that faster responses lift your hit rate modestly.",
    fields: [{
      id: "q",
      label: "RFQs received per month",
      min: 50,
      max: 5e3,
      step: 50,
      value: 600
    }, {
      id: "m",
      label: "Minutes to build one quote today",
      min: 5,
      max: 180,
      step: 5,
      value: 35
    }, {
      id: "c",
      label: "Loaded cost per hour (USD)",
      min: 20,
      max: 120,
      step: 5,
      value: 45
    }, {
      id: "v",
      label: "Average quote value (USD)",
      min: 500,
      max: 5e4,
      step: 500,
      value: 4e3
    }, {
      id: "w",
      label: "Current hit rate (%)",
      min: 5,
      max: 60,
      step: 1,
      value: 25
    }, {
      id: "u",
      label: "Hit-rate lift from faster response (points)",
      min: 0,
      max: 10,
      step: 1,
      value: 2
    }],
    out: {
      hours: "Hours returned to your team each year",
      labour: "Labour value of time saved / year",
      fte: "Full-time equivalents freed",
      orders: "Extra orders won / year",
      revenue: "Extra revenue / year",
      response: ["Median response time", "hours → minutes"]
    },
    note: "Estimate for planning only. 1 FTE = 1,880 hours. Your real baseline and results are measured in the free pilot on your own RFQs."
  },
  ge = {
    kicker: "From the field",
    heading: "What sales teams are asking us to solve",
    lede: "These come from recent projects and conversations with metals and distribution companies. Names are withheld until customers approve publication.",
    items: [{
      who: "Large metals service-centre group · RFQ to quote",
      quote: '"Quote automation is a priority. Show us how it handles our unstructured RFQ emails."',
      text: "Star scoped a proof of concept and shared an RFQ-to-quote architecture that uses fuzzy search to match unstructured RFQ text to the item master, validated against the group's real RFQ emails and API."
    }, {
      who: "Same group, carbon general line · processed parts",
      quote: `"We heard you're working on a sales automation tool for processed parts. Can we see a demo?"`,
      text: "Processed-parts quoting (material plus cutting, burning and sawing) is where reps lose the most time, and where pricing rules matter most."
    }, {
      who: "Pipe and tube distributor · quote entry",
      quote: '"Here is our list of musts for quote entry. Get as close to 100% as possible."',
      text: "The sales team documented every action they rely on when entering a quote. Star mapped each one into the ERP's native quote screen so reps keep their speed after a system change."
    }, {
      who: "Flat-rolled steel processor · open-order pricing",
      quote: '"We need open sales orders to update automatically when pricing changes in the metal price book."',
      text: "Star delivered a solution proposal for rule-based repricing of open orders from the price book, with exceptions for fixed-price contracts."
    }, {
      who: "Specialty steel group · quotes and acknowledgements",
      quote: '"Specs must print on every quote and sales acknowledgement."',
      text: "Star maintains the quote and acknowledgement documents so customer specs are always carried through. When a change dropped them, they were restored the same day."
    }, {
      who: "Steel service centre · SO automation",
      quote: '"Let us create sales orders from Excel instead of typing them."',
      text: "Star built sales-order creation from spreadsheets and a custom entry screen, plus mass SO cost updates and a sales dashboard, integrated with the ERP."
    }]
  },
  je = {
    kicker: "Supporting documents",
    heading: "See the detail before you talk to us",
    lede: "Ask for any of these during your pilot call.",
    items: [{
      type: "PDF",
      title: "RFQ-to-Quote architecture",
      text: "How RFQs are captured, parsed and fuzzy-matched to your item master, and where people review."
    }, {
      type: "DOC",
      title: "Estimating platform scope",
      text: "Document intelligence, drawing analysis, BOM preview, cost estimation and RFQ hub screens."
    }, {
      type: "PPT",
      title: "INVEX automation overview",
      text: "Results across Star deployments: 95% automation rate, 3× faster processing, 50% lower cost."
    }, {
      type: "PDF",
      title: "ERP interfaces and SO automation",
      text: "Sales order creation from Excel, mass SO cost updates, price book and sales dashboards."
    }, {
      type: "PDF",
      title: "Pilot plan and success metrics",
      text: 'How we baseline your quote time, hit rate and accuracy, and what "done" looks like.'
    }, {
      type: "PDF",
      title: "Security and data handling",
      text: "Where documents are processed and stored, access control and audit trail."
    }]
  },
  fe = {
    kicker: "Integrations",
    heading: "Works with your ERP and CRM",
    lede: "Quotes and orders are created in your system of record. Star reads item masters, price books, stock and customer data from it.",
    erp: ["INVEX", "STRATIX", "eSTELPLAN", "SAP", "Infor", "NetSuite", "Microsoft Dynamics", "Sage", "Acumatica"],
    crm: ["Salesforce", "HubSpot"],
    inputs: ["Outlook / Microsoft 365", "Gmail", "Excel / CSV", "REST API"]
  },
  ye = {
    kicker: "FAQ",
    heading: "Questions sales and estimating teams ask",
    items: [{
      id: "f1",
      question: "What is RFQ-to-quote automation?",
      html: "<p>RFQ-to-quote automation uses AI to read a request for quote (from email, PDF, Excel or a portal), extract each requested item, match it to the seller's catalogue, apply pricing rules and create a draft quote in the ERP for a person to approve and send.</p>"
    }, {
      id: "f2",
      question: 'How does AI read shorthand like "1/2 x 48 x 96 A36 PL"?',
      html: "<p>The model is trained on metals and industrial product language. It splits a line into product form, grade, dimensions, finish and quantity, then uses fuzzy search over your item master, customer cross-references and past quotes to find the closest match and gives a confidence score. Low-confidence lines are flagged for review.</p>"
    }, {
      id: "f3",
      question: "Can it read drawings for estimating?",
      html: "<p>Yes. Bid packages are classified into drawings, specs and terms. The drawing analysis extracts parts, sizes and quantities into a BOM, and each line links to the drawing and callout it came from so the estimator can verify it quickly.</p>"
    }, {
      id: "f4",
      question: "Does it replace our estimators or sales reps?",
      html: "<p>No. It removes reading, re-typing, lookups and chasing. Reps and estimators review, adjust and approve. Most teams use the time to answer more RFQs and spend more time with customers.</p>"
    }, {
      id: "f5",
      question: "How fast can we quote with Star?",
      html: "<p>Routine RFQs typically become a priced draft within minutes of arriving, and review takes a few minutes. Complex bid packages move from days of takeoff to hours of review. Your actual numbers are measured in the pilot.</p>"
    }, {
      id: "f6",
      question: "How does it handle metal surcharges and weight-based pricing?",
      html: "<p>Star applies your price book in the unit you sell in (per cwt, lb, ft or piece), converts quantities to weight, adds the current alloy or scrap surcharge as a separate line or built into the price, and prints the terms clause you use.</p>"
    }, {
      id: "f7",
      question: "Can it price processing such as cutting, burning, sawing or slitting?",
      html: "<p>Yes. Processing is priced from your rate tables and machine times, including yield and drop, setup charges and minimums.</p>"
    }, {
      id: "f8",
      question: "How does it catch spec and certification requirements?",
      html: "<p>Requirements such as MTRs, EN 10204 3.1, DFARS, domestic melt, ASTM/ASME editions, PMI, NACE, tolerances and packaging are extracted from the RFQ body, attachments and terms, shown on the quote, and carried to the sales order and acknowledgement.</p>"
    }, {
      id: "f9",
      question: "What happens when the customer PO arrives?",
      html: "<p>The PO is read and matched to the open quote. Price, quantity, spec and date differences are flagged. Clean POs become sales orders automatically; revised POs are compared line by line and only changes are applied.</p>"
    }, {
      id: "f10",
      question: "Which ERPs and CRMs does it work with?",
      html: "<p>INVEX, STRATIX, eSTELPLAN, SAP, Infor, NetSuite, Microsoft Dynamics, Sage and Acumatica, plus Salesforce and HubSpot. Other systems connect through APIs, database integration or file exchange.</p>"
    }, {
      id: "f11",
      question: "Will it follow up on quotes automatically?",
      html: "<p>Yes. You set the schedule and tone. The bot sends reminders on open quotes, routes replies to the rep and logs everything in the CRM.</p>"
    }, {
      id: "f12",
      question: "How does it protect margin?",
      html: "<p>Margin floors and discount limits are enforced on every quote. Anything below the floor is routed for approval. Suggested prices use your own win/loss history for that customer and product.</p>"
    }, {
      id: "f13",
      question: "How long does it take to go live?",
      html: "<p>A pilot on your own RFQs and POs usually starts within a couple of weeks of receiving sample documents and ERP access. Simple use cases go first; complex ones are added as the bot learns your catalogue.</p>"
    }, {
      id: "f14",
      question: "Is our pricing data secure?",
      html: "<p>Documents and pricing are processed under access control with a full audit trail. Data handling, hosting and retention are agreed with your IT team before go-live.</p>"
    }, {
      id: "f15",
      question: "How is Star different from generic OCR or order-entry tools?",
      html: "<p>Star is built for metals, distribution and manufacturing: it understands grades, sizes, processing, surcharges, certs and heat traceability, and has worked inside metals ERPs such as INVEX and STRATIX for ten years. It also uses your history to verify and price, not just to extract text.</p>"
    }]
  },
  be = {
    heading: "Send us 20 of last month's RFQs",
    text: "We will run them through Star and show you the drafts, the match rate and the time saved, on your catalogue and your pricing rules. No cost, no commitment.",
    cta: ["Start a free pilot →", "/#contact"],
    items: ["Your own RFQs, POs and drawings", "Match rate and accuracy report", "Baseline vs. Star time per quote", "ERP and CRM integration plan", "24/7 support from day one"],
    relatedLabel: "Related:",
    related: [["Sales order automation", "/sales-order-automation"], ["RFQ to quote", "/rfq-to-quote"], ["Quality & compliance", "/quality-compliance-automation"], ["Procurement automation", "/procurement-automation"]]
  },
  x = {
    title: re,
    hero: ne,
    stats: oe,
    answer: le,
    roles: de,
    pains: ce,
    compare: he,
    how: ue,
    useCases: me,
    industries: pe,
    roi: xe,
    proof: ge,
    docs: je,
    integrations: fe,
    faq: ye,
    pilot: be
  };
function Qe() {
  return <CertPage title={x.title} className="est-x"><D hero={x.hero} stats={x.stats} /><H answer={x.answer} /><W roles={x.roles} /><U pains={x.pains} /><G compare={x.compare} /><K how={x.how} /><CC useCases={x.useCases} /><J industries={x.industries} /><Ee roi={x.roi} /><Se proof={x.proof} /><Te docs={x.docs} /><Ae integrations={x.integrations} /><PageFaq faq={x.faq} label="sales and estimating automation" /><Ie pilot={x.pilot} /></CertPage>;
}
export default Qe;
