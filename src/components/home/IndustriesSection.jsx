import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { usePrefersReducedMotion } from '../../hooks/useHomeMotion';

// Tabs with an industry page link to it; the other three link to their
// articles in the site's Resources section.
const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };

const INDUSTRIES = [
  {
    name: 'Steel and metals',
    doc: {
      title: 'Mill test report',
      id: 'Heat 24A8871',
      fields: [['Grade', 'ASTM A572 Gr. 50'], ['Yield strength', '58.2 ksi'], ['Carbon', '0.21%'], ['Heat number', '24A8871']],
      action: 'Matched to PO 4417 and posted to inventory',
    },
    photo: '/home/img/photos/hero-coils.webp',
    colour: '#8a85f5',
    icon: <><circle cx="12" cy="12" r="8.5" {...S} /><circle cx="12" cy="12" r="5.2" {...S} /><circle cx="12" cy="12" r="2" {...S} /></>,
    text: 'Mill certificates checked against ASTM and ASME, heat numbers traced to inventory, and metal invoices matched to purchase orders.',
    tags: ['MTRs and MTCs', 'COAs', 'Metal invoices', 'Bills of lading', 'Packing slips'],
    link: ['Explore steel and metals', '/industries/metal-service-centers/'],
  },
  {
    name: 'Pharma and chemicals',
    doc: {
      title: 'Certificate of analysis',
      id: 'Lot PC-24-0917',
      fields: [['Assay', '99.8%'], ['Water (KF)', '0.2%'], ['Related substances', '0.08%'], ['Spec revision', 'Rev. 7, current']],
      action: 'Batch cleared against your specification',
    },
    photo: '/home/img/photos/pharma-lab.webp',
    colour: '#2DD4BF',
    icon: <path d="M9.5 3h5M10.5 3v6l-5 8.6A2 2 0 007.2 21h9.6a2 2 0 001.7-3.4l-5-8.6V3M7.6 15h8.8" {...S} />,
    text: 'Certificates of analysis checked against your specification, the pharmacopeial grade and the latest specification revision before a batch is released.',
    tags: ['COAs', 'Specifications', 'Supplier qualification', 'Batch records'],
    link: ['Explore pharma and chemicals', '/industries/pharmaceutical-manufacturing/'],
  },
  {
    name: 'Manufacturing',
    doc: {
      title: 'Supplier certificate',
      id: 'PO 7731',
      fields: [['Part number', '4471-B'], ['Material', '6061-T6'], ['Hardness', '95 HRB'], ['Drawing revision', 'Rev. C']],
      action: 'Recorded in your QMS',
    },
    photo: '/home/img/photos/worker-tablet.webp',
    colour: '#F5A524',
    icon: <><circle cx="12" cy="12" r="3.2" {...S} /><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M5.5 18.5l1.8-1.8M16.7 7.3l1.8-1.8" {...S} /></>,
    text: 'Engineering documents, invoices, quality records and supplier data read and validated before they reach your ERP or QMS.',
    tags: ['Quality records', 'Supplier certificates', 'Invoices', 'Drawings and RFQs'],
    link: ['Explore manufacturing', '/industries/steel-metal-manufacturing/'],
  },
  {
    name: 'Construction',
    doc: {
      title: 'Mill certificate',
      id: 'Job 2207',
      fields: [['Grade', 'ASTM A992'], ['Heat number', '73-1180'], ['Delivery ticket', 'DT-5521'], ['Submittal', 'S-014']],
      action: 'Filed against job 2207',
    },
    photo: '/home/img/photos/foundry.webp',
    colour: '#F97316',
    icon: <path d="M4 21V9l6-4v16M10 21h10V11l-5-3M4 21h17M14 13h2M14 16.5h2M6.5 12h1M6.5 15.5h1" {...S} />,
    text: 'Mill certificates for structural steel, procurement documents and project paperwork checked and filed against each job.',
    tags: ['Mill certificates', 'Delivery tickets', 'Invoices', 'Submittals'],
    link: ['Explore construction', '/industries/construction/'],
  },
  {
    name: 'Healthcare',
    doc: {
      title: 'Supplier invoice',
      id: 'INV-30412',
      fields: [['Supplier', 'Northfield Medical'], ['Amount', '$12,480.00'], ['Purchase order', 'PO 8812, matched'], ['Contract rate', 'Within terms']],
      action: 'Approved, with the audit trail kept',
    },
    photo: '/home/img/photos/qa-inspector.webp',
    colour: '#3cd7ff',
    icon: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M12 8.5v6M9 11.5h6" {...S} />,
    text: 'Supplier invoices and compliance records processed with the audit trail that regulated operations need.',
    tags: ['Invoices', 'Supplier contracts', 'Compliance records'],
    link: ['How AP automation helps healthcare companies stay compliant', '/how-ap-automation-helps-healthcare-companies-ensure-regulatory-compliance/'],
  },
  {
    name: 'Financial services',
    doc: {
      title: 'KYC file',
      id: 'Applicant 0981',
      fields: [['ID document', 'Passport'], ['Name match', 'All documents'], ['Proof of address', 'Bank statement'], ['Tax ID', 'Verified']],
      action: 'Ready for onboarding review',
    },
    photo: '/home/img/photos/reviewing-forms.webp',
    colour: '#60A5FA',
    icon: <path d="M3 9.5L12 4l9 5.5M5 10v8M9.7 10v8M14.3 10v8M19 10v8M3 20.5h18" {...S} />,
    text: 'KYC documents, bank statements and lending files extracted and verified for audit-ready onboarding.',
    tags: ['Bank statements', 'Passports and IDs', 'Tax returns', 'Balance sheets'],
    link: ['The role of IDP in audit-ready KYC', '/the-role-of-idp-in-audit-ready-kyc-processes/'],
  },
  {
    name: 'Education',
    doc: {
      title: 'Transcript',
      id: 'Student 20391',
      fields: [['Institution', 'Accredited'], ['Cumulative GPA', '3.62'], ['Credits earned', '96'], ['Courses', '32 recorded']],
      action: 'Entered in your student system',
    },
    photo: '/home/img/photos/paper-stack.webp',
    colour: '#a9a4ff',
    icon: <path d="M2.5 9.5L12 5l9.5 4.5L12 14zM6.5 11.5v4.2c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2M21.5 9.5v5" {...S} />,
    text: 'Transcripts and student records read and entered automatically, so registrars can spend their time on students.',
    tags: ['Transcripts', 'Applications', 'Student records'],
    link: ['How automation frees registrars for high-value work', '/how-intelligent-automation-frees-u-s-registrars-for-high-value-work/'],
  },
];

// An industry's document as Star sees it: a window with the page, the values
// read from it (highlighted on the page, checked in the list) and what
// happens next, in the industry's colour.
function DocPreview({ item }) {
  const d = item.doc;
  return (
    <div className="ip" style={{ '--c': item.colour }}>
      <div className="ip-bar">
        <span className="ip-dots"><i /><i /><i /></span>
        <span className="ip-name">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8.5L19 7.5V21H6z M14.5 3v4.5H19" {...S} /></svg>
          {d.title}
        </span>
        <span className="ip-id">{d.id}</span>
        <span className="ip-ok"><Icon name="check" />Verified</span>
      </div>
      <div className="ip-body">
        <div className="ip-page" aria-hidden="true">
          <i className="ip-h" />
          <i className="ip-s" />
          {d.fields.map((f, n) => <span key={f[0]} style={{ '--n': n }}><i /><i /></span>)}
          <i className="ip-l" />
          <i className="ip-l ip-l2" />
        </div>
        <ul className="ip-fields">
          {d.fields.map(([k, v], n) => (
            <li key={k} style={{ '--n': n }}><span>{k}</span><b>{v}</b><em><Icon name="check" /></em></li>
          ))}
        </ul>
      </div>
      <div className="ip-foot"><span className="ip-pulse" />{d.action}</div>
    </div>
  );
}

// "One automation engine": the industries as a rail on the left, each with its
// documents; on the right a panel with the industry's photo, its sample
// document as Star reads it, the description and a link. (Layout from the
// Star team, Nov 2026.)
// Defaults to the homepage's industries; product pages pass their own
// `items` (same shape, each with a `doc`), `heading` [lead, follow-on] and
// section `id`.
// Each homepage industry's sample document, by name, for pages that show the
// same industries.
export const INDUSTRY_DOCS = Object.fromEntries(INDUSTRIES.map((x) => [x.name, x.doc]));

export default function IndustriesSection({ items = INDUSTRIES, heading, id = 'industries' }) {
  const tabsRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const timer = useRef(null);

  const select = (i, focus) => {
    setActive(i);
    const list = tabsRef.current;
    const tab = list.children[i];
    if (focus) tab.focus({ preventScroll: true });
    // Phones show the industries as one scrolling row: bring the picked one
    // to the middle of the row, without moving the page.
    if (list.scrollWidth > list.clientWidth + 1) {
      const l = list.getBoundingClientRect();
      const t = tab.getBoundingClientRect();
      list.scrollTo({ left: list.scrollLeft + (t.left - l.left) - (l.width - t.width) / 2, behavior: reduce ? 'auto' : 'smooth' });
    }
    clearTimeout(timer.current);
    if (reduce) {
      setShown(i);
      return;
    }
    setSwapping(true);
    timer.current = setTimeout(() => {
      setShown(i);
      setSwapping(false);
    }, 220);
  };
  const onKeyDown = (event, i) => {
    const next = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!next) return;
    event.preventDefault();
    select((i + next + items.length) % items.length, true);
  };

  const ind = items[shown];
  return (
    <section className="sec ind-sec" id={id}>
      <div className="wrap">
        <h2 className="statement">
          {heading ? heading[0] : 'One automation engine.'}{' '}
          <span>{heading ? heading[1] : 'Many industries, each with its own documents and rules.'}</span>
        </h2>
        <div className="ind">
          <div className="ind-rail">
            <p className="ind-k"><b>{items.length}</b> industries we serve</p>
            <div className="ind-list" role="tablist" aria-label="Industries" aria-orientation="vertical" ref={tabsRef}>
            {items.map((x, i) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                id={`hp-ind-tab-${i}`}
                aria-selected={i === active}
                aria-controls="hp-ind-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(event) => onKeyDown(event, i)}
              >
                <span className="ind-ic" style={{ '--c': x.colour }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">{x.icon}</svg>
                </span>
                <span className="ind-name"><b>{x.name}</b><small>{x.tags.slice(0, 3).join(' · ')}</small></span>
                <Icon name="arr" className="ind-go" />
              </button>
            ))}
            </div>
          </div>
          <div
            className={`ind-panel${swapping ? ' swap' : ''}`}
            id="hp-ind-panel"
            role="tabpanel"
            aria-labelledby={`hp-ind-tab-${shown}`}
          >
            <div className="ind-visual">
              <img src={ind.photo} alt="" loading="lazy" decoding="async" />
              <div className="ind-docs"><DocPreview item={ind} /></div>
            </div>
            <div className="ind-text">
              <h3 className="ind-title">{ind.name}</h3>
              <p className="ind-desc">{ind.text}</p>
              <ul className="ind-tags">{ind.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {ind.link[1].startsWith('/')
                ? <Link className="ind-page" to={ind.link[1]}>{ind.link[0]}<Icon name="arr" /></Link>
                : <a className="link ind-link" href={ind.link[1]}>{ind.link[0]}<Icon name="arr" /></a>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
