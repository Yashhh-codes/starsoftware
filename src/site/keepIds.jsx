// Ported from the live site (starsoftware.co), chunk keepIds-D2BvbKv2.js.
const t = /\b[A-Z]{1,5}(?:-[A-Z0-9]+)*-[A-Z0-9]*\d[A-Z0-9]*\b/g,
  p = {
    whiteSpace: "nowrap"
  };
function keepIds(s) {
  if (typeof s != "string" || !t.test(s)) return s;
  t.lastIndex = 0;
  const n = [];
  let i = 0;
  for (const e of s.matchAll(t)) e.index > i && n.push(s.slice(i, e.index)), n.push(<span key={e.index} style={p}>{e[0]}</span>), i = e.index + e[0].length;
  return i < s.length && n.push(s.slice(i)), n;
}
function keepIdsHtml(s) {
  return typeof s != "string" ? s : s.split(/(<[^>]*>)/).map(n => n.startsWith("<") ? n : n.replace(t, '<span style="white-space:nowrap">$&</span>')).join("");
}
export { keepIdsHtml, keepIds };
