// Ported from the live site (starsoftware.co), chunk FaqSection-Q0bTi3aK.js.
import { useMemo } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { FaqTabs } from './Faq';
import { ALL_FAQ_TOPICS, ALL_FAQS } from './starFaqs';

const E = "How Star Software handles invoices, MTRs, COAs, RFQs and transcripts, from setup and integration to accuracy and security.";
function FaqSection({
  only: s,
  helpHref: o,
  lede: i = E,
  page: t = false,
  sectionId: c = "faqs"
}) {
  const [n] = useSearchParams(),
    m = useLocation(),
    l = useMemo(() => (s ? ALL_FAQ_TOPICS.filter(a => s.includes(a.id)) : ALL_FAQ_TOPICS).map(a => ({
      id: a.id,
      label: a.label,
      items: ALL_FAQS.filter(f => f.category === a.id)
    })), [s]);
  return <FaqTabs groups={l} allTab={!s} allItems={ALL_FAQS} topic={n.get("faq")} resetKey={m.key} lede={i} helpHref={o} sectionId={c} page={t} className={t ? void 0 : "rs-section"} />;
}
export { FaqSection };
