import React, { useMemo } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import Faq from './faq/Faq';
import { ALL_FAQ_CATEGORIES as FAQ_CATEGORIES, ALL_FAQS as FAQS } from '../data/starFaqs';

// Star Software's FAQs (captured from starsoftware.co, plus the Star team's
// COA and RFQ FAQs) in the site's FAQ section (faq/Faq.jsx), filterable by
// product. ?faq=invoice|mtr|coa|rfq|transcript preselects a category, which
// is how the navbar's FAQ sub-items land here.

const LEDE = 'How Star Software handles invoices, MTRs, COAs, RFQs and transcripts, from setup and integration to accuracy and security.';

// only narrows the section to those categories, without "All questions"
// (the MTR campaign page keeps only MTR automation); helpHref is where "Talk
// to our team" goes, lede the line under the heading, and page/sectionId as
// in Faq. Without them it's the Resources page's section.
export default function FaqSection({ only, helpHref, lede = LEDE, page = false, sectionId = 'faqs' }) {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const groups = useMemo(
    () => (only ? FAQ_CATEGORIES.filter((c) => only.includes(c.id)) : FAQ_CATEGORIES).map((c) => ({
      id: c.id,
      label: c.label,
      items: FAQS.filter((faq) => faq.category === c.id),
    })),
    [only]
  );

  return (
    <Faq
      groups={groups}
      allTab={!only}
      allItems={FAQS}
      topic={searchParams.get('faq')}
      resetKey={location.key}
      lede={lede}
      helpHref={helpHref}
      sectionId={sectionId}
      page={page}
      className={page ? undefined : 'rs-section'}
    />
  );
}
