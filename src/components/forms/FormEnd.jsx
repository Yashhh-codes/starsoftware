import { useEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import './FormEnd.css';

// The screen a form turns into once it has been sent (Book a demo, Talk to
// us, Send a sample): a check, what was received, what happens next as three
// steps, and where to go from here. Shared so every form ends the same way.
//
// - kicker: a short status line ("Message sent");
// - title, text: the heading and one line under it;
// - level: the heading's level (1 on a page of its own, 2 or 3 in a section);
// - facts: [label, value] pairs shown as a receipt (the email, the file);
// - steps: three short lines; the first `done` of them are ticked, the next
//   is the current one;
// - actions: [label, href, primary?] links.
//
// It takes focus when it appears, so screen readers announce it, and scrolls
// itself into view when the form it replaced was taller than the screen.
export default function FormEnd({ kicker, title, text, level = 2, facts = [], steps = [], done = 1, actions = [], className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelector('.fe-title')?.focus({ preventScroll: true });
    // Its top under the site's bar (scroll-margin-top in FormEnd.css), when
    // the form it replaced left it out of sight.
    const { top } = el.getBoundingClientRect();
    if (top < 80 || top > window.innerHeight * 0.6) el.scrollIntoView({ block: 'start' });
  }, []);
  const Heading = `h${level}`;
  return (
    <div ref={ref} className={`fe ${className}`} role="status">
      <span className="fe-badge" aria-hidden="true">
        <svg viewBox="0 0 52 52">
          <circle className="fe-ring" cx="26" cy="26" r="24" />
          <path className="fe-tick" d="M15.5 27 22.5 34 37 18.5" />
        </svg>
      </span>
      {kicker && <p className="fe-kick">{kicker}</p>}
      <Heading className="fe-title" tabIndex={-1}>{title}</Heading>
      {text && <p className="fe-text">{text}</p>}

      {facts.length > 0 && (
        <dl className="fe-facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      {steps.length > 0 && (
        <div className="fe-next">
          <p className="fe-next-label">What happens next</p>
          <ol className="fe-steps">
            {steps.map((step, i) => (
              <li key={step} className={i < done ? 'is-done' : i === done ? 'is-on' : undefined}>
                <span className="fe-dot" aria-hidden="true">
                  {i < done ? <Check size={12} strokeWidth={3} /> : i + 1}
                </span>
                <span className="fe-step">
                  {step}
                  <span className="sr-only">{i < done ? ' (done)' : i === done ? ' (next)' : ''}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {actions.length > 0 && (
        <div className="fe-actions">
          {actions.map(([label, href, primary]) => (
            <a key={label} className={`fe-btn${primary ? ' is-primary' : ''}`} href={href}>
              {label}
              {primary && <ArrowRight size={16} aria-hidden="true" />}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// "Send a sample", once the document is saved: the same screen on every
// page's sample form. `file` is the visitor's document (some forms make it
// optional), `email` where the team replies, `type` the automation type.
export function SampleReceived({ file, files = file ? [file] : [], email, type, saved = true, level = 3 }) {
  // The request went, but the file couldn't be saved (too large, or a
  // failure): the team has its name and asks the visitor for it.
  if (file && !saved) {
    return (
      <FormEnd
        kicker="Request received"
        title="Thanks. Your request is with us."
        level={level}
        text={<>We couldn&rsquo;t attach {files.length > 1 ? 'your files' : <b>{file.name}</b>}. We&rsquo;ll email you at <b>{email}</b> to collect {files.length > 1 ? 'them' : 'it'} and book your walkthrough.</>}
        steps={['Request received', 'We email you for your document', 'We walk you through the results']}
      />
    );
  }
  return (
    <FormEnd
      kicker={file ? 'Sample received' : 'Request received'}
      title={file ? 'Thanks. Your sample is with us.' : 'Thanks. Your request is with us.'}
      level={level}
      text={<>We&rsquo;ll email you at <b>{email}</b> to book your walkthrough.</>}
      facts={[
        ...(files.length ? [[files.length > 1 ? 'Documents' : 'Document', files.map((f) => f.name).join(', ')]] : []),
        ...(type && type !== 'Other' ? [['Automation', type]] : []),
      ]}
      steps={file
        ? ['Sample received', 'Star’s AI reads your document', 'We walk you through the results']
        : ['Request received', 'We email you to set a time', 'We walk you through Star on your documents']}
    />
  );
}
