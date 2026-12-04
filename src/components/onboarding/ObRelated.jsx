import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../home/Icon';
import { Head } from './parts';

// After onboarding: the rest of the procurement workflow, as four photo
// cards that lead to the procurement page's workflows. The photos are the
// procurement page's own (the people who do that work).
const PHOTOS = {
  'Supplier quotes': ['/onboarding/img/rel-quotes.webp', 'A buyer comparing two supplier quotes side by side'],
  'Purchase orders': ['/onboarding/img/rel-po.webp', 'A coordinator confirming a purchase order by phone'],
  'Quality & compliance': ['/onboarding/img/rel-qa.webp', 'A QA technician loading a steel test piece into a tensile tester'],
  'Invoice matching': ['/onboarding/img/rel-invoice.webp', 'An AP clerk comparing an invoice with its packing slip'],
};

export default function ObRelated({ related }) {
  return (
    <section className="sec ob-rel" id="related">
      <div className="wrap">
        <Head kicker={related.kicker} heading={related.heading} />
        <ol className="ob-rel-list">
          {related.items.map((r, i) => {
            const [src, alt] = PHOTOS[r.title] || [];
            return (
              <li key={r.title}>
                <Link to={r.href}>
                  {src && <img src={src} alt={alt} width="1088" height="608" loading="lazy" />}
                  <span className="ob-rel-no">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <em>{r.more.replace(/\s*→$/, '')}<Icon name="arr" /></em>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
