import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, Clock, Mail, MessageSquareText, Phone, Video } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CONTACT_URL, DEMO_PATH, LEAD_STORAGE_KEY, SAMPLE_URL, SCHEDULER_URL } from '../data/demo';
import FormEnd from '../components/forms/FormEnd';
import { splitName } from '../utils/hubspot';
import '../components/demo/demo.css';

// The details from the form: passed along with the page change, or kept in
// this tab's storage so a reload still has them. A direct visit has none.
function readLead(state) {
  if (state?.lead) return state.lead;
  try {
    return JSON.parse(sessionStorage.getItem(LEAD_STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}

// The scheduler's address with the visitor's name and email filled in:
// Calendly and HubSpot meetings each take them by their own names.
function schedulerSrc(lead) {
  const url = new URL(SCHEDULER_URL);
  const set = (key, value) => value && url.searchParams.set(key, value);
  if (url.hostname.endsWith('calendly.com')) {
    set('embed_domain', window.location.hostname);
    set('embed_type', 'Inline');
    set('hide_gdpr_banner', '1');
    set('hide_event_type_details', '1');
    set('primary_color', '0055ff');
    set('name', lead?.name);
    set('email', lead?.email);
  } else {
    const { first, last } = splitName(lead?.name || '');
    set('embed', 'true');
    set('firstName', first);
    set('lastName', last);
    set('email', lead?.email);
  }
  return url.toString();
}

// The scheduler reports how tall its content is (Calendly as
// "calendly.page_height", HubSpot meetings as meetingsHeight), so the frame
// can match it and the calendar never scrolls inside the page. The small
// heights sent while it loads are ignored.
function useSchedulerHeight() {
  const [height, setHeight] = useState(null);
  useEffect(() => {
    const onMessage = (event) => {
      const { origin, data } = event;
      let reported = null;
      if (origin === 'https://calendly.com' && data?.event === 'calendly.page_height') reported = parseInt(data.payload?.height, 10);
      if (origin.startsWith('https://') && origin.endsWith('.hubspot.com') && data?.meetingsHeight) reported = Number(data.meetingsHeight);
      if (reported >= 400) setHeight(reported);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  return height;
}

// Calls onBooked once a time is booked in the scheduler: Calendly sends
// "calendly.event_scheduled", HubSpot meetings meetingBookSucceeded.
function useBooked(onBooked) {
  useEffect(() => {
    const onMessage = ({ origin, data }) => {
      if (origin === 'https://calendly.com' && data?.event === 'calendly.event_scheduled') onBooked();
      if (origin.startsWith('https://') && origin.endsWith('.hubspot.com') && data?.meetingBookSucceeded) onBooked();
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [onBooked]);
}

// The end of the demo flow, once a time is booked.
function Booked({ lead, firstName }) {
  return (
    <div className="dm-booked">
      <FormEnd
        level={1}
        kicker="Demo booked"
        title={firstName ? `You’re booked, ${firstName}.` : 'Your demo is booked.'}
        text={lead?.email
          ? <>Your calendar invite is on its way to <b>{lead.email}</b>, with the video link inside.</>
          : 'Your calendar invite is on its way, with the video link inside.'}
        facts={[['Duration', '15 minutes'], ['Where', 'Video call, link in your invite']]}
        steps={['Details received', 'Time booked', 'Calendar invite lands in your inbox']}
        done={2}
        actions={[['Send a sample', SAMPLE_URL, true], ['Browse resources', '/resources/']]}
      />
    </div>
  );
}

// Step two with a calendar: a summary of the request beside the scheduler.
function Scheduler({ lead, firstName, onBooked }) {
  const src = useMemo(() => schedulerSrc(lead), [lead]);
  const height = useSchedulerHeight();
  useBooked(onBooked);
  return (
    <div className="dm-book">
      <aside className="dm-summary">
        <span className="dm-aside-glow" aria-hidden="true" />
        <div className="dm-progress dm-progress--dark" aria-label="Step 2 of 2: pick a time">
          <span className="dm-progress-label">
            Step 2 <i>of 2</i>
          </span>
          <span className="dm-progress-bar is-full" aria-hidden="true">
            <span />
          </span>
        </div>
        <h1 className="dm-summary-title">{firstName ? `Almost there, ${firstName}.` : 'Pick a time for your demo.'}</h1>
        <p className="dm-summary-text">Choose a slot in the calendar to confirm your demo.</p>

        <dl className="dm-summary-meta">
          <div>
            <dt>
              <Clock size={15} aria-hidden="true" /> Duration
            </dt>
            <dd>15 minutes</dd>
          </div>
          <div>
            <dt>
              <Video size={15} aria-hidden="true" /> Where
            </dt>
            <dd>Video call, link in your invite</dd>
          </div>
          {lead?.email && (
            <div>
              <dt>
                <Mail size={15} aria-hidden="true" /> Invite to
              </dt>
              <dd>{lead.email}</dd>
            </div>
          )}
          {lead?.phone && (
            <div>
              <dt>
                <Phone size={15} aria-hidden="true" /> Phone
              </dt>
              <dd>{lead.phone}</dd>
            </div>
          )}
        </dl>

        <ol className="dm-timeline">
          <li className="is-done">
            <span>
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
            Details received
          </li>
          <li className="is-on">
            <span>2</span>
            Pick a time that suits you
          </li>
          <li>
            <span>3</span>
            Calendar invite lands in your inbox
          </li>
        </ol>
      </aside>

      <div className="dm-calendar">
        <iframe
          src={src}
          title="Pick a time for your Star Software demo"
          loading="eager"
          style={height ? { height: `${height}px` } : undefined}
        />
      </div>
    </div>
  );
}

// Without a calendar: what happens next. It only says the team will be in
// touch when HubSpot took the request; otherwise (not connected yet, or it
// failed) it points to the contact page, so no request is lost unseen. A
// visit with no request at all is pointed to the form.
function Confirmation({ lead, firstName }) {
  if (!lead) {
    return (
      <div className="dm-confirm">
        <h1 className="dm-page-title">Book a demo</h1>
        <p className="dm-page-text">Tell us who you are and our team will get in touch to arrange a time.</p>
        <div className="dm-confirm-actions">
          <Link className="dm-submit dm-btn" to={DEMO_PATH}>
            Request a demo <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  if (lead.sent) {
    return (
      <div className="dm-booked">
        <FormEnd
          level={1}
          kicker="Request received"
          title={`Thanks, ${firstName}. We’ve got your request.`}
          text={<>Our team will be in touch at <b>{lead.email}</b> to arrange a time for your demo.</>}
          steps={['Details received', 'We email you to arrange a time', 'Your demo on a video call']}
          actions={[['Send a sample', SAMPLE_URL, true], ['Browse resources', '/resources/']]}
        />
      </div>
    );
  }

  return (
    <div className="dm-confirm">
      <span className="dm-confirm-icon" aria-hidden="true">
        <MessageSquareText size={26} />
      </span>
      <h1 className="dm-page-title">Thanks, {firstName}. One more step.</h1>
      <p className="dm-page-text">
        Please send us a quick message through our contact form, and our team will get back to you to arrange a time
        for your demo.
      </p>
      <div className="dm-confirm-actions">
        <a className="dm-submit dm-btn" href={CONTACT_URL}>
          Go to the contact form <ArrowRight size={18} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

// /book-a-demo/thank-you: after the form. Kept out of search results; it
// only makes sense after the form.
export default function DemoThankYou() {
  const { state } = useLocation();
  const lead = useMemo(() => readLead(state), [state]);
  const first = lead ? splitName(lead.name).first : '';
  const firstName = first.charAt(0).toUpperCase() + first.slice(1);
  const [booked, setBooked] = useState(false);
  const onBooked = useCallback(() => setBooked(true), []);

  useEffect(() => {
    const previous = document.title;
    document.title = SCHEDULER_URL ? 'Pick a time for your demo | Star Software' : 'Thank you | Star Software';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => {
      document.title = previous;
      robots.remove();
    };
  }, []);

  useEffect(() => {
    if (booked) document.title = 'Demo booked | Star Software';
  }, [booked]);

  return (
    <div className="dm-page">
      <Navbar variant="solid" />
      <main className={`dm-page-main dm-thanks${SCHEDULER_URL && !booked ? ' dm-thanks--book' : ' dm-thanks--note'}`}>
        {booked && <Booked lead={lead} firstName={firstName} />}
        {!booked && (SCHEDULER_URL
          ? <Scheduler lead={lead} firstName={firstName} onBooked={onBooked} />
          : <Confirmation lead={lead} firstName={firstName} />)}
      </main>
      <Footer />
    </div>
  );
}
