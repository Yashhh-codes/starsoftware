// Ported from the live site (starsoftware.co), chunk Contact-CM4L9KVD.js.
import { useId, useRef, useState } from 'react';
import { Phone, Mail, User, LoaderCircle, ArrowRight, Lock, MapPin, Building2 } from 'lucide-react';
import { Breadcrumb } from '../Breadcrumb';
import { usePageMeta, DEMO_PATH, CONTACT_ANCHOR, INFO_EMAIL, PhoneField, formatPhone, sendForm, REQUEST_FORM, phoneError, trackLead } from '../core';
import { Navbar, Footer } from '../Footer';
import './Contact.page.css';

const Y = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  Z = [{
    country: "India",
    lines: ["35, Sector A, Govindpura Industrial Area", "Bhopal, Madhya Pradesh 462023"]
  }, {
    country: "Canada",
    lines: ["4333 St. Catherine West, Suite 201", "Montreal, Quebec H3Z 1P9"]
  }],
  p = "+1 (254) 326-1661";
function $(a) {
  const t = {};
  a.name.trim().length < 2 && (t.name = "Please enter your name."), Y.test(a.email.trim()) || (t.email = "Please enter a valid email address.");
  const n = phoneError(a.country, a.phone);
  return n && (t.phone = n), a.company.trim().length < 2 && (t.company = "Please enter your company."), a.message.trim().length < 10 && (t.message = "Please tell us a little more (at least 10 characters)."), t;
}
function X(a) {
  const t = [a.message, "", `Name: ${a.name}`, `Email: ${a.email}`, `Phone: ${a.phone}`, `Company: ${a.company}`];
  return `mailto:${INFO_EMAIL}?subject=${encodeURIComponent(`Website enquiry from ${a.company}`)}&body=${encodeURIComponent(t.join(`
`))}`;
}
function te() {
  const a = useId(),
    t = useRef(null),
    [n, v] = useState({
      name: "",
      email: "",
      country: "IN",
      phone: "",
      company: "",
      message: ""
    }),
    [l, j] = useState({}),
    [P, F] = useState(false),
    [d, y] = useState(false),
    [h, w] = useState(null),
    [f, M] = useState(null);
  usePageMeta("Contact Star Software | Talk to us");
  const u = (s, r) => {
      const o = {
        ...n,
        [s]: r
      };
      v(o), P && j($(o));
    },
    E = s => r => u(s, r.target.value),
    k = async s => {
      var N, C;
      if (s.preventDefault(), d) return;
      const r = $(n);
      j(r), F(true);
      const o = Object.keys(r)[0];
      if (o) {
        (C = (N = t.current) == null ? void 0 : N.elements.namedItem(o)) == null || C.focus();
        return;
      }
      const g = {
        name: n.name.trim(),
        email: n.email.trim(),
        phone: formatPhone(n.country, n.phone),
        company: n.company.trim(),
        message: n.message.trim()
      };
      M(g), y(true);
      const {
        sent: b
      } = await sendForm(REQUEST_FORM, {
        ...g,
        label: "Contact (Talk to us)",
        hubspot: "contact"
      });
      w(b ? "sent" : "failed"), b && trackLead("contact"), y(false);
    },
    c = s => ({
      id: `${a}-${s}`,
      name: s,
      value: n[s],
      onChange: E(s),
      "aria-invalid": !!l[s],
      "aria-describedby": l[s] ? `${a}-${s}-error` : void 0
    }),
    m = s => l[s] && <p className="dm-error" id={`${a}-${s}-error`}>{l[s]}</p>;
  return <div className="ct-page"><Navbar variant="solid" /><main className="ct-main"><div className="ct-crumbs"><Breadcrumb trail={[["Contact"]]} /></div><div className="ct-wrap"><section className="ct-intro" aria-labelledby="ct-title"><p className="ct-k">Talk to us</p><h1 id="ct-title">How can we help?</h1><p className="ct-lead">Questions about Star, pricing or a project? Send us a message and our team will get back to you.</p><ul className="ct-alt"><li>Want to see Star on your documents? <a href={DEMO_PATH}>Book a demo</a></li><li>Have a document to try? <a href={CONTACT_ANCHOR}>Send a sample</a></li></ul><ul className="ct-reach"><li><span className="ct-ic"><Phone size={16} aria-hidden="true" /></span><a href={`tel:${p.replace(/[^\d+]/g, "")}`}>{p}</a></li><li><span className="ct-ic"><Mail size={16} aria-hidden="true" /></span><a href={`mailto:${INFO_EMAIL}`}>{INFO_EMAIL}</a></li></ul><div className="ct-offices">{Z.map(s => <address key={s.country}><b><MapPin size={14} aria-hidden="true" />{" "}{s.country}</b>{s.lines.map(r => <span key={r}>{r}</span>)}</address>)}</div></section><section className="ct-card" aria-label="Contact form">{h ? <div className="ct-done" role="status">{h === "sent" && <><h2>Thanks, your message is with us</h2><p>Our team will reply to <b>{f.email}</b>.</p></>}{h === "failed" && <><h2>Your message couldn’t be sent</h2><p>Please <a href={X(f)}>send it by email</a> instead, or call us on {p}.</p></>}</div> : <form ref={t} className="dm-form" noValidate={true} onSubmit={k}><div className="ct-row"><div className="dm-field"><label htmlFor={`${a}-name`}>Full name</label><div className="dm-input"><User size={17} aria-hidden="true" /><input {...c("name")} type="text" autoComplete="name" placeholder="Jane Cooper" /></div>{m("name")}</div><div className="dm-field"><label htmlFor={`${a}-email`}>Work email</label><div className="dm-input"><Mail size={17} aria-hidden="true" /><input {...c("email")} type="email" autoComplete="email" inputMode="email" placeholder="jane@company.com" /></div>{m("email")}</div></div><PhoneField id={`${a}-phone`} country={n.country} number={n.phone} onCountry={s => u("country", s)} onNumber={s => u("phone", s)} error={l.phone} /><div className="dm-field"><label htmlFor={`${a}-company`}>Company</label><div className="dm-input"><Building2 size={17} aria-hidden="true" /><input {...c("company")} type="text" autoComplete="organization" placeholder="Company name" /></div>{m("company")}</div><div className="dm-field"><label htmlFor={`${a}-message`}>Message</label><textarea {...c("message")} className="ct-textarea" rows={5} placeholder="How can we help?" />{m("message")}</div><button type="submit" className="dm-submit" disabled={d}>{d ? <><LoaderCircle size={18} className="dm-spin" aria-hidden="true" /> Sending…</> : <>Send message <ArrowRight size={18} aria-hidden="true" /></>}</button><p className="dm-note"><Lock size={13} aria-hidden="true" /> Used only to answer your message.</p></form>}</section></div></main><Footer /></div>;
}
export default te;
