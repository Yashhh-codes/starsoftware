// The "— label" eyebrow over a section headline, from the Star team's
// landing-page parts (their src/components/landing/LandingParts.jsx); the
// only part the RFQ page uses. Styles: ../css/MtrLanding.css (.mt-eyebrow).
export function Eyebrow({ children, dark = false }) {
  return <p className={`mt-eyebrow${dark ? ' mt-eyebrow--dark' : ''}`}>{children}</p>;
}
