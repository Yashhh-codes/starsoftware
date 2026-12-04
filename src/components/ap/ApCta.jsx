import React, { useState } from 'react';
import Icon from '../home/Icon';

// The closing: a walkthrough meeting photo with the two ways to talk to
// Star, beside the sample-invoice form. The form checks its fields and
// files in the browser; it is not connected to a mailbox or CRM yet.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MAX_FILE_BYTES = 10 * 1024 * 1024;

export default function ApCta({ cta }) {
  const { form } = cta;
  const [values, setValues] = useState({ name: '', email: '', company: '', erp: form.erps[0] });
  const [files, setFiles] = useState([]);
  const [error, setError] = useState('');
  const [invalid, setInvalid] = useState({});
  const [sent, setSent] = useState(false);

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    const bad = { name: !values.name.trim(), email: !EMAIL.test(values.email.trim()) };
    setInvalid(bad);
    if (bad.name || bad.email) {
      setError('Add your name and a valid work email.');
      return;
    }
    if (files.some((f) => f.size > MAX_FILE_BYTES)) {
      setError('One of the files is larger than 10 MB. Send smaller files.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section className="sec ax-cta" id="demo">
      <div className="wrap ax-cta-grid">
        <div className="ax-cta-media">
          <img src="/ap/img/ap-demo.webp" alt="A Star solutions expert walking a finance team through an invoice review" loading="lazy" width="1088" height="608" />
          <div className="ax-cta-copy">
            <p className="ax-kicker">{cta.kicker}</p>
            <h2>{cta.heading}</h2>
            <p>{cta.lede}</p>
          </div>
          <ul className="ax-contact">
            {cta.contact.map(([k, v], i) => (
              <li key={k}><span><Icon name={i === 0 ? 'chat' : 'route'} /></span><div><b>{k}</b><small>{v}</small></div></li>
            ))}
          </ul>
        </div>

        {sent ? (
          <div className="ax-form ax-form-done" role="status">
            <span><Icon name="check" /></span>
            <h3>Invoices received</h3>
            <p>Thanks {values.name.trim().split(' ')[0]}. We&rsquo;ll email <b>{values.email.trim()}</b> to set up your walkthrough.</p>
          </div>
        ) : (
          <form className="ax-form" onSubmit={submit} noValidate>
            {form.fields.map(([name, label, type, auto, required]) => (
              <label key={name} className="ax-f">
                <span>{label}</span>
                <input name={name} type={type} autoComplete={auto} value={values[name]} onChange={update} required={required} aria-invalid={invalid[name] || undefined} />
              </label>
            ))}
            <label className="ax-f">
              <span>{form.erpLabel}</span>
              <select name="erp" value={values.erp} onChange={update}>{form.erps.map((x) => <option key={x}>{x}</option>)}</select>
            </label>
            <label className="ax-drop">
              <input type="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff" multiple onChange={(e) => setFiles([...e.target.files])} />
              <Icon name="upload" />
              <b>{files.length ? `${files.length} file${files.length > 1 ? 's' : ''} selected` : form.drop[0]}</b>
              <small>{form.drop[1]}</small>
            </label>
            <button className="btn btn-primary btn-lg" type="submit">{form.submit}<Icon name="arr" /></button>
            <p className="ax-form-err" aria-live="polite">{error}</p>
            <small className="ax-form-note">{form.privacy}</small>
          </form>
        )}
      </div>
    </section>
  );
}
