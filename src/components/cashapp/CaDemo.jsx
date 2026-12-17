import React, { useState } from 'react';
import Icon from '../home/Icon';
import { CONTACT_EMAIL } from '../../data/demo';
import { CF7_TALK_TO_US } from '../../data/leadForms';
import { sendLead } from '../../utils/leads';
import { trackLead } from '../../utils/tracking';

// The closing: send a sample remittance. The invitation sits over a
// meeting photo beside the Star team's form (name, email, company, ERP,
// document type and a drop zone for the sample). The answers go to the
// team's WordPress form (src/utils/leads.js); that form takes no files, so
// the sample's name goes with them and the team asks for the file.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function CaDemo({ demo }) {
  const [values, setValues] = useState(() => Object.fromEntries(demo.fields.map((f) => [f.name, f.options[0] || ''])));
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [over, setOver] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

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
      label: 'Cash application: send a sample remittance',
      hubspot: 'sample',
      doctype: 'Other',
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
    trackLead('cash_application');
    setSent(true);
  };

  const drop = (e) => {
    e.preventDefault();
    setOver(false);
    if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
  };

  return (
    <section className="sec ca-demo" id="demo">
      <img className="ca-demo-bg" src="/cashapp/img/ca-demo.webp" alt="" loading="lazy" width="1088" height="608" />
      <div className="wrap ca-demo-grid">
        <div className="ca-demo-copy">
          <p className="ca-kicker">{demo.kicker}</p>
          <h2>{demo.heading}</h2>
          <p>{demo.lede}</p>
          <div className="ca-demo-cta">
            <a className="btn btn-primary btn-lg" href={demo.ctas[0][1]}>{demo.ctas[0][0]}<Icon name="arr" /></a>
            <a className="btn btn-outline btn-lg ca-btn-light" href={demo.ctas[1][1]}><Icon name="mail" />{demo.ctas[1][0]}</a>
          </div>
        </div>

        {sent ? (
          <div className="ca-form ca-form-done" role="status" id="demo-form">
            <span><Icon name="check" /></span>
            <h3>Request received</h3>
            <p>We&rsquo;ll email <b>{values.email.trim()}</b> to set up your walkthrough.</p>
          </div>
        ) : (
          <form className="ca-form" id="demo-form" onSubmit={submit} noValidate>
            {demo.fields.map((f) => (
              <label key={f.name} className={`ca-f${f.type === 'select' ? ' is-half' : ''}`}>
                <span>{f.label}</span>
                {f.type === 'select'
                  ? <select name={f.name} value={values[f.name]} onChange={update}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : <input name={f.name} type={f.type} autoComplete={{ name: 'name', email: 'email', company: 'organization' }[f.name]} value={values[f.name]} onChange={update} required aria-invalid={invalid[f.name] || undefined} />}
              </label>
            ))}
            <div
              className={`ca-drop${over ? ' is-over' : ''}${file ? ' has-file' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }}
              onDragLeave={() => setOver(false)}
              onDrop={drop}
            >
              <input id="ca-file" type="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff,.xls,.xlsx,.csv,.edi,.txt" onChange={(e) => setFile(e.target.files?.[0] || null)} />
              <label htmlFor="ca-file">
                <Icon name="upload" />
                {file ? <b>{file.name}</b> : <span>{demo.drop}</span>}
              </label>
            </div>
            <button className="btn btn-primary btn-lg" type="submit" disabled={sending}>{demo.submit}<Icon name="arr" /></button>
            <p className="ca-form-err" aria-live="polite">{error}</p>
          </form>
        )}
      </div>
    </section>
  );
}
