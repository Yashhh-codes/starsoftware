import React from 'react';
import Icon from '../components/home/Icon';
import SampleSection from '../components/home/SampleSection';
import IntegrationHub from '../components/home/IntegrationHub';
import IndustriesSection, { INDUSTRY_DOCS } from '../components/home/IndustriesSection';
import CertPage from '../components/certs/CertPage';
import CertHero from '../components/certs/CertHero';
import { TRAILS } from '../components/Breadcrumb';
import { CertDemoSection } from '../components/certs/CertDemo';
import { CertDecisionSection } from '../components/certs/CertDecision';
import { CertResources, Statement } from '../components/certs/CertSections';
import { PageFaq } from '../components/faq/Faq';
import { ComplianceIntro, En10204Section } from '../components/certs/StandardsSections';
import { MtrStandards } from '../components/certs/CertStandards';
import { AgentLine, ChapterNav, ProofStrip } from '../components/certs/PageExtras';
import * as C from '../data/mtrPage';
import { complianceIntro, en10204, moreFaq, sectors, segments } from '../data/mtrStandards';
import { MTR_FAQS } from '../data/starFaqs';

// The MTR page in the order of the Website 2026 deck (Oct 30), slides 12 to
// 23, as walked through with the Star team on Oct 29. The first version is
// kept at /mtr-automation-old.
const faq = { ...C.faq, items: [...C.faq.items, ...MTR_FAQS, ...moreFaq] };
const HUB_DOCS = ['MTR', 'COA', 'Invoice'];

// The industry tabs, in the homepage's photo-and-documents layout.
const DOCS_BY_INDUSTRY = {
  'Steel and metals': ['MTRs and MTCs', 'Bills of lading', 'Packing slips'],
  Manufacturing: ['Mill certificates', 'Supplier certificates', 'Quality records'],
  Automotive: ['MTRs and MTCs', 'Supplier certificates', 'Specifications'],
  Aerospace: ['Mill certificates', 'Specifications', 'Quality records'],
  'Oil and gas': ['MTRs and MTCs', 'Specifications', 'Delivery tickets'],
  Construction: ['Mill certificates', 'Submittals', 'Delivery tickets'],
};
// A sample certificate for the industries the homepage doesn't show.
const MTR_DOCS = {
  Automotive: {
    title: 'Mill test report',
    id: 'Heat 31K2207',
    fields: [['Grade', 'SAE 4140'], ['Tensile strength', '95.4 ksi'], ['Hardness', '197 HB'], ['PPAP level', 'Level 3']],
    action: 'Released to the supplier quality file',
  },
  Aerospace: {
    title: 'Material certificate',
    id: 'Lot AL-7075-118',
    fields: [['Alloy and temper', '7075-T651'], ['Specification', 'AMS 4045'], ['Yield strength', '73.1 ksi'], ['Heat lot', 'H-88214']],
    action: 'Traced to work order 5520',
  },
  'Oil and gas': {
    title: 'Mill test report',
    id: 'Heat 6P4410',
    fields: [['Grade', 'API 5L X52'], ['Yield strength', '59.6 ksi'], ['Charpy impact', '64 J at -20 °C'], ['Hardness', '22 HRC max']],
    action: 'Checked against the pipeline specification',
  },
};
const COLOURS = ['#8a85f5', '#F5A524', '#60A5FA', '#3cd7ff', '#F97316', '#2DD4BF'];
const INDUSTRIES = C.industries.items.map((x, i) => ({
  name: x.name,
  photo: x.photo,
  colour: COLOURS[i],
  icon: x.icon,
  text: `${x.title}. ${x.text}`,
  tags: DOCS_BY_INDUSTRY[x.name],
  doc: INDUSTRY_DOCS[x.name] || MTR_DOCS[x.name],
  link: x.link || ['Talk to us about your certificates', '/contact/'],
}));

const CHAPTERS = [
  ['try', 'Try it'],
  ['decide', 'How it decides'],
  ['compliance', 'Compliance'],
  ['standards', 'Standards'],
  ['en10204', 'EN 10204'],
  ['agents', 'Agents'],
  ['integrations', 'Integrations'],
  ['industries', 'Industries'],
  ['faq', 'FAQ'],
];

export default function MtrAutomation() {
  return (
    <CertPage title="MTR automation | Star Software" className="cert-light">
      <CertHero hero={C.hero} trail={TRAILS.products('MTR Automation')} />
      <ChapterNav chapters={CHAPTERS} />
      <CertDemoSection heading={['Try your MTR or test certs here.', 'See the data come out structured and checked.']} demo={C.demo} />
      <CertDecisionSection decision={C.decision} live dark />
      <ComplianceIntro intro={complianceIntro} />
      <MtrStandards sectors={sectors} segments={segments} />
      <En10204Section en={en10204} />
      <AgentLine agents={C.agents} />
      <section className="sec sec-dark" id="integrations">
        <div className="wrap">
          <Statement text={C.integrations.heading} />
          <IntegrationHub docs={HUB_DOCS} />
          <ProofStrip>
            <p className="mx-k">Customer story · United Performance Metals</p>
            <p className="mx-big"><span className="mx-was">20 min</span><Icon name="right" /><span className="mx-now">seconds</span></p>
            <p className="mx-sub">Processing time per MTR, before and after Star.</p>
            <a className="link" href={'/our-casestudies/upm-case-study/'}>Read the case study<Icon name="arr" /></a>
          </ProofStrip>
        </div>
      </section>
      <CertResources resources={C.resources} />
      <IndustriesSection items={INDUSTRIES} heading={C.industries.heading} id="industries" />
      <PageFaq faq={faq} label="MTR automation" allInHtml schema />
      <SampleSection {...C.cta} />
    </CertPage>
  );
}
