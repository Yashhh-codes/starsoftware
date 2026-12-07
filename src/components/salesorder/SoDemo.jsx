import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { CONTACT_EMAIL } from '../../data/demo';
import { CF7_TALK_TO_US } from '../../data/leadForms';
import { sendLead } from '../../utils/leads';
import { trackLead } from '../../utils/tracking';
import { ctaHref } from './SoHero';

// The closing: send sample POs, laid out like the other product pages'
// "send a sample" close. The offer sits over a meeting photo beside the
// form (name, email, company, ERP, PO format and a drop zone for a sample).
// The answers go to the team's WordPress form (src/utils/leads.js); that
// form takes no files, so the sample's name goes with them and the team
// asks for the file.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function SoDemo({ demo }) {
  const [values, setValues] = useState(() => Object.fromEntries(demo.fields.map((f) => [f.name, f.options[0] || ''])));
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [over, setOver] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const [primary, secondary] = demo.ctas;

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const bad = {};
    demo.fields.forEach((f) => {
      if (f.type === 'select') return;
      const v = values[f.name].trim();
      if (!v || (f.type === 'email' && !EMAIL.test(v))) bad[f.name] = true;
    });
    setInvalid(bad);
    if (Object.keys(bad).length) {
      setError('Add your name, a valid work email and your company.');
      return;
    }
    setError('');
    setSending(true);
    const { sent: reached } = await sendLead(CF7_TALK_TO_US, {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      label: 'Sales order automation: send sample POs',
      details: [
        ...demo.fields.filter((f) => f.type === 'select').map((f) => [f.label, values[f.name]]),
        ['Sample file', file ? `${file.name} (not attached: ask the visitor for it)` : ''],
      ],
    });
    setSending(false);
    if (!reached) {
      setError(`Your request couldn’t be sent. Please email ${CONTACT_EMAIL} instead.`);
      return;
    }
    trackLead('sales_order_automation');
    setSent(true);
  };

  const drop = (e) => {
    e.preventDefault();
    setOver(false);
    if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
  };

  return (
    <section className="sec so-demo" id="demo">
      <img className="so-demo-bg" src={demo.photo} alt="" loading="lazy" width="1088" height="608" />
      <div className="wrap so-demo-grid">
        <div className="so-demo-copy">
          <p className="so-kicker">{demo.kicker}</p>
          <h2>{demo.heading}</h2>
          <p>{demo.text}</p>
          <div className="so-demo-cta">
            <Link className="btn btn-primary btn-lg" to={ctaHref(primary[1])}>{primary[0].replace(/\s*→$/, '')}<Icon name="arr" /></Link>
            <a className="btn btn-outline btn-lg so-btn-light" href={`mailto:${CONTACT_EMAIL}`}><Icon name="mail" />{secondary[0]}</a>
          </div>
        </div>

        {sent ? (
          <div className="so-form so-form-done" role="status" id="sample">
            <span><Icon name="check" /></span>
            <h3>Request received</h3>
            <p>We&rsquo;ll email <b>{values.email.trim()}</b> to collect your POs and set up the walkthrough.</p>
          </div>
        ) : (
          <form className="so-form" id="sample" onSubmit={submit} noValidate>
            {demo.fields.map((f) => (
              <label key={f.name} className={`so-f${f.type === 'select' ? ' is-half' : ''}`}>
                <span>{f.label}</span>
                {f.type === 'select'
                  ? <select name={f.name} value={values[f.name]} onChange={update}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : <input name={f.name} type={f.type} autoComplete={{ name: 'name', email: 'email', company: 'organization' }[f.name]} value={values[f.name]} onChange={update} required aria-invalid={invalid[f.name] || undefined} />}
              </label>
            ))}
            <div
              className={`so-drop${over ? ' is-over' : ''}${file ? ' has-file' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={drop}
            >
              <input id="so-file" type="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff,.xls,.xlsx,.csv,.eml,.msg,.edi,.txt" onChange={(e) => setFile(e.target.files?.[0] || null)} />
              <label htmlFor="so-file">
                <Icon name="upload" />
                {file ? <b>{file.name}</b> : <span>{demo.drop}</span>}
              </label>
            </div>
            <button className="btn btn-primary btn-lg" type="submit" disabled={sending}>{demo.submit}<Icon name="arr" /></button>
            <p className="so-form-err" aria-live="polite">{error}</p>
          </form>
        )}
      </div>
    </section>
  );
}
