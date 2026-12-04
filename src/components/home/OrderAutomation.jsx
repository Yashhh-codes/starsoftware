import React, { useRef, useState } from 'react';
import Icon from './Icon';
import OrderDemo from './OrderDemo';
import { useInView, usePrefersReducedMotion } from '../../hooks/useHomeMotion';

export default function OrderAutomation() {
  const headRef = useRef(null);
  const reduce = usePrefersReducedMotion();
  const seen = useInView(headRef, { threshold: 0.5, once: true });
  const [more, setMore] = useState(false);

  return (
    <section className="sec" id="order-automation">
      <div className="wrap">
        {/* The underline and check draw in once the heading is on screen. */}
        <h2 className={`oa-h${seen || reduce ? ' in' : ''}`} ref={headRef}>
          <span className="oa-k"><i aria-hidden="true" />AI Order Automation:</span>
          From{' '}
          <span className="oa-po"><Icon name="mail" />Customer PO</span>
          <span className="oa-flow" aria-hidden="true"><i /></span>
          {/* Phones start the destination on its own line, with the check
              held to the last word. */}
          <span className="oa-dest">
            <span className="oa-to">to</span>{' '}
            <span className="oa-so">Approved <span className="oa-nw">Sales Order<Icon name="check" className="oa-ok" /></span></span>
          </span>
        </h2>

        {/* One paragraph on wider screens. Phones show it as three short
            paragraphs, the first one alone until "Read more" is tapped. */}
        <div className={`oa-body${more ? ' is-open' : ''}`}>
          <p className="oa-p" id="oa-copy">
            <span className="oa-lead">
              When a customer's purchase order arrives by email, the AI agent reads both the email and the attached PO
              and pulls out the customer, part numbers, quantities, requested price, delivery date and any special
              instructions.
            </span>{' '}
            <span className="oa-more">
              It maps the customer's part numbers to your items, then checks the order against every
              source that matters: contract history, inventory and incoming supply, credit limits, sales rep emails,
              your order policy, the customer's onboarding documents and your discount rules. It reads the actual
              clauses in those documents, such as volume discounts, payment terms, free-freight thresholds, approval
              limits, tax-exemption expiry dates and certification requirements.
            </span>{' '}
            <span className="oa-more">
              It then works out the best price
              that policy allows, without stacking discounts that can't be combined. Finally, it recommends a clear
              action, such as &ldquo;create the order with conditions,&rdquo; and lists the findings, cites the source
              for each decision and sends exceptions like pricing or credit approvals to the right person. Your team
              only steps in where judgment is needed, and every decision is explained.
            </span>
          </p>
          <button type="button" className="oa-toggle" aria-expanded={more} aria-controls="oa-copy" onClick={() => setMore((v) => !v)}>
            {more ? 'Show less' : 'Read more'}
            <Icon name="arr" />
          </button>
        </div>

        <div className="showcase">
          <OrderDemo />
        </div>

        <div className="feats">
          <div className="feat">
            <span className="ico"><Icon name="mail" /></span>
            <p><b>Reads every PO.</b> Email body and attached PDF, with each field traced to where it came from.</p>
          </div>
          <div className="feat">
            <span className="ico"><Icon name="layers" /></span>
            <p><b>Applies your policy.</b> Contract pricing, volume discounts, freight rules and approval limits, with no stacked discounts.</p>
          </div>
          <div className="feat">
            <span className="ico"><Icon name="route" /></span>
            <p><b>Explains every decision.</b> Findings with cited sources, and exceptions routed to the right person.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
