import React from 'react';
import Coverage from '../rfq/Coverage';
import { IconSprite } from '../mtr-campaign/icons';
import { COVERAGE } from '../../data/rfqLanding';
import '../../pages/RfqLanding.css';

// The Star team's "by process / by industry" section (their RFQ page at
// /rfq-to-quote-v2), shown on the RFQ page as they build it. Their styles
// are scoped to .rq-page, so the wrapper keeps them to this section; the
// page loads it on demand, so the rest of the site doesn't carry them.
export default function RfqCoverage() {
  return (
    <div className="rq-page">
      <IconSprite />
      <Coverage coverage={COVERAGE} />
    </div>
  );
}
