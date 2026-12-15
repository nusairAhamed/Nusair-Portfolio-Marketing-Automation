import React from 'react';
import { useLenis } from './hooks/useLenis';
import { FloatingNav } from './components/Navigation/FloatingNav';
import { Hero } from './components/Hero/Hero';
import { SelectedWorkHorizontal } from './components/SelectedWork/SelectedWorkHorizontal';
import { EmailShowcase } from './components/EmailShowcase/EmailShowcase';
import { HubSpotAutomation } from './components/HubSpot/HubSpotAutomation';
import { WebDevelopment } from './components/Web/WebDevelopment';
import { Experience } from './components/Experience/Experience';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

/**
 * Main portfolio layout with Lenis smooth scrolling active
 */
export const App: React.FC = () => {
  // Initialize smooth Lenis scrolling synced with GSAP ScrollTrigger
  useLenis();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFB] text-[#0F172A] selection:bg-[#C6F135] selection:text-[#0F172A]">
      {/* Minimal Floating Navigation */}
      <FloatingNav />

      {/* Main Portfolio Flow */}
      <main className="flex-1">
        {/* 01 — Hero (with embedded platform logos moving slider) */}
        <Hero />

        {/* 02 — Interactive Email Showcase */}
        <EmailShowcase />

        {/* 03 — Selected Work (Button-Driven Horizontal Showcase & Lightbox) */}
        <SelectedWorkHorizontal />

        {/* 04 — HubSpot & Marketing Automation */}
        <HubSpotAutomation />

        {/* 05 — Web Development & WordPress */}
        <WebDevelopment />

        {/* 06 — Professional Experience */}
        <Experience />

        {/* 07 — Contact CTA */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
