// Ported from the live site (starsoftware.co), chunk RollingNumber-7hofAw4S.js.
import { useRef, useState, useEffect } from 'react';

const p = 10,
  h = 140,
  g = 600;
function m(o) {
  const i = [...o.trim()],
    s = i.filter(e => /\d/.test(e)).length,
    c = s * h + g,
    r = [[]];
  let t = 0;
  for (const e of i) {
    if (/\s/.test(e)) {
      r[r.length - 1].length && r.push([]);
      continue;
    }
    const n = r[r.length - 1];
    if (/\d/.test(e)) {
      n.push({
        digit: Number(e),
        delay: t * h
      }), t += 1;
      continue;
    }
    const l = t === 0 ? 0 : t < s ? t * h : c,
      d = n[n.length - 1];
    d && d.text !== void 0 && d.delay === l ? d.text += e : n.push({
      text: e,
      delay: l
    });
  }
  return r.filter(e => e.length);
}
function buildRoller(o, i) {
  const s = (t, e, n) => {
      const l = o.createElement(t);
      return e && (l.className = e), n !== void 0 && (l.textContent = n), l;
    },
    c = s("span", "rn");
  c.append(s("span", "rn-sr", i));
  const r = s("span", "rn-visual");
  r.setAttribute("aria-hidden", "true");
  for (const t of m(i)) {
    const e = s("span", "rn-word");
    for (const n of t) {
      if (n.text !== void 0) {
        const a = s("span", "rn-sym", n.text);
        a.setAttribute("style", `--rn-delay: ${n.delay}ms`), e.append(a);
        continue;
      }
      const l = s("span", "rn-digit"),
        d = s("span", "rn-strip");
      d.setAttribute("style", `--rn-to: ${p + n.digit}; --rn-delay: ${n.delay}ms`);
      for (let a = 0; a < p * 2; a += 1) d.append(s("span", null, String(a % p)));
      l.append(d), e.append(l);
    }
    r.append(e);
  }
  return c.append(r), c;
}
function b(o) {
  const i = () => o.querySelectorAll(".rn:not(.rn--rolled)");
  if (!("IntersectionObserver" in window)) {
    const t = () => i().forEach(n => n.classList.add("rn--rolled"));
    t();
    const e = new MutationObserver(t);
    return e.observe(o, {
      childList: true,
      subtree: true
    }), () => e.disconnect();
  }
  const s = new IntersectionObserver(t => {
      for (const e of t) e.isIntersecting && (e.target.classList.add("rn--rolled"), s.unobserve(e.target));
    }, {
      threshold: .6
    }),
    c = () => i().forEach(t => s.observe(t));
  c();
  const r = new MutationObserver(c);
  return r.observe(o, {
    childList: true,
    subtree: true
  }), () => {
    s.disconnect(), r.disconnect();
  };
}
const y = Array.from({
  length: p * 2
}, (o, i) => i % p);
function RollingNumber({
  value: o,
  className: i = ""
}) {
  const s = useRef(null),
    [c, r] = useState(false);
  return useEffect(() => {
    const t = s.current;
    if (!t) return;
    if (!("IntersectionObserver" in window)) {
      r(true);
      return;
    }
    const e = new IntersectionObserver(([n]) => {
      n.isIntersecting && (r(true), e.disconnect());
    }, {
      threshold: .6
    });
    return e.observe(t), () => e.disconnect();
  }, []), <span ref={s} className={`rn${c ? " rn--rolled" : ""} ${i}`.trim()}><span className="rn-sr">{o}</span><span className="rn-visual" aria-hidden="true">{m(o).map((t, e) => <span key={e} className="rn-word">{t.map((n, l) => n.text !== void 0 ? <span key={l} className="rn-sym" style={{
          "--rn-delay": `${n.delay}ms`
        }}>{n.text}</span> : <span key={l} className="rn-digit"><span className="rn-strip" style={{
            "--rn-to": p + n.digit,
            "--rn-delay": `${n.delay}ms`
          }}>{y.map((d, a) => <span key={a}>{d}</span>)}</span></span>)}</span>)}</span></span>;
}
function useRollingNumbers(o, i) {
  useEffect(() => {
    if (o.current) return b(o.current);
  }, [o, i]);
}
export { RollingNumber, buildRoller, useRollingNumbers };
