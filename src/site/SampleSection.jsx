// Ported from the live site (starsoftware.co), chunk SampleSection-CjskjW73.js.
import { useState } from 'react';
import { DEMO_PATH, INFO_EMAIL, sendForm, REQUEST_FORM, trackLead } from './core';
import { Icon } from './useHomeMotion';

const E = 10 * 1024 * 1024,
  F = /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
  y = [{
    name: "name",
    label: "Full name",
    autoComplete: "name",
    placeholder: "Jane Cooper"
  }, {
    name: "email",
    label: "Work email",
    autoComplete: "email",
    type: "email",
    placeholder: "jane@company.com"
  }],
  I = ["Mill test report (MTR)", "Certificate of analysis (COA)", "Invoice", "RFQ or drawing", "Other"];
function k(n, c) {
  const s = `Sample document: ${n.doctype}`,
    r = [`Name: ${n.name.trim()}`, `Work email: ${n.email.trim()}`, `Automation type: ${n.doctype}`, ...(n.remarks.trim() ? [`Remarks: ${n.remarks.trim()}`] : []), `File to attach: ${c.name}`];
  return `mailto:${INFO_EMAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(r.join(`
`))}`;
}
function SampleForm({
  doctype: n = "",
  file: c = null
}) {
  const [s, r] = useState({
      name: "",
      email: "",
      remarks: "",
      doctype: n
    }),
    [t, u] = useState(c),
    [f, N] = useState({}),
    [v, x] = useState(""),
    [S, h] = useState(false),
    [b, w] = useState(false),
    j = a => r(d => ({
      ...d,
      [a.target.name]: a.target.value
    })),
    C = a => {
      a.preventDefault();
      const d = {},
        m = [];
      if (y.forEach(l => {
        const p = s[l.name].trim();
        (!p || l.type === "email" && !F.test(p)) && (d[l.name] = true, m.push(l.label.toLowerCase()));
      }), s.doctype || (d.doctype = true, m.push("automation type")), N(d), !t) m.push("a document");else if (t.size > E) {
        x("That file is larger than 10 MB. Send a smaller file or a single page.");
        return;
      }
      if (m.length) {
        x(`Add ${m.join(", ")} to send your sample.`);
        return;
      }
      x(""), sendForm(REQUEST_FORM, {
        name: s.name.trim(),
        email: s.email.trim(),
        message: s.remarks.trim(),
        label: "Send a sample document",
        details: [["Automation type", s.doctype], ["Document", `${t.name} (the visitor was asked to email it to ${INFO_EMAIL})`]]
      }).then(({
        sent: l,
        test: p
      }) => {
        l && !p && trackLead("sample");
      }), window.location.href = k(s, t), w(true);
    };
  return b ? <div className="sample-form"><div className="form-done" role="status"><span className="done-ico"><Icon name="mail" /></span><h3>Attach your file and send</h3><p>Your email app should now have a draft ready for <a href={`mailto:${INFO_EMAIL}`}>{INFO_EMAIL}</a>. Just attach <b>{t.name}</b> and send it over. Once we receive it, <b>we’ll email you at {s.email.trim()}</b> to book your walkthrough.</p><p className="f-note">Nothing popped up? <b><a href={k(s, t)}>Try again</a></b> or email{" "}<a href={`mailto:${INFO_EMAIL}`}>{INFO_EMAIL}</a> directly.</p></div></div> : <form className="sample-form" onSubmit={C} noValidate={true}><div className="sf-head"><p className="sf-title">Send a sample</p><p className="sf-sub">One document is enough. We’ll reply with a walkthrough of what Star found.</p></div><div className="f-row">{y.map(a => <label key={a.name} className="f"><span>{a.label}</span><input name={a.name} type={a.type || "text"} autoComplete={a.autoComplete} placeholder={a.placeholder} value={s[a.name]} onChange={j} aria-invalid={f[a.name] || void 0} required={true} /></label>)}</div><div className="f-row"><label className="f"><span>Remarks <small>(optional)</small></span><input name="remarks" placeholder="e.g. supplier or format" value={s.remarks} onChange={j} /></label><label className="f"><span>Automation type</span><select name="doctype" value={s.doctype} onChange={j} aria-invalid={f.doctype || void 0} required={true}><option value="">Choose one</option>{I.map(a => <option key={a}>{a}</option>)}</select></label></div><label className={`sf-drop${S ? " drag" : ""}${t ? " has-file" : ""}`} onDragEnter={() => h(true)} onDragOver={() => h(true)} onDragLeave={() => h(false)} onDrop={() => h(false)}><input type="file" name="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff" onChange={a => u(a.target.files[0] || null)} required={true} /><span className="drop-ic"><Icon name="upload" /></span><span className="drop-t">{t ? t.name : <>Drop your document here or <u>choose a file</u></>}</span><span className="drop-s">PDF, PNG, JPG or TIFF, up to 10 MB</span></label><p className="f-error" role="alert">{v}</p><button className="btn btn-primary btn-block" type="submit">Send sample</button><p className="f-note"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>Your file is used only to prepare your walkthrough.</p></form>;
}
const O = [["Send one document", "A real one, in whatever format your supplier sends it."], ["Star reads and checks it", "The same extraction and validation it runs in production."], ["We walk you through it", "The data, the checks it ran and the action it would take."]];
function SampleSection({
  heading: n = "See what Star catches on your own documents.",
  text: c = "Send one MTR, COA or invoice. We’ll walk you through the extracted data, the checks the agent ran and the action it would take.",
  doctype: s
}) {
  return <section className="sec sec-dark cta" id="contact"><span id="demo" className="anchor" aria-hidden="true" /><div className="wrap cta-grid"><div className="cta-copy"><h2>{n}</h2><p>{c}</p><ol className="cta-steps">{O.map(([r, t], u) => <li key={r}><span>{u + 1}</span><div><b>{r}</b>{t}</div></li>)}</ol><p className="cta-docs"><span>Works with</span>{["MTR", "COA", "Invoice", "RFQ"].map(r => <i key={r}>{r}</i>)}</p><p className="cta-alt">Prefer a live walkthrough? <a href={DEMO_PATH}>Request a demo</a></p></div><SampleForm doctype={s} /></div></section>;
}
export { SampleSection, SampleForm };
