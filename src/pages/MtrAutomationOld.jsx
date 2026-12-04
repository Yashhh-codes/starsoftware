import React from 'react';
import Icon from '../components/home/Icon';
import SampleSection from '../components/home/SampleSection';
import { MtrFlow } from '../components/home/MtrCoaCards';
import CertPage from '../components/certs/CertPage';
import CertHero from '../components/certs/CertHero';
import { CertDemoSection } from '../components/certs/CertDemo';
import { CertDecisionSection } from '../components/certs/CertDecision';
import {
  CertAgents,
  CertIndustries,
  CertIntegrations,
  CertPhotoBand,
  CertProblem,
  CertResources,
  CertWorkflow,
} from '../components/certs/CertSections';
import { PageFaq } from '../components/faq/Faq';
import * as C from '../data/mtrPage';

export default function MtrAutomationOld() {
  return (
    <CertPage title="MTR automation | Star Software">
      <CertHero hero={C.hero} />
      <CertProblem problem={C.problem} />
      <CertPhotoBand band={C.band} />
      <CertWorkflow workflow={C.workflow}>
        <MtrFlow />
      </CertWorkflow>
      <CertDemoSection heading={['Upload an MTR.', 'See the data come out structured and checked.']} demo={C.demo} />
      <CertDecisionSection decision={C.decision} />
      <CertAgents agents={C.agents} />
      <CertIndustries industries={C.industries} />
      <CertIntegrations integrations={C.integrations}>
        <p className="mx-k">Customer story</p>
        <h3>United Performance Metals</h3>
        <p className="mx-big"><span className="mx-was">20 min</span><Icon name="right" /><span className="mx-now">seconds</span></p>
        <p className="mx-sub">Processing time per MTR, before and after Star.</p>
        <a className="link" href={'/our-casestudies/upm-case-study/'}>Read the case study<Icon name="arr" /></a>
      </CertIntegrations>
      <CertResources resources={C.resources} />
      <PageFaq faq={C.faq} label="MTR automation" />
      <SampleSection {...C.cta} />
    </CertPage>
  );
}
