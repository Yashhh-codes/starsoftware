import React from 'react';

// Small pieces shared by the supplier onboarding page's sections.

// A section's kicker, heading and lead paragraph.
export function Head({ kicker, heading, lede, className = '' }) {
  return (
    <div className={`ob-head ${className}`}>
      {kicker && <p className="ob-kicker">{kicker}</p>}
      <h2>{heading}</h2>
      {lede && <p className="ob-lede">{lede}</p>}
    </div>
  );
}

// The Star team's text that carries its own inline markup (bold, links).
// It comes from their page (src/data/lp/supplier-onboarding-automation.html)
// via onboardingPage.json, so it is trusted, static content.
export function Html({ as: Tag = 'p', html, className }) {
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
