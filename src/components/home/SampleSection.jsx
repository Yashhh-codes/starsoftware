import React, { useState } from 'react';
import Icon from './Icon';
import { CONTACT_EMAIL, DEMO_PATH } from '../../data/demo';
import { sendSample } from '../../utils/sampleUpload';
import { SampleReceived } from '../forms/FormEnd';

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name', placeholder: 'Jane Cooper' },
  { name: 'email', label: 'Work email', autoComplete: 'email', type: 'email', placeholder: 'jane@company.com' },
];
const DOC_TYPES = ['Mill test report (MTR)', 'Certificate of analysis (COA)', 'Invoice', 'RFQ or drawing', 'Other'];

// Sending saves the file to the Star team's HubSpot and sends the details
// to WordPress and HubSpot (src/utils/sampleUpload.js). When the file can't
// be saved (uploads not set up, over 4 MB, a failure), the request goes to
// the visitor's email app instead: details written out, addressed to the
// Star team, for them to attach the file and send; the details still reach
// the team's forms, so the lead isn't lost if the email is never sent.
function sampleMail(values, file) {
  const subject = `Sample document: ${values.doctype}`;
  const lines = [
    `Name: ${values.name.trim()}`,
    `Work email: ${values.email.trim()}`,
    `Automation type: ${values.doctype}`,
    ...(values.remarks.trim() ? [`Remarks: ${values.remarks.trim()}`] : []),
    `File to attach: ${file.name}`,
  ];
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

// file: a document the visitor already chose elsewhere on the page (the MTR
// and COA demos pass the file dropped there).
export function SampleForm({ doctype = '', file: initialFile = null }) {
  const [values, setValues] = useState({ name: '', email: '', remarks: '', doctype });
  const [file, setFile] = useState(initialFile);
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [sent, setSent] = useState(''); // 'uploaded' or 'mail', once sent
  const [sending, setSending] = useState(false);

  const update = (event) => setValues((v) => ({ ...v, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const bad = {};
    const missing = [];
    FIELDS.forEach((f) => {
      const value = values[f.name].trim();
      if (!value || (f.type === 'email' && !EMAIL.test(value))) {
        bad[f.name] = true;
        missing.push(f.label.toLowerCase());
      }
    });
    if (!values.doctype) {
      bad.doctype = true;
      missing.push('automation type');
    }
    setInvalid(bad);
    if (!file) missing.push('a document');
    else if (file.size > MAX_FILE_BYTES) {
      setError('That file is larger than 10 MB. Send a smaller file or a single page.');
      return;
    }
    if (missing.length) {
      setError(`Add ${missing.join(', ')} to send your sample.`);
      return;
    }
    setError('');
    setSending(true);
    const { uploaded } = await sendSample({
      file,
      mailTo: CONTACT_EMAIL,
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.remarks.trim(),
      label: 'Send a sample document',
      doctype: values.doctype,
      details: [['Automation type', values.doctype]],
    });
    setSending(false);
    if (uploaded) {
      setSent('uploaded');
      return;
    }
    window.location.href = sampleMail(values, file);
    setSent('mail');
  };

  if (sent === 'uploaded') {
    return (
      <div className="sample-form is-received">
        <SampleReceived file={file} email={values.email.trim()} type={values.doctype} />
      </div>
    );
  }

  if (sent) {
    return (
      <div className="sample-form">
        <div className="form-done" role="status">
          <span className="done-ico"><Icon name="mail" /></span>
          <h3>Attach your file and send</h3>
          {/* Wording from the Star team (Aurindam, Nov 27). */}
          <p>
            Your email app should now have a draft ready for <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Just
            attach <b>{file.name}</b> and send it over. Once we receive it, <b>we&rsquo;ll email you at {values.email.trim()}</b> to
            book your walkthrough.
          </p>
          <p className="f-note">
            Nothing popped up? <b><a href={sampleMail(values, file)}>Try again</a></b> or email{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form className="sample-form" onSubmit={submit} noValidate>
      <div className="sf-head">
        <p className="sf-title">Send a sample</p>
        <p className="sf-sub">One document is enough. We&rsquo;ll reply with a walkthrough of what Star found.</p>
      </div>
      <div className="f-row">
        {FIELDS.map((f) => (
          <label className="f" key={f.name}>
            <span>{f.label}</span>
            <input name={f.name} type={f.type || 'text'} autoComplete={f.autoComplete} placeholder={f.placeholder} value={values[f.name]} onChange={update} aria-invalid={invalid[f.name] || undefined} required />
          </label>
        ))}
      </div>
      <div className="f-row">
        <label className="f">
          <span>Remarks <small>(optional)</small></span>
          <input name="remarks" placeholder="e.g. supplier or format" value={values.remarks} onChange={update} />
        </label>
        <label className="f">
          <span>Automation type</span>
          <select name="doctype" value={values.doctype} onChange={update} aria-invalid={invalid.doctype || undefined} required>
            <option value="">Choose one</option>
            {DOC_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label
        className={`sf-drop${dragging ? ' drag' : ''}${file ? ' has-file' : ''}`}
        onDragEnter={() => setDragging(true)}
        onDragOver={() => setDragging(true)}
        onDragLeave={() => setDragging(false)}
        onDrop={() => setDragging(false)}
      >
        <input type="file" name="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff" onChange={(e) => setFile(e.target.files[0] || null)} required />
        <span className="drop-ic"><Icon name="upload" /></span>
        <span className="drop-t">{file ? file.name : <>Drop your document here or <u>choose a file</u></>}</span>
        <span className="drop-s">PDF, PNG, JPG or TIFF, up to 10 MB</span>
      </label>
      <p className="f-error" role="alert">{error}</p>
      <button className="btn btn-primary btn-block" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Send sample'}</button>
      <p className="f-note">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M5.5 7V5.2a2.5 2.5 0 0 1 5 0V7" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
        Your file is used only to prepare your walkthrough.
      </p>
    </form>
  );
}

// What happens after a sample is sent.
const STEPS = [
  ['Send one document', 'A real one, in whatever format your supplier sends it.'],
  ['Star reads and checks it', 'The same extraction and validation it runs in production.'],
  ['We walk you through it', 'The data, the checks it ran and the action it would take.'],
];

// "See what Star catches on your own documents." The navbar's "Talk to us"
// (#contact) lands here, as do links to #demo. Product pages pass their own
// heading, text and preselected automation type.
export default function SampleSection({
  heading = 'See what Star catches on your own documents.',
  text = 'Send one MTR, COA or invoice. We’ll walk you through the extracted data, the checks the agent ran and the action it would take.',
  doctype,
}) {
  return (
    <section className="sec sec-dark cta" id="contact">
      <span id="demo" className="anchor" aria-hidden="true" />
      <div className="wrap cta-grid">
        <div className="cta-copy">
          <h2>{heading}</h2>
          <p>{text}</p>
          <ol className="cta-steps">
            {STEPS.map(([title, line], i) => (
              <li key={title}><span>{i + 1}</span><div><b>{title}</b>{line}</div></li>
            ))}
          </ol>
          <p className="cta-docs"><span>Works with</span>{['MTR', 'COA', 'Invoice', 'RFQ'].map((d) => <i key={d}>{d}</i>)}</p>
          <p className="cta-alt">
            Prefer a live walkthrough? <a href={DEMO_PATH}>Request a demo</a>
          </p>
        </div>
        <SampleForm doctype={doctype} />
      </div>
    </section>
  );
}
