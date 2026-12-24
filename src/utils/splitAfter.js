// text.split(re) where the text matched by re's one capture group stays at
// the end of the piece before it: the same result as splitting on a
// lookbehind, (?<=…), which Safari only supports from 16.4 (March 2023).
// Older Safari stops the whole page on a lookbehind, so sentences are split
// this way instead. re: one capture group (what ends a piece), then what
// is dropped between pieces, e.g. /([.!?])\s+(?=[A-Z])/.
export function splitAfter(text, re) {
  const parts = String(text).split(re);
  const out = [];
  for (let i = 0; i < parts.length; i += 2) out.push(parts[i] + (parts[i + 1] ?? ''));
  return out;
}
