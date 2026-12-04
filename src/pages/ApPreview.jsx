import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import ApHero from '../components/ap/ApHero';
import ApWhat from '../components/ap/ApWhat';
import ApSteps from '../components/ap/ApSteps';
import ApFraud from '../components/ap/ApFraud';
import ApModules from '../components/ap/ApModules';
import ApRules from '../components/ap/ApRules';
import ApLearn from '../components/ap/ApLearn';
import ApStats from '../components/ap/ApStats';
import ApTerms from '../components/ap/ApTerms';
import ApErp from '../components/ap/ApErp';
import ApGenerations from '../components/ap/ApGenerations';
import ApCases from '../components/ap/ApCases';
import ApIndustries from '../components/ap/ApIndustries';
import ApRoi from '../components/ap/ApRoi';
import ApCta from '../components/ap/ApCta';
import * as A from '../data/apPage';
import './ApPreview.css';

// The rebuilt AP automation page: the Star team's words (src/data/apPage.js),
// each section led by a photo or the product at work, light, in the site's
// purple and teal (no orange; .ap-rd scopes the light theme). Shared with other pages: the navbar, footer and
// the FAQ layout. Shown at /ap-automation/redesign; /ap-automation is the Star team's own design (Nov 18).
const faq = {
  heading: A.faq.heading,
  links: A.faq.links,
  items: A.faq.items.map(([question, answer], i) => ({ id: `ap-${i}`, question, html: answer })),
};

const FAQ_TOPICS = [
  ['AP agent basics', /^What is an AP agent\?|^What is AP automation\?|difference between/i],
  ['Accuracy & matching', /accurate|2-way/i],
  ['Systems & controls', /ERPs|fraudulent|go live/i],
  ['By industry', /./],
];

export default function ApPreview() {
  return (
    <CertPage title="AP Automation Software with an AI AP Agent | Star Software" className="ap-x ap-rd">
      <ApHero hero={A.hero} logos={A.logos} />
      <ApWhat what={A.what} />
      <ApSteps steps={A.steps} caption={A.hero.video.caption[1]} />
      <ApFraud fraud={A.fraud} />
      <ApModules modules={A.modules} />
      <ApRules rules={A.rules} />
      <ApLearn learning={A.learning} />
      <ApStats stats={A.stats} />
      <ApTerms terms={A.terms} />
      <ApErp integrations={A.integrations} />
      <ApGenerations generations={A.generations} />
      <ApCases cases={A.cases} />
      <ApIndustries industries={A.industries} />
      <ApRoi roi={A.roi} />
      <PageFaq faq={faq} topics={FAQ_TOPICS} label="AP automation" />
      <ApCta cta={A.cta} />
    </CertPage>
  );
}
