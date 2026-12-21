// The "Book a demo" flow: every demo button links to DEMO_PATH. A click
// opens the short form over the page (src/components/demo/DemoDialog.jsx);
// opening the address directly shows the same form as a page. Sending it
// passes the name, email and phone to WordPress (and to HubSpot when a form
// is set below), then goes to THANK_YOU_PATH: the
// scheduler below to book a slot when there is one, otherwise a note that
// the team will be in touch.
export const DEMO_PATH = '/book-a-demo/';
export const THANK_YOU_PATH = '/book-a-demo/thank-you';

// HubSpot's form submission API needs only the account's Hub ID (portal ID)
// and the form's ID; both are public (any HubSpot form embed shows them),
// so they live here rather than in a secret. The form needs First name,
// Last name and Email fields. While either is empty nothing goes to HubSpot;
// demo requests still go to WordPress (src/utils/leads.js) either way.
// The client's "Book a demo" form (HubSpot region na2, Dec 17): First Name,
// Last Name, Work Email and Phone Number (contact properties firstname,
// lastname, email, phone).
export const HUBSPOT_PORTAL_ID = '245515479';
export const HUBSPOT_FORM_ID = 'dace3cb8-721e-4e6f-a59d-8349da0dfbba';

// The demo form asks for a phone number (client, Nov 17). The Dec 17 HubSpot
// form has a Phone Number field (property: phone), so the number is sent,
// in international format (+91…).
export const HUBSPOT_SENDS_PHONE = true;

// The "Talk to us" form (/contact): the client's HubSpot form (region na2,
// Dec 17) with First Name, Last Name, Work Email, Phone Number, Company and
// Message (contact properties firstname, lastname, email, phone, company,
// message). Messages also go to WordPress (src/utils/leads.js); CONTACT_EMAIL
// is the fallback the visitor is offered if both fail.
export const CONTACT_FORM_ID = 'b0adb26a-548d-4ad2-b138-d6a69ed6479a';
export const CONTACT_EMAIL = 'info@starsoftware.co';

// The "Send a sample" forms (homepage and product pages): the client's
// HubSpot form (region na2, Dec 17) with First Name, Last Name, Work Email,
// Remarks (message) and Automation Type (document_automation, one of
// SAMPLE_TYPES). Its file field can't be filled through HubSpot's
// submission API, so the file's name goes in the message, as it does for
// WordPress, and the visitor is asked to email the file.
export const SAMPLE_FORM_ID = 'd71e0ec4-984a-4ac3-87f0-1b90840a2dc5';
export const SAMPLE_TYPES = ['Transcript', 'Mill test report (MTR)', 'Certificate of analysis (COA)', 'Invoice', 'Other', 'RFQ or drawing'];

// The booking calendar on the thank-you page, once one is confirmed: a
// Calendly link, or a HubSpot meetings link (https://meetings.hubspot.com/...);
// the name and email from the form are filled in for either. Empty, there's
// no calendar: the form asks for a request and the team arranges the time.
export const SCHEDULER_URL = 'https://calendly.com/robinstar/15min';

// The "Talk to us" contact form (also the way through when a demo request
// couldn't be passed on). It keeps the old site's /contact address.
export const CONTACT_URL = '/contact/';

// The "Send a sample" form at the foot of the homepage, for "Send us …" calls
// to action.
export const SAMPLE_URL = '/#contact';

// Where the form's details wait for the thank-you page (this browser tab
// only), so they never go into the address bar.
export const LEAD_STORAGE_KEY = 'star-demo-lead';
