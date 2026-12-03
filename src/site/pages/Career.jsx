// Ported from the live site (starsoftware.co), chunk Career-5WWzmd5Q.js.
import { useId, useState } from 'react';
import { ArrowRight, Clock, Mail, MapPin, Users, Sparkles, FileUp, HeartHandshake } from 'lucide-react';
import { unsplash } from '../aboutData';
import { Breadcrumb, TRAILS } from '../Breadcrumb';
import { usePageMeta, CAREER_FILE_TYPES, sendForm, CAREER_FORM } from '../core';
import { Navbar, Footer } from '../Footer';
import './Career.page.css';

/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/ /**
   * @license lucide-react v1.40.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */const h = "info@starsoftware.co",
  U = 10 * 1024 * 1024,
  Y = /\.(pdf|txt)$/i,
  H = [{
    icon: Users,
    title: "People first",
    text: "Beyond our products and services, it is our people who make Star Software what it is. We have grown on their talents, strengths and loyalty."
  }, {
    icon: Sparkles,
    title: "More than the job description",
    text: "We hire people who can contribute above and beyond their technical or marketing skills, and who relate to the values we work by."
  }, {
    icon: HeartHandshake,
    title: "Professional, and friendly",
    text: "A professional, committed, focused and dedicated team, in a friendly, fun and family-oriented environment."
  }, {
    icon: Clock,
    title: "Pay and flexibility",
    text: "A competitive salary and benefits, with a flexible work schedule."
  }],
  G = [{
    country: "India",
    city: "Bhopal, Madhya Pradesh",
    line: "35, Sector A, Govindpura Industrial Area"
  }, {
    country: "Canada",
    city: "Montreal, Quebec",
    line: "4333 St. Catherine West, Suite 201"
  }],
  Q = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function X() {
  const s = useId(),
    [a, m] = useState({
      name: "",
      email: "",
      position: ""
    }),
    [r, g] = useState(null),
    [C, c] = useState(false),
    [S, o] = useState(""),
    [d, k] = useState({}),
    [x, j] = useState(false),
    [f, $] = useState(null),
    p = n => m(l => ({
      ...l,
      [n.target.name]: n.target.value
    })),
    A = () => {
      const n = [`Name: ${a.name.trim()}`, `Email: ${a.email.trim()}`, `Position: ${a.position.trim()}`, "", `CV attached: ${(r == null ? void 0 : r.name) || ""}`];
      return `mailto:${h}?subject=${encodeURIComponent(`Application: ${a.position.trim()}`)}&body=${encodeURIComponent(n.join(`
`))}`;
    },
    M = async n => {
      if (n.preventDefault(), x) return;
      const l = {},
        i = [];
      if (a.name.trim() || (l.name = true, i.push("your name")), Q.test(a.email.trim()) || (l.email = true, i.push("a valid email")), a.position.trim() || (l.position = true, i.push("the position")), r || (l.file = true, i.push("your CV")), k(l), r && !Y.test(r.name)) {
        o("Please send your CV as a PDF.");
        return;
      }
      if (r && r.size > U) {
        o("That file is larger than 10 MB. Please send a smaller CV.");
        return;
      }
      if (i.length) {
        o(`Add ${i.length > 1 ? `${i.slice(0, -1).join(", ")} and ${i[i.length - 1]}` : i[0]} to apply.`);
        return;
      }
      o(""), j(true);
      const {
        sent: F
      } = await sendForm(CAREER_FORM, {
        name: a.name.trim(),
        email: a.email.trim(),
        position: a.position.trim(),
        file: r,
        label: "Career: apply now"
      });
      j(false), $(F ? "sent" : "failed");
    };
  return f === "sent" ? <div className="cr-form cr-done" role="status"><span className="cr-done-ic"><Mail size={24} aria-hidden="true" /></span><h3>Thanks, your application is with us</h3><p>We have your details and CV. If you are a good fit, we will be in touch soon.</p></div> : f === "failed" ? <div className="cr-form cr-done" role="status"><span className="cr-done-ic"><Mail size={24} aria-hidden="true" /></span><h3>Your application couldn’t be sent</h3><p>Please <a href={A()}>send it by email</a> to <b>{h}</b> instead, with <b>{r.name}</b> attached.</p></div> : <form className="cr-form" noValidate={true} onSubmit={M}><p className="cr-form-h">Apply now</p><p className="cr-form-sub">Submit your information, and if you are a good fit, we will be in touch soon. Fields marked <i aria-hidden="true">*</i> are required.</p><div className="cr-row"><label className="cr-f" htmlFor={`${s}-name`}><span>Name<i aria-hidden="true">*</i></span><input id={`${s}-name`} name="name" required={true} aria-required="true" autoComplete="name" placeholder="Your full name" value={a.name} onChange={p} aria-invalid={d.name || void 0} /></label><label className="cr-f" htmlFor={`${s}-email`}><span>Email<i aria-hidden="true">*</i></span><input id={`${s}-email`} name="email" required={true} aria-required="true" type="email" autoComplete="email" placeholder="you@email.com" value={a.email} onChange={p} aria-invalid={d.email || void 0} /></label></div><label className="cr-f" htmlFor={`${s}-position`}><span>Position<i aria-hidden="true">*</i></span><input id={`${s}-position`} name="position" required={true} aria-required="true" placeholder="The role you are applying for" value={a.position} onChange={p} aria-invalid={d.position || void 0} /></label><label className={`cr-drop${C ? " is-drag" : ""}${r ? " has-file" : ""}`} onDragEnter={() => c(true)} onDragOver={() => c(true)} onDragLeave={() => c(false)} onDrop={() => c(false)}><input type="file" accept={CAREER_FILE_TYPES} aria-invalid={d.file || void 0} onChange={n => g(n.target.files[0] || null)} /><span className="cr-drop-ic"><FileUp size={20} aria-hidden="true" /></span><b>{r ? r.name : <>Drop your CV here or <u>choose a file</u></>}</b><small>PDF, up to 10 MB</small></label><p className="cr-error" role="alert">{S}</p><button type="submit" className="cr-submit" disabled={x}>Apply now <ArrowRight size={18} aria-hidden="true" /></button></form>;
}
function se() {
  return usePageMeta("Career at Star Software: Where Talent Meets Culture"), <div className="cr-page"><Navbar variant="solid" /><main><section className="cr-hero"><div className="cr-wrap"><Breadcrumb trail={TRAILS.company("Career")} className="cr-crumbs" /><p className="cr-k"><i aria-hidden="true" />Career at Star Software</p><h1>Where talent <em>meets culture.</em></h1><p className="cr-lede">Our products and services are excellent, but it is our people who make Star Software the company it is. We look for people who relate to our values and want to build their career with us.</p><a className="cr-cta" href="#apply">Apply now <ArrowRight size={18} aria-hidden="true" /></a></div><div className="cr-collage" aria-hidden="true"><img className="cr-ph cr-ph-1" src={unsplash("photo-1552664730-d307ca884978", 720)} alt="" /><img className="cr-ph cr-ph-2" src={unsplash("photo-1543269865-cbf427effbad", 520)} alt="" /><img className="cr-ph cr-ph-3" src={unsplash("photo-1600880292203-757bb62b4baf", 520)} alt="" /><span className="cr-chip cr-chip-1"><Clock size={16} /> Flexible work schedule</span><span className="cr-chip cr-chip-2"><MapPin size={16} /> Bhopal · Montreal</span></div></section><section className="cr-sec"><div className="cr-wrap"><p className="cr-k">Why Star Software</p><h2>A team you grow with.</h2><div className="cr-reasons">{H.map(({
              icon: CS,
              title: a,
              text: m
            }) => <article key={a} className="cr-reason"><span className="cr-ic"><CS size={20} aria-hidden="true" /></span><h3>{a}</h3><p>{m}</p></article>)}</div></div></section><section className="cr-sec cr-sec-soft"><div className="cr-wrap"><p className="cr-k">Where we work</p><h2>Two offices, one team.</h2><div className="cr-offices">{G.map(s => <div key={s.country} className="cr-office"><span className="cr-ic"><MapPin size={18} aria-hidden="true" /></span><div><b>{s.country}</b><span>{s.line}</span><span>{s.city}</span></div></div>)}</div></div></section><section className="cr-sec cr-apply" id="apply"><div className="cr-wrap cr-split"><div><p className="cr-k">Open applications</p><h2>Tell us the role you want.</h2><p className="cr-p">We do not list fixed openings. Send your details and CV with the position you are interested in, and we will reach out if there is a fit.</p><p className="cr-p cr-alt">Prefer email? Write to <a href={`mailto:${h}`}>{h}</a>.</p></div><X /></div></section></main><Footer /></div>;
}
export default se;
