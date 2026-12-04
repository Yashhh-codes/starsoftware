import { WP_API_URL } from './cms';

// Where the site's forms send their leads (src/utils/leads.js).
//
// Every form goes to one of the Star team's Contact Form 7 forms in WordPress,
// the same ones the old site used. Contact Form 7 emails the team, saves the
// entry and adds the row to their Google Sheet, so the lead process stays as
// it was. Demo requests also go to HubSpot (src/utils/hubspot.js).
//
// The forms' field names come from the live site's HTML (Nov 2026). If the
// team renames a field in WordPress, change it here too. Phone numbers go in
// whole, with their country code (+1 555...), so the forms' separate
// country-code lists are left empty.

// Contact Form 7's REST address, next to the WordPress API the blog uses.
export const CF7_API_URL = WP_API_URL.replace(/\/wp\/v2$/, '/contact-form-7/v1');

// The plugin version the forms were read from; Contact Form 7 only uses it
// for logging.
export const CF7_VERSION = '6.1.7';

// WordPress's anti-spam plugin, WP Armour (Honeypot), rejects any Contact
// Form 7 entry without its hidden fields ("Spamming or your Javascript is
// disabled"). On the old site its script added them to every form; these are
// the same fields: the site's token (name and value from the plugin's
// wpa_field_info on the page) and its trap field, which must stay empty. If
// the team resets the plugin, the token changes: read it again from the
// WordPress page source (wpa_field_info, base64 JSON) and update it here.
export const WP_ARMOUR_FIELDS = {
  ciwhjh9794: '574281',
  field_9c4e21a7: '',
};

// "Talk to our team" (form 835): demo requests, contact messages, sample
// documents. It has no file field, so a sample document's name goes in the
// message and the team asks the visitor for the file.
export const CF7_TALK_TO_US = {
  id: 835,
  fields: {
    name: 'requestname',
    company: 'orgname',
    email: 'requestemail',
    phone: 'tel-784',
    message: 'requestmessage',
    time: 'timestamp',
    page: 'source_page',
  },
  required: ['name', 'company', 'email'],
};

// "Get Instant Access" (form 5486): whitepaper downloads.
export const CF7_WHITEPAPER = {
  id: 5486,
  fields: {
    name: 'qaf-name',
    company: 'qaf-company',
    email: 'qaf-email',
    phone: 'qaf-phone',
    message: 'qarequestmessage',
    time: 'timestamp',
  },
  required: ['name', 'company', 'email'],
};

// "Apply Now" (form 1237): job applications, with the CV attached.
export const CF7_CAREER = {
  id: 1237,
  fields: {
    name: 'career-name',
    email: 'career-email',
    position: 'career-position',
    file: 'career-file',
  },
  required: ['name', 'email', 'position', 'file'],
};

// The CV types the career form in WordPress accepts.
export const CV_ACCEPT = '.pdf,.txt';

