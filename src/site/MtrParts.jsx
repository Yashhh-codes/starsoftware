// Ported from the live site (starsoftware.co), chunk MtrLanding-D8T2oP2R.js.
import { useRef, useState, useEffect } from 'react';
import { Check, ArrowRight, ScanText } from 'lucide-react';
import { useInView, usePrefersReducedMotion } from './useMotion';

/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/const pad2 = s => String(s).padStart(2, "0");
function MtEyebrow({
  children: s,
  dark: a = false
}) {
  return <p className={`mt-eyebrow${a ? " mt-eyebrow--dark" : ""}`}>{s}</p>;
}
function MtButton({
  href: s,
  children: a
}) {
  return <a className="mt-btn mt-btn--primary" href={s}><span>{a}</span><ArrowRight size={18} aria-hidden="true" /></a>;
}
function MtLogo({
  item: s,
  className: a = "",
  eager: t = false
}) {
  return s.logo ? <img className={`mt-logo ${a}`} src={s.logo} alt={s.name} loading={t ? "eager" : "lazy"} style={s.logoHeight ? {
    height: s.logoHeight
  } : void 0} /> : <span className={`mt-wordmark ${a}`}>{s.name}</span>;
}
function MtCustomers({
  items: s
}) {
  return <section className="mt-customers" aria-label="Customers"><div className="mt-wrap mt-customers-inner"><p className="mt-customers-label" data-reveal={true}>Trusted by teams at</p><ul className="mt-customers-list">{s.map((a, t) => <li key={a.name} data-reveal={true} style={{
          "--rv-delay": `${80 + t * 70}ms`
        }}><MtLogo item={a} /></li>)}</ul></div></section>;
}
function MtPartners({
  items: s,
  running: a = false
}) {
  return <section className={`mt-partners${a ? " mt-partners--running" : ""}`} aria-label="Integration partners"><div className="mt-wrap mt-partners-inner"><p className="mt-customers-label" data-reveal={true}>Works with</p>{a ? <div className="mt-marquee" data-reveal={true} style={{
        "--rv-delay": "80ms"
      }}><ul className="mt-marquee-track">{[0, 1].map(t => s.map(r => <li key={`${t}-${r.name}`} className="mt-partner" aria-hidden={t ? true : void 0}><MtLogo item={r} /></li>))}</ul></div> : <ul className="mt-partners-list">{s.map((t, r) => <li key={t.name} className="mt-partner" data-reveal={true} style={{
          "--rv-delay": `${r * 60}ms`
        }}><MtLogo item={t} /></li>)}</ul>}</div></section>;
}
function MtStage({
  copy: s,
  href: a
}) {
  const t = useRef(null),
    r = useInView(t, {
      threshold: .45,
      once: true
    }),
    h = usePrefersReducedMotion(),
    [l, o] = useState(0),
    i = s.list.length;
  return useEffect(() => {
    if (!r) return;
    if (h) {
      o(i);
      return;
    }
    if (l >= i) return;
    const c = setTimeout(() => o(n => n + 1), l === 0 ? 350 : 420);
    return () => clearTimeout(c);
  }, [r, l, i, h]), <section id="proof" className="mt-sec" aria-labelledby="mt-proof-title"><div className="mt-wrap"><div className="mt-proof" data-reveal="scale"><div className="mt-proof-copy"><MtEyebrow>{s.eyebrow}</MtEyebrow><h2 id="mt-proof-title" className="mt-h2">{s.title}</h2><p className="mt-lead">{s.text}</p><div className="mt-actions"><MtButton href={a}>{s.cta}</MtButton></div></div><div ref={t} className="mt-checklist"><div className="mt-checklist-head"><p className="mt-checklist-title">{s.listTitle}</p><span className="mt-checklist-count">{l}/{i} ready</span></div><span className="mt-checklist-bar" aria-hidden="true"><span style={{
              width: `${l / i * 100}%`
            }} /></span><ul>{s.list.map((c, n) => <li key={c} className={`mt-check${n < l ? " is-on" : ""}`}><span className="mt-check-box" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>{c}</li>)}</ul></div></div></div></section>;
}
function MtFinal({
  copy: s,
  href: a,
  icon: CT
}) {
  return <section className="mt-sec mt-sec--dark mt-final" aria-labelledby="mt-final-title"><div className="mt-final-bg" aria-hidden="true"><span className="mt-orb mt-orb--a" /><span className="mt-orb mt-orb--b" /></div><div className="mt-wrap mt-final-inner"><span className="mt-final-ic" data-reveal="scale" aria-hidden="true"><CT size={26} /></span><h2 id="mt-final-title" className="mt-h2 mt-h2--light" data-reveal={true}>{s.title}</h2><p className="mt-lead mt-lead--light" data-reveal={true} style={{
        "--rv-delay": "80ms"
      }}>{s.text}</p><div className="mt-actions mt-actions--center" data-reveal={true} style={{
        "--rv-delay": "160ms"
      }}><MtButton href={a}>{s.cta}</MtButton></div></div></section>;
}
export { MtLogo, MtCustomers, MtEyebrow, MtFinal, MtPartners, ScanText, MtStage, MtButton, pad2 };
