import React, { useState } from 'react';
import Icon from '../home/Icon';
import { Html } from './parts';

// The closing: the meeting photo on one side, the demo request on a white
// panel on the other, with the Star team's form (name, work email,
// company, ERP and new suppliers per month). It checks its fields in the
// browser; it is not connected to a mailbox or CRM yet.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function ObDemo({ demo }) {
  const [values, setValues] = useState(() => Object.fromEntries(demo.fields.map((f) => [f.name, f.options[0] || ''])));
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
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
    setSent(true);
  };

  return (
    <section className="sec ob-demo" id="demo">
      <div className="ob-demo-photo">
        <img src="/onboarding/img/ob-demo.webp" alt="A solutions engineer walking a procurement lead through a supplier's documents on a laptop" width="1088" height="608" loading="lazy" />
      </div>
      <div className="ob-demo-panel">
        <p className="ob-kicker">{demo.kicker}</p>
        <h2>{demo.heading}</h2>
        <p className="ob-demo-lede">{demo.lede}</p>
        <ul className="ob-demo-points">{demo.points.map((p) => <li key={p}><Icon name="check" />{p}</li>)}</ul>

        {sent ? (
          <div className="ob-form ob-form-done" role="status">
            <span><Icon name="check" /></span>
            <h3>Request received</h3>
            <p>We&rsquo;ll email <b>{values.email.trim()}</b> to set up your walkthrough.</p>
          </div>
        ) : (
          <form className="ob-form" onSubmit={submit} noValidate>
            {demo.fields.map((f) => (
              <label key={f.name} className={`ob-f${f.name === 'volume' ? ' is-wide' : ''}`}>
                <span>{f.label}</span>
                {f.type === 'select'
                  ? <select name={f.name} value={values[f.name]} onChange={update}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
                  : <input name={f.name} type={f.type} autoComplete={f.auto} value={values[f.name]} onChange={update} required aria-invalid={invalid[f.name] || undefined} />}
              </label>
            ))}
            <button className="btn btn-primary btn-lg" type="submit">{demo.submit}<Icon name="arr" /></button>
            <p className="ob-form-err" aria-live="polite">{error}</p>
            <Html className="ob-form-fine" html={demo.fine} />
          </form>
        )}
      </div>
    </section>
  );
}
