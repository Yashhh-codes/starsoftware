// Ported from the live site (starsoftware.co), chunk DemoThankYou-Dr34K28Y.js.
import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Clock, Video, Mail, Phone, Check } from 'lucide-react';
import { splitName, LEAD_STORAGE_KEY, CALENDLY_URL } from '../core';
import { Navbar, Footer } from '../Footer';
import './DemoThankYou.page.css';

function y(s) {
  if (s != null && s.lead) return s.lead;
  try {
    return JSON.parse(sessionStorage.getItem(LEAD_STORAGE_KEY)) || null;
  } catch {
    return null;
  }
}
function b(s) {
  const t = new URL(CALENDLY_URL),
    i = (r, a) => a && t.searchParams.set(r, a);
  if (t.hostname.endsWith("calendly.com")) i("embed_domain", window.location.hostname), i("embed_type", "Inline"), i("hide_gdpr_banner", "1"), i("hide_event_type_details", "1"), i("primary_color", "0055ff"), i("name", s == null ? void 0 : s.name), i("email", s == null ? void 0 : s.email);else {
    const {
      first: r,
      last: a
    } = splitName((s == null ? void 0 : s.name) || "");
    i("embed", "true"), i("firstName", r), i("lastName", a), i("email", s == null ? void 0 : s.email);
  }
  return t.toString();
}
function k() {
  const [s, t] = useState(null);
  return useEffect(() => {
    const i = r => {
      var d;
      const {
        origin: a,
        data: n
      } = r;
      let c = null;
      a === "https://calendly.com" && (n == null ? void 0 : n.event) === "calendly.page_height" && (c = parseInt((d = n.payload) == null ? void 0 : d.height, 10)), a.startsWith("https://") && a.endsWith(".hubspot.com") && n != null && n.meetingsHeight && (c = Number(n.meetingsHeight)), c >= 400 && t(c);
    };
    return window.addEventListener("message", i), () => window.removeEventListener("message", i);
  }, []), s;
}
function S({
  lead: s,
  firstName: t
}) {
  const i = useMemo(() => b(s), [s]),
    r = k();
  return <div className="dm-book"><aside className="dm-summary"><span className="dm-aside-glow" aria-hidden="true" /><div className="dm-progress dm-progress--dark" aria-label="Step 2 of 2: pick a time"><span className="dm-progress-label">Step 2 <i>of 2</i></span><span className="dm-progress-bar is-full" aria-hidden="true"><span /></span></div><h1 className="dm-summary-title">{t ? `Almost there, ${t}.` : "Pick a time for your demo."}</h1><p className="dm-summary-text">Choose a slot in the calendar to confirm your demo.</p><dl className="dm-summary-meta"><div><dt><Clock size={15} aria-hidden="true" /> Duration</dt><dd>15 minutes</dd></div><div><dt><Video size={15} aria-hidden="true" /> Where</dt><dd>Video call, link in your invite</dd></div>{(s == null ? void 0 : s.email) && <div><dt><Mail size={15} aria-hidden="true" /> Invite to</dt><dd>{s.email}</dd></div>}{(s == null ? void 0 : s.phone) && <div><dt><Phone size={15} aria-hidden="true" /> Phone</dt><dd>{s.phone}</dd></div>}</dl><ol className="dm-timeline"><li className="is-done"><span><Check size={12} strokeWidth={3} aria-hidden="true" /></span>Details received</li><li className="is-on"><span>2</span>Pick a time that suits you</li><li><span>3</span>Calendar invite lands in your inbox</li></ol></aside><div className="dm-calendar"><iframe src={i} title="Pick a time for your Star Software demo" loading="eager" style={r ? {
        height: `${r}px`
      } : void 0} /></div></div>;
}
function _() {
  const {
      state: s
    } = useLocation(),
    t = useMemo(() => y(s), [s]),
    i = t ? splitName(t.name).first : "",
    r = i.charAt(0).toUpperCase() + i.slice(1);
  return useEffect(() => {
    const a = document.title;
    document.title = "Pick a time for your demo | Star Software";
    const n = document.createElement("meta");
    return n.name = "robots", n.content = "noindex, nofollow", document.head.appendChild(n), () => {
      document.title = a, n.remove();
    };
  }, []), <div className="dm-page"><Navbar variant="solid" /><main className="dm-page-main dm-thanks dm-thanks--book"><S lead={t} firstName={r} /></main><Footer /></div>;
}
export default _;
