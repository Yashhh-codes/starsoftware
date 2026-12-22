import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ChevronDown, MessageCircleQuestion, X } from 'lucide-react';
import { CONTACT_URL } from '../../data/demo';
import FaqSchema from './FaqSchema';
import '../ArticleBlocks.css';
import './Faq.css';

// The site's one FAQ section (the Resources page's design, Nov 17 client
// request): the heading, a short line and the topic filter with each
// topic's count on the left, with "Still have a question? Talk to our
// team" under it; the chosen topic's first six questions on the right as
// cards that open one at a time, and "Show all N questions" for the rest.
// The Resources page uses it through FaqSection.jsx; product pages through
// PageFaq below.

const SHOWN = 6;
// Answers longer than this open to a preview and a topic list; the whole
// answer reads in a side panel, so the FAQ never turns into a long scroll.
const LONG_ANSWER_CHARS = 1400;
// Paragraphs from the start of a long answer shown in its preview.
const PREVIEW_PARAGRAPHS = 2;
// Topics listed in the preview before "+ N more".
const PREVIEW_TOPICS = 6;
const ALL = 'all';

// A long answer split for reading: a short preview, the full HTML with ids on
// its headings, the outline of those headings, and a reading time.
function prepareLongAnswer(html, idPrefix) {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
  const outline = [];
  doc.body.querySelectorAll('h2, h3').forEach((heading, index) => {
    heading.id = `${idPrefix}-t${index}`;
    outline.push({ id: heading.id, text: heading.textContent.trim(), level: heading.tagName === 'H2' ? 2 : 3 });
  });

  const preview = [];
  for (const node of doc.body.children) {
    if (/^H[1-6]$/.test(node.tagName) || preview.length >= PREVIEW_PARAGRAPHS) break;
    if (node.tagName === 'P') preview.push(node.outerHTML);
  }

  const words = doc.body.textContent.split(/\s+/).filter(Boolean).length;
  return {
    previewHtml: preview.join(''),
    fullHtml: doc.body.innerHTML,
    outline,
    minutes: Math.max(1, Math.round(words / 225)),
  };
}

// The full answer in a side panel: its own scroll, with the outline beside it
// (above it on phones) to jump between topics.
function AnswerReader({ faq, label, prepared, onClose }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const titleId = useId();
  // While a jump's smooth scroll runs, the clicked topic stays highlighted
  // instead of stepping through every topic it passes.
  const jumpingRef = useRef(null);
  const [current, setCurrent] = useState(prepared.outline[0]?.id);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // Highlight the topic being read as the panel scrolls.
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return undefined;
    const onScroll = () => {
      if (jumpingRef.current) {
        clearTimeout(jumpingRef.current);
        jumpingRef.current = setTimeout(() => {
          jumpingRef.current = null;
        }, 150);
        return;
      }
      const top = body.getBoundingClientRect().top + 24;
      let id = prepared.outline[0]?.id;
      for (const item of prepared.outline) {
        const el = body.querySelector(`#${CSS.escape(item.id)}`);
        if (el && el.getBoundingClientRect().top <= top) id = item.id;
      }
      setCurrent(id);
    };
    body.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      body.removeEventListener('scroll', onScroll);
      clearTimeout(jumpingRef.current);
    };
  }, [prepared]);

  // Closes and cleans up directly rather than waiting on the dialog's
  // `close` event, which can arrive late (the event stays the catch-all for
  // Escape); onClose is safe to run twice.
  const close = () => {
    dialogRef.current?.close();
    onClose();
  };

  const jump = (event, id) => {
    event.preventDefault();
    const el = bodyRef.current?.querySelector(`#${CSS.escape(id)}`);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearTimeout(jumpingRef.current);
    jumpingRef.current = setTimeout(() => {
      jumpingRef.current = null;
    }, 400);
    bodyRef.current.scrollTo({ top: el.offsetTop - 16, behavior: reduce ? 'auto' : 'smooth' });
    setCurrent(id);
  };

  return (
    <dialog
      ref={dialogRef}
      className="rx-reader"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="rx-reader-panel">
        <header className="rx-reader-head">
          <div>
            <span className="rx-faq-tag">
              {label} &middot; {prepared.minutes} min read
            </span>
            <h2 id={titleId} className="rx-reader-title">
              {faq.question}
            </h2>
          </div>
          <button type="button" className="rx-reader-close" aria-label="Close" onClick={close}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="rx-reader-main">
          {prepared.outline.length > 1 && (
            <nav className="rx-reader-toc" aria-label="In this answer">
              <p className="rx-reader-toc-label">In this answer</p>
              <ol>
                {prepared.outline.map((item) => (
                  <li key={item.id} className={item.level === 3 ? 'rx-reader-toc-sub' : undefined}>
                    <a
                      href={`#${item.id}`}
                      className={current === item.id ? 'rx-reader-toc-current' : undefined}
                      aria-current={current === item.id ? 'location' : undefined}
                      onClick={(event) => jump(event, item.id)}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div
            ref={bodyRef}
            className="rh-article-html rx-faq-body rx-reader-body"
            // Captured answer, cleaned to an allowlist of tags and attributes.
            dangerouslySetInnerHTML={{ __html: prepared.fullHtml }}
          />
        </div>
      </div>
    </dialog>
  );
}

function FaqItem({ faq, label, open, onToggle }) {
  const id = useId();
  const triggerRef = useRef(null);
  const [reading, setReading] = useState(false);
  const long = faq.html.length > LONG_ANSWER_CHARS;
  const prepared = useMemo(
    () => (long ? prepareLongAnswer(faq.html, `rx-${faq.id}`) : null),
    [long, faq.html, faq.id]
  );

  const closeReader = () => {
    setReading(false);
    triggerRef.current?.focus();
  };

  return (
    <li className={`rx-faq${open ? ' rx-faq--open' : ''}`}>
      <h3 className="rx-faq-q">
        <button
          type="button"
          className="rx-faq-trigger"
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          onClick={onToggle}
        >
          <span className="rx-faq-text">{faq.question}</span>
          <span className="rx-faq-icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-answer`} className="rx-faq-answer" hidden={!open}>
        <span className="rx-faq-tag">{label}</span>
        {long ? (
          <>
            <div
              className="rh-article-html rx-faq-body"
              // Captured answer, cleaned to an allowlist of tags and attributes.
              dangerouslySetInnerHTML={{ __html: prepared.previewHtml }}
            />
            {prepared.outline.length > 0 && (
              <div className="rx-covers">
                <p className="rx-covers-label">What this answer covers</p>
                <ul className="rx-covers-list">
                  {prepared.outline.slice(0, PREVIEW_TOPICS).map((item) => (
                    <li key={item.id}>{item.text}</li>
                  ))}
                </ul>
                {prepared.outline.length > PREVIEW_TOPICS && (
                  <p className="rx-covers-more">+ {prepared.outline.length - PREVIEW_TOPICS} more topics</p>
                )}
              </div>
            )}
            <button ref={triggerRef} type="button" className="rx-read-full" onClick={() => setReading(true)}>
              <BookOpen size={16} aria-hidden="true" />
              Read the full answer
              <span className="rx-read-full-time">{prepared.minutes} min</span>
            </button>
            {reading && <AnswerReader faq={faq} label={label} prepared={prepared} onClose={closeReader} />}
          </>
        ) : (
          <div
            className="rh-article-html rx-faq-body"
            // The page's own answers, or captured ones cleaned to an allowlist.
            dangerouslySetInnerHTML={{ __html: faq.html }}
          />
        )}
      </div>
    </li>
  );
}

function SmartLink({ href, className, children }) {
  return href.startsWith('/') ? (
    <Link to={href} className={className}>{children}</Link>
  ) : (
    <a href={href} className={className}>{children}</a>
  );
}

// groups: [{ id, label, items: [{ id, question, html }] }], one per topic.
// allTab adds "All questions" in front, listing allItems (every group's
// questions in order when not given). topic is the topic to show (it's
// applied again whenever it or resetKey changes); links are extra
// [label, href] links under "Talk to our team". page renders the section
// with its own spacing and width, for pages other than Resources. allInHtml
// (off unless a page asks): the build also writes every question and answer
// not shown at first into the page's HTML file, hidden, so crawlers and AI
// tools read them all; in the browser nothing changes. schema (off unless a
// page asks): the built page also gets FAQPage structured data for every
// question (FaqSchema.jsx).
export default function Faq({
  groups,
  allTab = false,
  allItems,
  topic,
  resetKey,
  eyebrow = 'FAQs',
  heading = 'Answers to common questions',
  lede,
  helpHref = CONTACT_URL,
  links = [],
  sectionId = 'faq',
  page = false,
  className = '',
  allInHtml = false,
  schema = false,
}) {
  const baseId = useId();
  const tabsRef = useRef(null);
  const fallback = allTab ? ALL : groups[0]?.id;
  const valid = (id) => id === fallback || groups.some((g) => g.id === id);
  const [current, setCurrent] = useState(() => (valid(topic) ? topic : fallback));
  const [expanded, setExpanded] = useState(false);
  const [openId, setOpenId] = useState(null);

  // A new topic from outside (the navbar's ?faq= links on Resources) wins;
  // valid and fallback follow from groups.
  useEffect(() => {
    setCurrent(valid(topic) ? topic : fallback);
  }, [topic, resetKey, groups]);

  useEffect(() => {
    setExpanded(false);
    setOpenId(null);
  }, [current]);

  const labelOf = useMemo(() => {
    const map = new Map();
    groups.forEach((g) => g.items.forEach((faq) => map.set(faq, g.label)));
    return map;
  }, [groups]);
  const tabs = useMemo(() => {
    const own = groups.map((g) => ({ id: g.id, label: g.label, items: g.items }));
    return allTab ? [{ id: ALL, label: 'All questions', items: allItems || groups.flatMap((g) => g.items) }, ...own] : own;
  }, [groups, allTab, allItems]);

  const active = tabs.find((t) => t.id === current) || tabs[0];
  if (!active) return null;
  const list = active.items;
  const shown = expanded ? list : list.slice(0, SHOWN);
  const tabId = (id) => `${baseId}-tab-${id}`;
  const panelId = `${baseId}-panel`;

  // Arrow keys, Home and End move between topics (and pick them), as tabs do.
  const onTabKey = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    const at = tabs.findIndex((t) => t.id === active.id);
    let next = null;
    if (event.key in keys) next = (at + keys[event.key] + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    setCurrent(tabs[next].id);
    tabsRef.current?.querySelectorAll('[role="tab"]')[next]?.focus();
  };

  const body = (
    <div className="rx-faqs-grid">
      <div className="rx-faqs-side">
        <span className="rx-faqs-eyebrow">{eyebrow}</span>
        <h2 id={`${sectionId}-heading`} className="rx-faqs-title">
          {heading}
        </h2>
        {lede && <p className="rx-lede">{lede}</p>}

        <div className="rx-faq-tabs" role="tablist" aria-label="FAQ topics" ref={tabsRef} onKeyDown={onTabKey}>
          {tabs.map((tab) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                id={tabId(tab.id)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                className={`rx-faq-tab${selected ? ' rx-faq-tab--active' : ''}`}
                onClick={() => setCurrent(tab.id)}
              >
                <span>{tab.label}</span>
                <span className="rx-faq-tab-count">{tab.items.length}</span>
              </button>
            );
          })}
        </div>

        <div className="rx-faq-help">
          <MessageCircleQuestion size={20} aria-hidden="true" />
          <div>
            <p className="rx-faq-help-title">Still have a question?</p>
            <SmartLink href={helpHref} className="rx-faq-help-link">
              Talk to our team <ArrowRight size={15} aria-hidden="true" />
            </SmartLink>
            {links.map(([label, href]) => (
              <SmartLink key={href} href={href} className="rx-faq-help-link rx-faq-help-link--more">
                {label} <ArrowRight size={15} aria-hidden="true" />
              </SmartLink>
            ))}
          </div>
        </div>
      </div>

      <div className="rx-faqs-main" role="tabpanel" id={panelId} aria-labelledby={tabId(active.id)}>
        <ul className="rx-faq-list">
          {shown.map((faq) => (
            <FaqItem
              key={faq.id}
              faq={faq}
              label={labelOf.get(faq)}
              open={openId === faq.id}
              onToggle={() => setOpenId((value) => (value === faq.id ? null : faq.id))}
            />
          ))}
        </ul>
        {list.length > SHOWN && (
          <button
            type="button"
            className="rx-faq-more"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? 'Show fewer questions' : `Show all ${list.length} questions`}
            <ChevronDown size={16} aria-hidden="true" className={expanded ? 'rx-chevron--up' : undefined} />
          </button>
        )}
        {schema && <FaqSchema items={[...new Set(tabs.flatMap((t) => t.items))]} />}
        {allInHtml && import.meta.env.SSR && (
          <div hidden>
            {[...new Set(tabs.flatMap((t) => t.items))].filter((faq) => !shown.includes(faq)).map((faq) => (
              <div key={faq.id}>
                <h3>{faq.question}</h3>
                <div dangerouslySetInnerHTML={{ __html: faq.html }} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section
      id={sectionId}
      className={`rx-faqs${page ? ' rx-faqs--page' : ''}${className ? ` ${className}` : ''}`}
      aria-labelledby={`${sectionId}-heading`}
    >
      {page ? <div className="rx-faqs-wrap">{body}</div> : body}
    </section>
  );
}

// "Metal fabrication" reads "metal fabrication" mid-sentence; "MTR
// automation" stays as it is.
const inSentence = (label) => (/^[A-Z][a-z]/.test(label) ? label[0].toLowerCase() + label.slice(1) : label);
const asTopic = (label) => label[0].toUpperCase() + label.slice(1);

// A product page's FAQ. faq: { heading, items: [{ id, question, html }],
// links?, kicker?, lede? }. topics groups the questions: a list of topic
// names (each question's own `topic`), or [name, RegExp on the question]
// pairs (first match wins); questions that match none go to the last
// topic. Without topics, every question sits under the one topic `label`.
// label also names the subject in the default line under the heading.
export function PageFaq({ faq, topics, label, lede, sectionId = 'faq', helpHref, className, allInHtml = false, schema = false }) {
  const groups = useMemo(() => {
    if (!topics) return [{ id: 't0', label: asTopic(label), items: faq.items }];
    const named = topics.map((t, i) => ({ id: `t${i}`, label: Array.isArray(t) ? t[0] : t, items: [] }));
    faq.items.forEach((item) => {
      const at = topics.findIndex((t) => (Array.isArray(t) ? t[1].test(item.question) : t === item.topic));
      named[at >= 0 ? at : named.length - 1].items.push(item);
    });
    return named.filter((g) => g.items.length);
  }, [faq.items, topics, label]);

  return (
    <Faq
      page
      groups={groups}
      eyebrow={faq.kicker || faq.eyebrow || 'FAQs'}
      heading={faq.heading}
      lede={lede || faq.lede || `Straight answers about ${inSentence(label)} from the Star Software team.`}
      links={faq.links || []}
      sectionId={sectionId}
      helpHref={helpHref}
      className={className}
      allInHtml={allInHtml}
      schema={schema}
    />
  );
}

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Plain-text questions and answers ([question, answer] pairs, or objects
// with the keys named) as FAQ items, the answer as an HTML paragraph.
export function textFaqs(list, prefix, { q = 0, a = 1 } = {}) {
  return list.map((item, i) => ({
    ...(Array.isArray(item) ? {} : item),
    id: `${prefix}-${i}`,
    question: item[q],
    html: `<p>${escapeHtml(String(item[a]))}</p>`,
  }));
}
