import React from 'react';

// Document IDs such as PG-261004, PC-24-0917 or NCR-C-031 read as one word,
// but browsers may break a line at their hyphens; on a narrow phone card
// "PG-" then ends one line and "261004" starts the next. These keep each ID
// on one line (the homepage cards do the same).
const ID = /\b[A-Z]{1,5}(?:-[A-Z0-9]+)*-[A-Z0-9]*\d[A-Z0-9]*\b/g;
const NOWRAP = { whiteSpace: 'nowrap' };

// For text rendered by React: the text with every ID in a no-wrap span.
export function keepIds(text) {
  if (typeof text !== 'string' || !ID.test(text)) return text;
  ID.lastIndex = 0;
  const out = [];
  let last = 0;
  for (const m of text.matchAll(ID)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<span key={m.index} style={NOWRAP}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// For markup set as HTML: the same, for IDs in the text between tags.
export function keepIdsHtml(html) {
  if (typeof html !== 'string') return html;
  return html
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith('<') ? part : part.replace(ID, '<span style="white-space:nowrap">$&</span>')))
    .join('');
}
