import React, { useState } from 'react';
import Icon from '../home/Icon';
import { sendSample } from '../../utils/sampleUpload';
import { ctaHref } from './SoHero';
import { SampleReceived } from '../forms/FormEnd';

// The closing, laid out like the RFQ page's "Try it on your RFQ": the offer,
// its three steps and a link to a live demo on the left; on the right, the
// sample form on a white card. The form works as the RFQ page's does: the
// site has no file-upload service, so sending opens the visitor's email app
// addressed to the team with the details filled in, and asks them to attach
// their POs there. The details also go to the team's WordPress form
// (src/utils/leads.js).

const MAX_BYTES = 10 * 1024 * 1024;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const FIELDS = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Work email', autoComplete: 'email', type: 'email' },
];

function SampleForm({ demo }) {
  const [values, setValues] = useState({ name: '', email: '', remarks: '', doctype: demo.doctype });
  const [file, setFile] = useState(null);
  const [invalid, setInvalid] = useState({});
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [opened, setOpened] = useState(''); // the email link, once sent
  const [uploaded, setUploaded] = useState(false);
  const [sending, setSending] = useState(false);

  const onChange = (event) => setValues((v) => ({ ...v, [event.target.name]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const bad = {};
    const missing = [];
    FIELDS.forEach((field) => {
      const value = values[field.name].trim();
      if (!value || (field.type === 'email' && !EMAIL.test(value))) {
        bad[field.name] = true;
        missing.push(field.label.toLowerCase());
      }
    });
    if (!values.doctype) {
      bad.doctype = true;
      missing.push('automation type');
    }
    setInvalid(bad);
    if (!file) missing.push('a PO');
    else if (file.size > MAX_BYTES) {
      setError('That file is larger than 10 MB. Send a smaller file or a single PO.');
      return;
    }
    if (missing.length) {
      setError(`Add ${missing.join(', ')} to send your sample.`);
      return;
    }
    setError('');
    const subject = `Sample for a walkthrough: ${values.doctype}`;
    const lines = [`Name: ${values.name.trim()}`, `Work email: ${values.email.trim()}`, `Automation type: ${values.doctype}`];
    if (values.remarks.trim()) lines.push(`Remarks: ${values.remarks.trim()}`);
    lines.push('', `Attached: ${file.name}`);
    // The PO goes to HubSpot (src/utils/sampleUpload.js); when it can't,
    // the visitor's email app opens instead.
    setSending(true);
    const sent = await sendSample({
      file,
      mailTo: demo.mail,
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.remarks.trim(),
      label: 'Send sample POs (sales order automation page)',
      doctype: values.doctype,
      details: [['Automation type', values.doctype]],
    });
    setSending(false);
    if (sent.uploaded) {
      setUploaded(true);
      return;
    }
    const href = `mailto:${demo.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = href;
    setOpened(href);
  };

  if (uploaded) {
    return (
      <div className="so-sf is-received">
        <SampleReceived file={file} email={values.email.trim()} type={values.doctype} />
      </div>
    );
  }

  if (opened) {
    return (
      <div className="so-sf-done" role="status">
        <span className="so-sf-ico"><Icon name="mail" /></span>
        <h3>Attach your POs and send</h3>
        <p>
          {'Your email app should now have a draft ready for '}
          <a href={`mailto:${demo.mail}`}>{demo.mail}</a>
          {'. Just attach '}
          <b>{file.name}</b>
          {' and any other POs, and send it over. Once we receive them, '}
          <b>{`we’ll email you at ${values.email.trim()}`}</b>
          {' to book your walkthrough.'}
        </p>
        <p className="so-sf-note">
          {'Nothing popped up? '}
          <b><a href={opened}>Try again</a></b>
          {' or email '}
          <a href={`mailto:${demo.mail}`}>{demo.mail}</a>
          {' directly.'}
        </p>
      </div>
    );
  }

  return (
    <form className="so-sf" onSubmit={onSubmit} noValidate>
      <div className="so-sf-row">
        {FIELDS.map((field) => (
          <label key={field.name} className="so-sf-f">
            <span>{field.label}</span>
            <input
              name={field.name}
              type={field.type || 'text'}
              autoComplete={field.autoComplete}
              value={values[field.name]}
              onChange={onChange}
              aria-invalid={invalid[field.name] || undefined}
              required
            />
          </label>
        ))}
      </div>
      <div className="so-sf-row">
        <label className="so-sf-f">
          <span>{'Remarks '}<small>(optional)</small></span>
          <input name="remarks" value={values.remarks} onChange={onChange} />
        </label>
        <label className="so-sf-f">
          <span>Automation type</span>
          <select name="doctype" value={values.doctype} onChange={onChange} aria-invalid={invalid.doctype || undefined} required>
            <option value="">Choose one</option>
            {demo.doctypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </label>
      </div>
      <label
        className={`so-sf-drop${dragging ? ' is-drag' : ''}${file ? ' has-file' : ''}`}
        onDragEnter={() => setDragging(true)}
        onDragOver={() => setDragging(true)}
        onDragLeave={() => setDragging(false)}
        onDrop={() => setDragging(false)}
      >
        <input type="file" name="file" accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff,.xls,.xlsx,.csv" onChange={(e) => setFile(e.target.files[0] || null)} required />
        <Icon name="upload" />
        <span className="so-sf-drop-t">
          {file ? file.name : <>{demo.drop}<u>choose a file</u></>}
        </span>
        <span className="so-sf-drop-s">{demo.formats}</span>
      </label>
      <p className="so-sf-err" role="alert">{error}</p>
      <button className="so-sf-btn" type="submit" disabled={sending}>{sending ? 'Sending…' : demo.submit}</button>
      <p className="so-sf-note">{demo.note}</p>
    </form>
  );
}

export default function SoDemo({ demo }) {
  return (
    <section className="sec so-demo" id="demo">
      <div className="so-demo-bg" aria-hidden="true" />
      <div className="wrap so-try">
        <div className="so-try-copy">
          <p className="so-try-eyebrow">{demo.eyebrow}</p>
          <h2>{demo.heading} <span>{demo.accent}</span></h2>
          <p className="so-try-lead">{demo.text}</p>
          <ol className="so-try-steps">
            {demo.steps.map(([title, text], i) => (
              <li key={title}>
                <span>{i + 1}</span>
                <div><b>{title}</b><small>{text}</small></div>
              </li>
            ))}
          </ol>
          <a className="so-try-alt" href={ctaHref('demo')}>{demo.alt}<Icon name="arr" /></a>
        </div>
        <div className="so-try-card" id="sample">
          <div className="so-try-card-h">
            <b>{demo.card[0]}</b>
            <small>{demo.card[1]}</small>
          </div>
          <SampleForm demo={demo} />
        </div>
      </div>
    </section>
  );
}
