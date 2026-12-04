import { useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Loader2, Lock, Mail, User } from 'lucide-react';
import { LEAD_STORAGE_KEY, SCHEDULER_URL, THANK_YOU_PATH } from '../../data/demo';
import { CF7_TALK_TO_US } from '../../data/leadForms';
import { sendLead } from '../../utils/leads';
import { trackLead } from '../../utils/tracking';
import PhoneField, { phoneError, toE164 } from './PhoneField';
import './demo.css';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate({ name, email, country, phone }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL.test(email.trim())) errors.email = 'Please enter a valid email address.';
  const badPhone = phoneError(country, phone);
  if (badPhone) errors.phone = badPhone;
  return errors;
}

// Booking a demo: a name, an email and a phone number. Sending passes them to HubSpot and
// moves on to the thank-you page, which says what happens next: a calendar
// to pick a time (when SCHEDULER_URL is set), or the team being in touch.
// Whether HubSpot took the request goes along, so that page never promises
// a call for a request that went nowhere.
export default function DemoForm({ titleId, onDone }) {
  const navigate = useNavigate();
  const base = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', country: 'IN', phone: '' });
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (field, value) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (attempted) setErrors(validate(next));
  };
  const change = (field) => (event) => set(field, event.target.value);

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const found = validate(values);
    setErrors(found);
    setAttempted(true);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid === 'phone' ? 'phone' : firstInvalid)?.focus();
      return;
    }

    const lead = { name: values.name.trim(), email: values.email.trim(), phone: toE164(values.country, values.phone), sent: false };
    setSending(true);
    ({ sent: lead.sent } = await sendLead(CF7_TALK_TO_US, { ...lead, label: 'Book a demo', hubspot: 'demo' }));
    if (lead.sent) trackLead('book_a_demo');
    try {
      sessionStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify(lead));
    } catch {
      // Storage blocked: the scheduler just starts without the name filled in.
    }
    setSending(false);
    onDone?.();
    navigate(THANK_YOU_PATH, { state: { lead } });
  };

  const fieldProps = (field) => ({
    id: `${base}-${field}`,
    name: field,
    value: values[field],
    onChange: change(field),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${base}-${field}-error` : undefined,
  });

  return (
    <div className="dm-form-wrap">
      {SCHEDULER_URL && (
        <div className="dm-progress" aria-label="Step 1 of 2: your details">
          <span className="dm-progress-label">
            Step 1 <i>of 2</i>
          </span>
          <span className="dm-progress-bar" aria-hidden="true">
            <span />
          </span>
        </div>
      )}
      <h2 className="dm-title" id={titleId}>
        Book your demo
      </h2>
      <p className="dm-text">
        {SCHEDULER_URL
          ? 'A few quick details, then pick a time that suits you.'
          : 'Tell us who you are and our team will get in touch to arrange a time.'}
      </p>

      <form ref={formRef} className="dm-form" noValidate onSubmit={submit}>
        <div className="dm-field">
          <label htmlFor={`${base}-name`}>Full name</label>
          <div className="dm-input">
            <User size={17} aria-hidden="true" />
            <input {...fieldProps('name')} type="text" autoComplete="name" placeholder="Jane Cooper" />
          </div>
          {errors.name && (
            <p className="dm-error" id={`${base}-name-error`}>
              {errors.name}
            </p>
          )}
        </div>
        <div className="dm-field">
          <label htmlFor={`${base}-email`}>Work email</label>
          <div className="dm-input">
            <Mail size={17} aria-hidden="true" />
            <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" placeholder="jane@company.com" />
          </div>
          {errors.email && (
            <p className="dm-error" id={`${base}-email-error`}>
              {errors.email}
            </p>
          )}
        </div>
        <PhoneField
          id={`${base}-phone`}
          country={values.country}
          number={values.phone}
          onCountry={(v) => set('country', v)}
          onNumber={(v) => set('phone', v)}
          error={errors.phone}
        />
        <button type="submit" className="dm-submit" disabled={sending}>
          {sending ? (
            <>
              <Loader2 size={18} className="dm-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              {SCHEDULER_URL ? 'Continue to pick a time' : 'Request a demo'} <ArrowRight size={18} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="dm-note">
          <Lock size={13} aria-hidden="true" /> Used only to arrange your demo. No spam.
        </p>
      </form>
    </div>
  );
}
