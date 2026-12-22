import React, { useRef, useState } from 'react';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { SERVER } from '../salesorder/ssr';
import Icon from '../home/Icon';
import { CONTACT_EMAIL } from '../../data/demo';
import { sendSample } from '../../utils/sampleUpload';
import { SampleReceived } from '../forms/FormEnd';

// The closing, laid out like the RFQ page's "Try it on your RFQ" (without
// its photo): on the left the kicker with a short rule before it, the
// heading in two tones (its second sentence on its own line in the brand
// gradient), the lede set as the three numbered steps it describes (its
// words in order) and the two ways to reach the team; on the right the
// Star team's form on a white card (name, email, company, ERP, document
// type and a drop zone for the sample). Soft colour drifts behind; the
// steps come in one by one and the drop zone's border runs. The sample is saved to the
// team's HubSpot and the answers go to WordPress and HubSpot
// (src/utils/sampleUpload.js); when the file can't be saved, its name goes
// with the answers and the team asks the visitor for it.
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

// "Send us a sample remittance. We'll show you the agent applying it."
// -> the first sentence, then the second on its own line
const twoTone = (h) => {
  const at = h.indexOf('. ');
  return at < 0 ? [h, ''] : [h.slice(0, at + 1), h.slice(at + 2)];
};

// The lede's three moves, its words in order: upload / we run it / we walk
// you through it.
const steps = (lede) => {
  const at = lede.indexOf('. ');
  const first = lede.slice(0, at + 1);
  const rest = lede.slice(at + 2);
  const and = rest.indexOf(' and walk');
  return and < 0 ? [first, rest] : [first, rest.slice(0, and), rest.slice(and + 1)];
};

export default function CaDemo({ demo }) {
  const [values, setValues] = useState(() => Object.fromEntries(demo.fields.map((f) => [f.name, f.options[0] || ''])));
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [file, setFile] = useState(null);
  const [over, setOver] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const ref = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(ref, { threshold: 0.2, once: true });
  const shown = SERVER || reduce || seen;
  const [h1, h2] = twoTone(demo.heading);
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
    const { done } = await sendSample({
      file,
      notSaved: 'not attached: ask the visitor for it',
      track: 'cash_application',
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      label: 'Cash application: send a sample remittance',
      doctype: 'Other',
      details: demo.fields.filter((f) => f.type === 'select').map((f) => [f.label, values[f.name]]),
    });
    const { sent: reached } = await done;
    setSending(false);
    if (!reached) {
      setError(`Your request couldn’t be sent. Please email ${CONTACT_EMAIL} instead.`);
      return;
    }
    setSent(true);
  };

  const drop = (e) => {
    e.preventDefault();
    setOver(false);
    if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
  };

  return (
    <section className={`sec ca-demo${shown ? ' is-in' : ''}`} id="demo" ref={ref}>
      <div className="ca-demo-glow" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap ca-demo-grid">
        <div className="ca-demo-copy">
          <p className="ca-demo-eyebrow">{demo.kicker}</p>
          <h2>{h1}{h2 && <> <span>{h2}</span></>}</h2>
          <ol className="ca-demo-steps">
            {steps(demo.lede).map((t, i) => (
              <li key={t} style={{ '--i': i }}><span aria-hidden="true">{i + 1}</span><p>{t}</p></li>
            ))}
          </ol>
          <div className="ca-demo-cta">
            <a className="ca-demo-alt" href={demo.ctas[0][1]}>{demo.ctas[0][0]}<Icon name="arr" /></a>
            <a className="ca-demo-alt is-mail" href={demo.ctas[1][1]}><Icon name="mail" />{demo.ctas[1][0]}</a>
          </div>
        </div>

        <div className="ca-demo-card">
        {sent ? (
          <div className="ca-form is-received" id="demo-form">
            <SampleReceived file={file} email={values.email.trim()} />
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
      </div>
    </section>
  );
}
