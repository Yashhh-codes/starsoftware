import React, { useState } from 'react';
import Icon from '../home/Icon';

// The closing: send a sample remittance. The Star team's offer on a navy
// band over a controller closing the month, beside their form (name, email,
// company, ERP, document type and a sample to drop in). It checks its fields
// in the browser; it is not connected to a mailbox or CRM yet, and the
// chosen file stays on the visitor's computer.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function ArDemo({ demo }) {
  const [values, setValues] = useState(() => Object.fromEntries(demo.fields.map((f) => [f.name, f.options[0] || ''])));
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [over, setOver] = useState(false);
  const [sent, setSent] = useState(false);
  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const bad = {};
    demo.fields.forEach((f) => {
      if (!f.required) return;
      const v = values[f.name].trim();
      if (!v || (f.type === 'email' && !EMAIL.test(v))) bad[f.name] = true;
    });
    setInvalid(bad);
    if (Object.keys(bad).length) {
      setError('Add your name, a valid work email and your company.');
      return;
    }
    setError('');
    setSent(true);
  };

  const drop = (e) => {
    e.preventDefault();
    setOver(false);
    if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
  };

  return (
    <section className="sec ar-demo" id="demo">
      <img className="ar-demo-bg" src="/ar/img/ar-cta.webp" alt="" width="1088" height="608" loading="lazy" />
      <div className="wrap ar-demo-grid">
        <div className="ar-demo-copy">
          <p className="ar-kicker">{demo.kicker}</p>
          <h2>{demo.heading}</h2>
          <p>{demo.lede}</p>
          <div className="ar-demo-cta">
            <a className="btn btn-white btn-lg" href={demo.ctas[0][1]}>{demo.ctas[0][0]}<Icon name="arr" /></a>
            <a className="btn ar-btn-line btn-lg" href={demo.ctas[1][1]}><Icon name="mail" />{demo.ctas[1][0]}</a>
          </div>
        </div>

        {sent ? (
          <div className="ar-form ar-form-done" role="status">
            <span><Icon name="check" /></span>
            <h3>Sample request received</h3>
            <p>We&rsquo;ll email <b>{values.email.trim()}</b> to set up the walkthrough{file ? <> of <b>{file.name}</b></> : null}.</p>
          </div>
        ) : (
          <form className="ar-form" id="demo-form" onSubmit={submit} noValidate>
            {demo.fields.map((f) => (
              <label key={f.name} className={`ar-f${f.type === 'select' ? ' is-half' : ''}`}>
                <span>{f.label}</span>
                {f.type === 'select'
                  ? <select name={f.name} value={values[f.name]} onChange={update}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : (
                    <input
                      name={f.name} type={f.type} value={values[f.name]} onChange={update} required={f.required}
                      autoComplete={{ name: 'name', email: 'email', company: 'organization' }[f.name]} aria-invalid={invalid[f.name] || undefined}
                    />
                  )}
              </label>
            ))}
            <label
              className={`ar-drop${over ? ' is-over' : ''}${file ? ' has-file' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={drop}
            >
              <input type="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff,.xls,.xlsx,.csv,.edi,.txt" onChange={(e) => setFile(e.target.files[0] || null)} />
              <Icon name={file ? 'doc' : 'upload'} />
              <span>{file ? file.name : demo.drop}</span>
            </label>
            <button className="btn btn-primary btn-lg ar-submit" type="submit">{demo.submit}<Icon name="arr" /></button>
            <p className="ar-form-err" aria-live="polite">{error}</p>
          </form>
        )}
      </div>
    </section>
  );
}
