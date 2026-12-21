import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { storyPath } from '../../data/sitePaths';
import Icon from './Icon';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';
import { STORIES } from '../../data/customerStories';

// Each story's summary and figures come from the Resources section's copy
// (src/data/customerStories.js), found by its slug; its photo is in
// /home/img/stories/<slug>.webp.
const MORE_STORIES = [
  {
    slug: 'success-story-nucor-skyline-transforms-financial-operations-with-invoice-automation',
    icon: 'invoice',
    title: 'Nucor Skyline cuts manual handling across financial operations with invoice automation.',
  },
  {
    slug: 'friedman-steel-streamlines-payments-with-automation-solution',
    icon: 'payment',
    title: 'Friedman Steel processes 3,000+ invoices a month, faster and more accurately.',
  },
  {
    slug: 'success-story-apollo-scientific-transforms-operations-with-ap-automation',
    icon: 'order',
    title: 'Apollo Scientific transforms high-volume accounts payable with AP automation.',
  },
];

const STORY_TOPIC = {
  ap: 'AP automation',
  ar: 'AR automation',
  po: 'Sales order automation',
  mtr: 'MTR automation',
  coa: 'COA and MTR automation',
};

// A line icon for each story, by what it automated, in the style of the
// solution cards' icons (the light fill is hidden here).
const T = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };
const STORY_ICON = {
  certificate: <><path d="M5 3.5h9l4.5 4.5v12.5H5z M14 3.5V8h4.5 M8 9h3.5 M8 12h6" {...T} /><circle cx="14.5" cy="16.2" r="2.4" fill="#fff" stroke="currentColor" strokeWidth={1.6} /><path d="M13.3 18.3l-.7 2.7 1.9-.9 1.9.9-.7-2.7" {...T} /></>,
  invoice: <><path d="M5.5 3.5h13v17l-2.2-1.4-2.1 1.4-2.2-1.4-2.1 1.4-2.2-1.4-2.2 1.4z M8.5 8h4 M8.5 11h7" {...T} /><path d="M9.2 14.6l1.6 1.6 3.4-3.6" {...T} /></>,
  payment: <><rect x="2.5" y="5" width="11" height="7.5" rx="1.8" {...T} /><circle cx="8" cy="8.75" r="1.7" {...T} /><path d="M7.5 13.8v2.7a2.5 2.5 0 0 0 2.5 2.5h1.8M10.6 17.3l1.7 1.7-1.7 1.7" {...T} /><path d="M14 11.5h6.5v9H14z M16 14.5h2.5M16 17.5h2.5" {...T} /></>,
  order: <><path d="M4 4h2l2.2 10.5h9.6L20 7H7" {...T} /><circle cx="9.5" cy="19" r="1.5" {...T} /><circle cx="16.5" cy="19" r="1.5" {...T} /><path d="M11 10.6l1.6 1.6 3-3.2" {...T} /></>,
};

function StoryIcon({ kind }) {
  return <span className="story-ic" aria-hidden="true"><svg viewBox="0 0 24 24">{STORY_ICON[kind]}</svg></span>;
}

const GUIDES = [
  {
    icon: 'checkSquare',
    title: 'Readiness assessment.',
    text: 'A 5-minute, 12-question diagnostic that shows where your MTR and COA process stands today.',
    file: '/home/downloads/star-mtr-coa-readiness-assessment.pdf',
  },
  {
    icon: 'book',
    title: "MTR and COA buyer's guide.",
    text: 'Standards complexity, validation, traceability and a 20-point vendor evaluation checklist.',
    file: '/home/downloads/star-mtr-coa-buyers-guide.pdf',
  },
  {
    icon: 'layers',
    title: 'Enterprise guide to IDP.',
    text: 'The six layers that turn documents into trusted, decision-ready data, from intake to ERP.',
    file: '/home/downloads/star-enterprise-guide-idp.pdf',
  },
];

const INDUSTRIES = [
  {
    name: 'Steel and metals',
    text: 'MTRs and COAs checked against ASTM and ASME, heat numbers traced to inventory.',
    img: '/home/img/photos/car-steel.webp',
    href: '/industries/metal-service-centers/',
  },
  {
    name: 'Pharma and chemicals',
    text: "Lab results checked against your specification, not just the supplier's limits.",
    img: '/home/img/photos/car-pharma.webp',
    href: '/industries/pharmaceutical-manufacturing/',
  },
  {
    name: 'Manufacturing',
    text: 'Certificates, drawings and supplier invoices flowing straight into quality and ERP.',
    img: '/home/img/photos/car-manufacturing.webp',
    href: '/industries/steel-metal-manufacturing/',
  },
  {
    name: 'Construction',
    text: 'Mill certificates and submittals verified before material reaches the site.',
    img: '/home/img/photos/car-construction.webp',
    href: '/industries/construction/',
  },
  {
    name: 'Financial services',
    text: 'Identity documents, statements and tax forms checked for audit-ready KYC.',
    img: '/home/img/photos/car-finance.webp',
    href: '/the-role-of-idp-in-audit-ready-kyc-processes/',
  },
  {
    name: 'Healthcare',
    text: 'Invoices and insurance forms processed with the controls compliance expects.',
    img: '/home/img/photos/car-healthcare.webp',
    href: '/how-ap-automation-helps-healthcare-companies-ensure-regulatory-compliance/',
  },
];

const QUOTES = [
  {
    id: 'q1',
    photo: '/home/img/photos/steel-tubes.webp',
    quote:
      'In our business, the test certificate is the value of our product, so maintaining traceability is critical. The software Star developed to read the certificate and map that output to the Quality Data System in our ERP makes the data very accessible to all of our users.',
    name: 'John Consolino',
    role: 'Director of Purchasing, American Piping Products',
    logo: { src: '/home/img/color/american-piping-products.png', width: 115, height: 34 },
  },
  {
    id: 'q2',
    photo: '/home/img/photos/coils-close.webp',
    quote:
      'Star Software was able to not only create our forms and tags, but their software allowed us to add additional fields not available out of the box. That proved to be the difference between a good implementation and a great one.',
    name: 'David Kirkland',
    role: 'General Manager of IT, Coilplus',
    logo: { src: '/home/img/color/coilplus.png', width: 122, height: 30 },
  },
  {
    id: 'q3',
    photo: '/home/img/photos/voice-ap-office.webp',
    quote:
      'Star Automation is a game changer. Best in class invoice data extraction. High accuracy, easy to implement, excellent support team!',
    name: 'Carly Malone',
    role: 'Application Manager',
  },
];

const QUOTE_INTERVAL_MS = 8000;

// The stories as an accordion; opened, a story shows its photo, company,
// summary and three figures, and links to the full story.
function StoryAccordion() {
  const [open, setOpen] = useState(-1);
  return (
    <div className="acc">
      {MORE_STORIES.map((story, i) => {
        const st = STORIES.find((x) => x.slug === story.slug);
        return (
          <div className={`acc-i${open === i ? ' open' : ''}`} key={story.slug}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <StoryIcon kind={story.icon} />
              <span className="acc-t">{story.title}</span>
              <i><Icon name="plus" /></i>
            </button>
            <div className="acc-b">
              <div className="acc-b-in">
                <div className="acc-story">
                  <div className="acc-photo">
                    <img src={`/home/img/stories/${story.slug}.webp`} alt="" width="1200" height="735" loading="lazy" />
                  </div>
                  <div className="acc-copy">
                    <p className="acc-k">{st.company}<span>{STORY_TOPIC[st.topic] || 'Customer story'}</span></p>
                    <p>{st.summary}</p>
                    <dl className="acc-figs">
                      {st.metrics.slice(0, 3).map((m) => (
                        <div key={m.label}><dt>{m.value}</dt><dd>{m.label}</dd></div>
                      ))}
                    </dl>
                    <Link className="link" to={storyPath(story.slug)}>Read the full story<Icon name="arr" /></Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// The industry cards drift slowly to the left on their own, the row repeated
// once so it loops without a seam. The track moves by transform, a fraction
// of a pixel each frame, so the motion stays smooth (scrolling only moves in
// whole pixels, which judders at this speed). It stops while hovered or
// focused and off screen; the arrows glide a card at a time, and on a
// touchscreen the row follows a drag. With reduced motion it's a plain
// scrolling row.
const DRIFT_SPEED = 14; // pixels a second
const GLIDE_MS = 650; // an arrow's step

function IndustryCarousel() {
  const rowRef = useRef(null);
  const trackRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(rowRef, { threshold: 0 });
  const held = useRef(false);
  const pos = useRef(0);
  const glide = useRef(null);
  const drag = useRef(null);
  const drift = !reduce;

  const cardStep = (el) => el.firstElementChild.getBoundingClientRect().width + 16;
  const step = (direction) => {
    if (!drift) {
      rowRef.current.scrollBy({ left: cardStep(rowRef.current) * direction, behavior: 'auto' });
      return;
    }
    glide.current = { from: pos.current, to: pos.current + cardStep(trackRef.current) * direction, start: performance.now() };
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!drift || !track || !onScreen) return undefined;
    let frame;
    let last = performance.now();
    // The width of one full set of cards: where the copy starts.
    const setWidth = () => track.children[INDUSTRIES.length].offsetLeft - track.children[0].offsetLeft;
    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const g = glide.current;
      if (g) {
        const k = Math.min(1, (now - g.start) / GLIDE_MS);
        pos.current = g.from + (g.to - g.from) * (1 - (1 - k) ** 3);
        if (k === 1) glide.current = null;
      } else if (!held.current && !drag.current && !document.hidden) {
        pos.current += DRIFT_SPEED * dt;
      }
      const w = setWidth();
      if (w > 0) {
        const wrapped = ((pos.current % w) + w) % w;
        if (g) {
          g.from += wrapped - pos.current;
          g.to += wrapped - pos.current;
        }
        pos.current = wrapped;
      }
      track.style.transform = `translate3d(${-pos.current}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [drift, onScreen]);

  const hold = (v) => () => { held.current = v; };
  const touch = {
    onTouchStart: (e) => {
      drag.current = { x: e.touches[0].clientX, from: pos.current };
      glide.current = null;
    },
    onTouchMove: (e) => {
      if (drag.current) pos.current = drag.current.from - (e.touches[0].clientX - drag.current.x);
    },
    onTouchEnd: () => { drag.current = null; },
  };

  const cards = (drift ? [...INDUSTRIES, ...INDUSTRIES] : INDUSTRIES).map((ind, n) => {
    const copy = n >= INDUSTRIES.length;
    return (
      <a className="car-i" href={ind.href} key={`${n}-${ind.name}`} aria-hidden={copy || undefined} tabIndex={copy ? -1 : undefined}>
        <span className="car-img">
          <img src={ind.img} alt="" width="1600" height="1067" loading="lazy" decoding="async" draggable="false" />
          <b>{ind.name}</b>
        </span>
        <span className="car-t">{ind.text}</span>
        <span className="link">Explore {ind.name.toLowerCase()}<Icon name="arr" /></span>
      </a>
    );
  });

  return (
    <>
      <div className="car-nav">
        <button type="button" className="car-b" aria-label="Previous" onClick={() => step(-1)}><Icon name="left" /></button>
        <button type="button" className="car-b" aria-label="Next" onClick={() => step(1)}><Icon name="right" /></button>
      </div>
      {drift ? (
        <div
          className="car is-drift"
          ref={rowRef}
          onMouseEnter={hold(true)}
          onMouseLeave={hold(false)}
          onFocus={hold(true)}
          onBlur={(e) => { if (!rowRef.current.contains(e.relatedTarget)) held.current = false; }}
          {...touch}
        >
          <div className="car-track" ref={trackRef}>{cards}</div>
        </div>
      ) : (
        <div className="car" ref={rowRef}>{cards}</div>
      )}
    </>
  );
}

// Customer quotes: a photo with an overlapping quote card and a dot pager.
// They advance on their own, each for its full time while its dot fills;
// picking one starts its time afresh. Phones can also swipe between them.
function Voices() {
  const wrapRef = useRef(null);
  const pickRef = useRef(null);
  const touch = useRef(null);
  const reduce = usePrefersReducedMotion();
  const onScreen = useInView(wrapRef, { threshold: 0.35 });
  const [current, setCurrent] = useState(0);
  const auto = !reduce && onScreen;

  useEffect(() => {
    if (!auto) return undefined;
    const timer = setTimeout(() => setCurrent((k) => (k + 1) % QUOTES.length), QUOTE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [auto, current]);

  const choose = (i, focus) => {
    setCurrent(i);
    if (focus) pickRef.current.children[i].focus();
  };
  const onKeyDown = (event, i) => {
    const next = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!next) return;
    event.preventDefault();
    choose((i + next + QUOTES.length) % QUOTES.length, true);
  };
  const onTouchStart = (event) => {
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };
  const onTouchEnd = (event) => {
    if (!touch.current) return;
    const dx = event.changedTouches[0].clientX - touch.current.x;
    const dy = event.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
    choose((current + (dx < 0 ? 1 : QUOTES.length - 1)) % QUOTES.length);
  };

  return (
    <div className={`voices${auto ? ' auto' : ''}`} ref={wrapRef}>
      <div className="voice-media" aria-hidden="true">
        {QUOTES.map((q, i) => (
          <img
            key={q.id}
            className={`vm${i === current ? ' is-on' : ''}`}
            src={q.photo}
            alt=""
            width="1600"
            height="1067"
            loading="lazy"
          />
        ))}
      </div>
      <div className="voice-body">
        <div className="voice-stage" aria-live="polite" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {QUOTES.map((q, i) => (
            <figure className={`voice${i === current ? ' is-active' : ''}`} id={`hp-${q.id}`} key={q.id} hidden={i !== current}>
              <blockquote>&ldquo;{q.quote}&rdquo;</blockquote>
              <figcaption>
                {q.logo && <img src={q.logo.src} alt="" width={q.logo.width} height={q.logo.height} loading="lazy" />}
                <span><b>{q.name}</b>{q.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="voice-pick" role="tablist" aria-label="Customer quotes" ref={pickRef}>
          {QUOTES.map((q, i) => (
            <button
              key={q.id}
              type="button"
              role="tab"
              aria-selected={i === current}
              aria-controls={`hp-${q.id}`}
              tabIndex={i === current ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(event) => onKeyDown(event, i)}
            >
              <b>{q.name}</b>
              {/* Remounted on every change so the fill restarts. */}
              <i key={i === current ? `on-${current}` : 'off'} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CustomersSection() {
  return (
    <section className="sec" id="company">
      <div className="wrap">
        <h2 className="statement">
          Trusted where documents carry the risk.{' '}
          <span>Steel service centers, mills and finance teams run their paperwork on Star.</span>
        </h2>
      </div>

      <div className="rule" />
      <div className="wrap">
        <div className="split">
          <div>
            <h3 className="h-sm">Automate certificates across every mill and supplier</h3>
            <Link className="btn btn-primary" to="/resources/#stories">
              See all customer stories<Icon name="arr" />
            </Link>
          </div>
          <p className="split-p">
            From mill test certificates to supplier invoices, metals companies use Star to take manual keying out
            of receiving, quality and accounts payable.
          </p>
        </div>

        <div className="story">
          <div className="story-h">
            <StoryIcon kind="certificate" />
            <p>Flack Global Metals boosts efficiency with automated MTC processing.</p>
            <Link
              className="btn btn-outline"
              to="/our-story/flack-global-metals-boosts-efficiency-with-automated-mtc-processing/"
            >
              Read the story<Icon name="arr" />
            </Link>
          </div>
          <div className="story-img">
            <img
              src="/home/img/photos/service-center-coils.webp"
              alt="Rows of steel coils and plate stacks in a bright service center warehouse"
              width="2560"
              height="1104"
              loading="lazy"
            />
          </div>
          <div className="story-meta">
            <span><b>MTC automation</b></span>
            <span><b>ASME and ASTM</b> workflows</span>
            <span><b>Used for</b> extraction, standards conversion and ERP sync</span>
          </div>
          <StoryAccordion />
        </div>

        <h3 className="h-sm h-gap" id="guides">Free guides for teams automating certificates</h3>
        <div className="cols3">
          {GUIDES.map((g) => (
            <a className="col" href={g.file} download key={g.file}>
              <span className="ico"><Icon name={g.icon} /></span>
              <p><b>{g.title}</b> {g.text}</p>
              <span className="link">Download PDF<Icon name="arr" /></span>
            </a>
          ))}
        </div>
      </div>

      <div className="rule" />
      <div className="wrap" id="industry-stories">
        <div className="split">
          <div>
            <h3 className="h-sm">Built for every document-heavy industry</h3>
            <a className="btn btn-primary" href="/#industries">
              Explore all industries<Icon name="arr" />
            </a>
          </div>
          <p className="split-p">
            Every industry has its own documents and rules. The same agents read certificates in a steel yard, lab
            reports in pharma and transcripts at a university.
          </p>
        </div>
        <IndustryCarousel />
      </div>

      <div className="rule" />
      <div className="wrap">
        <Voices />
      </div>
    </section>
  );
}
