import React from 'react';
import SampleSection from '../components/home/SampleSection';
import { CoaCheck } from '../components/home/MtrCoaCards';
import CertPage from '../components/certs/CertPage';
import CertHero from '../components/certs/CertHero';
import { CertDemoSection } from '../components/certs/CertDemo';
import { CertDecisionSection } from '../components/certs/CertDecision';
import { CertAgents, CertIntegrations, CertPhotoBand, CertProblem, CertResources, CertWorkflow } from '../components/certs/CertSections';
import { PageFaq } from '../components/faq/Faq';
import { CoaCompliance, CoaPassFail } from '../components/certs/CoaSections';
import * as C from '../data/coaPage';

export default function CoaAutomationOld() {
  return (
    <CertPage title="COA automation | Star Software">
      <CertHero hero={C.hero} />
      <CertProblem problem={C.problem} />
      <CertPhotoBand band={C.band} />
      <CertWorkflow workflow={C.workflow}>
        <div className="mw-coa"><CoaCheck /></div>
      </CertWorkflow>
      <CoaPassFail passFail={C.passFail} />
      <CertDemoSection heading={['Upload a COA.', 'See every test result extracted and checked.']} demo={C.demo} />
      <CertDecisionSection decision={C.decision} />
      <CertAgents agents={C.agents} />
      <CoaCompliance compliance={C.compliance} />
      <CertIntegrations integrations={C.integrations}>
        <p className="mx-k">The COA data flow</p>
        <ol className="mx-flow">
          {C.integrations.flow.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <p className="mx-sub">Structured data, specification checks, exception handling and a link back to the source certificate, for every COA.</p>
      </CertIntegrations>
      <CertResources resources={C.resources} />
      <PageFaq faq={C.faq} label="COA automation" />
      <SampleSection {...C.cta} />
    </CertPage>
  );
}
