// Ported from the live site (starsoftware.co), chunk Breadcrumb-QQHU3DHY.js.
import { Link } from 'react-router-dom';

function Breadcrumb({
  trail: n,
  className: e = ""
}) {
  const o = [["Home", "/"], ...n],
    a = typeof window < "u" ? window.location.origin : "",
    c = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: o.map(([t, i], r) => ({
        "@type": "ListItem",
        position: r + 1,
        name: t,
        ...(i ? {
          item: a + i
        } : {})
      }))
    };
  return <nav className={`crumbs ${e}`} aria-label="Breadcrumb"><ol>{o.map(([t, i], r) => {
        const m = r === o.length - 1;
        return <li key={t}>{m ? <span aria-current="page">{t}</span> : i ? <Link to={i}>{t}</Link> : <span>{t}</span>}</li>;
      })}</ol><script type="application/ld+json">{JSON.stringify(c)}</script></nav>;
}
const TRAILS = {
  products: n => [["Products"], [n]],
  industry: n => [["Solutions"], ["Solutions by industry"], [n]],
  team: n => [["Solutions"], ["Solutions by team"], [n]],
  company: n => [["Company"], [n]]
};
export { Breadcrumb, TRAILS };
