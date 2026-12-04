import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { IconSprite } from '../components/home/Icon';
import HomeHero from '../components/home/HomeHero';
import AgentsBento from '../components/home/AgentsBento';
import OrderAutomation from '../components/home/OrderAutomation';
import WorkflowStudio from '../components/home/WorkflowStudio';
import SecurityCompliance from '../components/home/SecurityCompliance';
import ScaleStats from '../components/home/ScaleStats';
import CustomersSection from '../components/home/CustomersSection';
import PlatformSection from '../components/home/PlatformSection';
import Governance from '../components/home/Governance';
import IndustriesSection from '../components/home/IndustriesSection';
import SampleSection from '../components/home/SampleSection';
import './Home.css';

// The navbar's links (/#solutions, /#products, /#industries, /#company,
// /#contact, /#demo) are plain links, so they can arrive from another page
// before the sections exist. Scroll to the target once the page has rendered.
function useScrollToHash() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);
}

export default function Home() {
  useScrollToHash();

  return (
    <div className="home-page home-light">
      <IconSprite />
      <Navbar />
      <main>
        <HomeHero />
        <AgentsBento />
        <OrderAutomation />
        <WorkflowStudio />
        <IndustriesSection />
        <ScaleStats />
        <CustomersSection />
        <PlatformSection />
        <Governance />
        <SecurityCompliance />
        <SampleSection />
      </main>
      <Footer />
    </div>
  );
}
