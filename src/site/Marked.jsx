// Ported from the live site (starsoftware.co), chunk Marked-BPPhOIrk.js.
import React from 'react';
import { BadgeCheck } from 'lucide-react';

/**
* @license lucide-react v1.40.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/function Token({
  icon: CT,
  tone: c = "violet",
  scan: r = false,
  children: a
}) {
  return <span className={`mt-token mt-token--${c}${r ? " mt-token--scan" : ""}`}><span className="mt-token-ic" aria-hidden="true"><CT /></span>{a}</span>;
}
function Marked({
  text: t,
  marks: c,
  sentences: r = false
}) {
  if (r) return t.split(new RegExp("(?<=[.?!])\\s+")).map((s, e) => <React.Fragment key={e}>{e > 0 && " "}<span className="mt-sentence"><Marked text={s} marks={c} /></span></React.Fragment>);
  let a = [t];
  for (const s of c) a = a.flatMap(e => {
    if (typeof e != "string") return [e];
    const i = e.indexOf(s.phrase);
    return i < 0 ? [e] : [e.slice(0, i), s.render(s.phrase), e.slice(i + s.phrase.length)];
  });
  return a.map((s, e) => <React.Fragment key={e}>{s}</React.Fragment>);
}
const emph = t => <em>{t}</em>;
export { BadgeCheck, Marked, Token, emph };
