import React from 'react';
import CertPage from '../components/certs/CertPage';
import { PageFaq } from '../components/faq/Faq';
import SoHero from '../components/salesorder/SoHero';
import SoFacts from '../components/salesorder/SoFacts';
import SoDefine from '../components/salesorder/SoDefine';
import SoHow from '../components/salesorder/SoHow';
import SoMapping from '../components/salesorder/SoMapping';
import SoValidate from '../components/salesorder/SoValidate';
import SoChanges from '../components/salesorder/SoChanges';
import SoAck from '../components/salesorder/SoAck';
import SoInbox from '../components/salesorder/SoInbox';
import SoCrm from '../components/salesorder/SoCrm';
import SoIndustries from '../components/salesorder/SoIndustries';
import SoDistributors from '../components/salesorder/SoDistributors';
import SoMetals from '../components/salesorder/SoMetals';
import SoCompare from '../components/salesorder/SoCompare';
import SoIntegrations from '../components/salesorder/SoIntegrations';
import SoControl from '../components/salesorder/SoControl';
import SoRelated from '../components/salesorder/SoRelated';
import SoDemo from '../components/salesorder/SoDemo';
import P from '../data/salesOrderPage.json';
import './SalesOrderPreview.css';

// The rebuilt sales order automation page. Its words are the Star team's,
// extracted from their page (sales-order-automation.html, including the
// examples in its animated panels) into salesOrderPage.json; the design is
// ours: the site's one product hero with the live order desk in its
// window, and each section drawn as the order desk at work. Shown at its own address since Nov 18 (no earlier page).

export default function SalesOrderPreview() {
  return (
    <CertPage title={P.title} className="so-x">
      <SoHero hero={P.hero} figures={P.stats.items.slice(0, 3)} />
      <SoFacts stats={{ ...P.stats, items: P.stats.items.slice(3) }} />
      <SoDefine define={P.define} />
      <SoHow how={P.how} />
      <SoMapping mapping={P.mapping} />
      <SoValidate validation={P.validation} />
      <SoChanges changes={P.changes} />
      <SoAck ack={P.ack} />
      <SoInbox inbox={P.inbox} />
      <SoCrm crm={P.crm} />
      <SoIndustries industries={P.industries} />
      <SoDistributors d={P.distributors} />
      <SoMetals m={P.metals} />
      <SoCompare compare={P.compare} />
      <SoIntegrations integrations={P.integrations} />
      <SoControl control={P.control} />
      <PageFaq faq={P.faq} topics={P.faq.topics} label="sales order automation" />
      <SoRelated related={P.related} />
      <SoDemo demo={P.demo} />
    </CertPage>
  );
}
