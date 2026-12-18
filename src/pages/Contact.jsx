import { useId, useRef, useState } from 'react';
import { ArrowRight, Building2, Loader2, Lock, Mail, MapPin, Phone, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Breadcrumb from '../components/Breadcrumb';
import PhoneField, { phoneError, toE164 } from '../components/demo/PhoneField';
import { CONTACT_EMAIL, DEMO_PATH, SAMPLE_URL } from '../data/demo';
import { CF7_TALK_TO_US } from '../data/leadForms';
import { sendLead } from '../utils/leads';
import { trackLead } from '../utils/tracking';
import '../components/demo/demo.css';
import './Contact.css';
import { usePageMeta } from '../utils/pageMeta';
import FormEnd from '../components/forms/FormEnd';
import { splitName } from '../utils/hubspot';

// "Jane" from "jane cooper", for the thank-you line.
const firstNameOf = (name) => {
  const { first } = splitName(name || '');
  return first.charAt(0).toUpperCase() + first.slice(1);
};

// "Talk to us" (/contact, the old site's address): a contact form with no
// document upload (client, Nov 17); sending a sample stays on the homepage
// form. Messages go to the team's "Talk to our team" form in WordPress and
// to their HubSpot contact form (CONTACT_FORM_ID in src/data/demo.js); see
// src/utils/leads.js. If both fail, the visitor is
// offered the message as an email instead.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OFFICES = [
  { country: 'India', lines: ['35, Sector A, Govindpura Industrial Area', 'Bhopal, Madhya Pradesh 462023'] },
  { country: 'Canada', lines: ['4333 St. Catherine West, Suite 201', 'Montreal, Quebec H3Z 1P9'] },
];
const PHONE = '+1 (254) 326-1661';

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  const badPhone = phoneError(v.country, v.phone);
  if (badPhone) e.phone = badPhone;
  if (v.company.trim().length < 2) e.company = 'Please enter your company.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

function mailtoHref(lead) {
  const lines = [
    lead.message,
    '',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Company: ${lead.company}`,
  ];
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Website enquiry from ${lead.company}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export default function Contact() {
  const base = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState({ name: '', email: '', country: 'IN', phone: '', company: '', message: '' });
  const [errors, setErrors] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(null); // 'sent' | 'failed'
  const [lead, setLead] = useState(null);

  usePageMeta('Contact Star Software | Talk to us');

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
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.elements.namedItem(first)?.focus();
      return;
    }
    const next = {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: toE164(values.country, values.phone),
      company: values.company.trim(),
      message: values.message.trim(),
    };
    setLead(next);
    setSending(true);
    const { sent } = await sendLead(CF7_TALK_TO_US, { ...next, label: 'Contact (Talk to us)', hubspot: 'contact' });
    setDone(sent ? 'sent' : 'failed');
    if (sent) trackLead('contact');
    setSending(false);
  };

  const fieldProps = (field) => ({
    id: `${base}-${field}`,
    name: field,
    value: values[field],
    onChange: change(field),
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `${base}-${field}-error` : undefined,
  });
  const err = (field) =>
    errors[field] && (
      <p className="dm-error" id={`${base}-${field}-error`}>
        {errors[field]}
      </p>
    );

  return (
    <div className="ct-page">
      <Navbar variant="solid" />
      <main className="ct-main">
        <div className="ct-crumbs">
          <Breadcrumb trail={[['Contact']]} />
        </div>
        <div className="ct-wrap">
          <section className="ct-intro" aria-labelledby="ct-title">
            <p className="ct-k">Talk to us</p>
            <h1 id="ct-title">How can we help?</h1>
            <p className="ct-lead">
              Questions about Star, pricing or a project? Send us a message and our team will get back to you.
            </p>
            <ul className="ct-alt">
              <li>
                Want to see Star on your documents? <a href={DEMO_PATH}>Book a demo</a>
              </li>
              <li>
                Have a document to try? <a href={SAMPLE_URL}>Send a sample</a>
              </li>
            </ul>
            <ul className="ct-reach">
              <li>
                <span className="ct-ic"><Phone size={16} aria-hidden="true" /></span>
                <a href={`tel:${PHONE.replace(/[^\d+]/g, '')}`}>{PHONE}</a>
              </li>
              <li>
                <span className="ct-ic"><Mail size={16} aria-hidden="true" /></span>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
            <div className="ct-offices">
              {OFFICES.map((o) => (
                <address key={o.country}>
                  <b><MapPin size={14} aria-hidden="true" /> {o.country}</b>
                  {o.lines.map((l) => <span key={l}>{l}</span>)}
                </address>
              ))}
            </div>
          </section>

          <section className="ct-card" aria-label="Contact form">
            {done ? (
              <div className={`ct-done${done === 'sent' ? ' is-sent' : ''}`} role={done === 'failed' ? 'status' : undefined}>
                {done === 'sent' && (
                  <FormEnd
                    kicker="Message sent"
                    title={`Thanks, ${firstNameOf(lead.name)}. Your message is with us.`}
                    text="Here is what we received. Our team will reply by email."
                    facts={[['Email', lead.email], ...(lead.company ? [['Company', lead.company]] : []), ...(lead.phone ? [['Phone', lead.phone]] : [])]}
                    steps={['Message received', 'Our team reads it and replies by email', 'A call, if you would like one']}
                    actions={[['Book a demo', DEMO_PATH, true], ['Send a sample', SAMPLE_URL]]}
                  />
                )}
                {done === 'failed' && (
                  <>
                    <h2>Your message couldn&rsquo;t be sent</h2>
                    <p>
                      Please <a href={mailtoHref(lead)}>send it by email</a> instead, or call us on {PHONE}.
                    </p>
                  </>
                )}
              </div>
            ) : (
              <form ref={formRef} className="dm-form" noValidate onSubmit={submit}>
                <div className="ct-row">
                  <div className="dm-field">
                    <label htmlFor={`${base}-name`}>Full name</label>
                    <div className="dm-input">
                      <User size={17} aria-hidden="true" />
                      <input {...fieldProps('name')} type="text" autoComplete="name" placeholder="Jane Cooper" />
                    </div>
                    {err('name')}
                  </div>
                  <div className="dm-field">
                    <label htmlFor={`${base}-email`}>Work email</label>
                    <div className="dm-input">
                      <Mail size={17} aria-hidden="true" />
                      <input {...fieldProps('email')} type="email" autoComplete="email" inputMode="email" placeholder="jane@company.com" />
                    </div>
                    {err('email')}
                  </div>
                </div>
                <PhoneField
                  id={`${base}-phone`}
                  country={values.country}
                  number={values.phone}
                  onCountry={(v) => set('country', v)}
                  onNumber={(v) => set('phone', v)}
                  error={errors.phone}
                />
                <div className="dm-field">
                  <label htmlFor={`${base}-company`}>Company</label>
                  <div className="dm-input">
                    <Building2 size={17} aria-hidden="true" />
                    <input {...fieldProps('company')} type="text" autoComplete="organization" placeholder="Company name" />
                  </div>
                  {err('company')}
                </div>
                <div className="dm-field">
                  <label htmlFor={`${base}-message`}>Message</label>
                  <textarea {...fieldProps('message')} className="ct-textarea" rows={5} placeholder="How can we help?" />
                  {err('message')}
                </div>
                <button type="submit" className="dm-submit" disabled={sending}>
                  {sending ? (
                    <>
                      <Loader2 size={18} className="dm-spin" aria-hidden="true" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <ArrowRight size={18} aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="dm-note">
                  <Lock size={13} aria-hidden="true" />
                  {' Used only to answer your message.'}
                </p>
              </form>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
