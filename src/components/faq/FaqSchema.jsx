import React from 'react';

// FAQPage structured data for a page's questions, so search engines and AI
// answer engines read every question and its full answer. It is written into
// the built page only (scripts/prerender.mjs renders it there; the browser
// replaces that HTML with the live app and has no use for it). Items are the
// same list the page's FAQ shows, behind "Show all" included: { question,
// html } objects or [id, question, html] rows. Answers go in as plain text.
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…' };

export const answerText = (html) =>
  String(html || '')
    .replace(/<(br|\/p|\/li|\/h[1-6]|\/div|\/tr)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
      return ENTITIES[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, ' ')
    .trim();

export function faqPage(items) {
  const seen = new Set();
  const mainEntity = [];
  for (const item of items || []) {
    const [question, html] = Array.isArray(item) ? [item[1], item[2]] : [item.question, item.html ?? item.answer];
    const name = String(question || '').trim();
    const text = answerText(html);
    if (!name || !text || seen.has(name)) continue;
    seen.add(name);
    mainEntity.push({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } });
  }
  return mainEntity.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity } : null;
}

export default function FaqSchema({ items }) {
  if (!import.meta.env.SSR) return null;
  const data = faqPage(items);
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
