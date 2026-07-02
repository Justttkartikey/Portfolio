'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Preloader from '@/components/ui/Preloader';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import TechStack from '@/components/sections/TechStack';
import Projects from '@/components/sections/Projects';
import Timeline from '@/components/sections/Timeline';
import Certifications from '@/components/sections/Certifications';
import OriginLabs from '@/components/sections/OriginLabs';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

const ParticleBackground = dynamic(() => import('@/components/ui/ParticleBackground'), {
  ssr: false,
});

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Preloader onComplete={() => setIsLoading(false)} />
      {!isLoading && (
        <main className="w-full min-h-screen bg-[#0B0B0C] relative">
          {/* Global WebGL Background */}
          <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
            <ParticleBackground />
          </div>

          {/* Page Content */}
          <div className="relative z-10 w-full">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Timeline />
            <Certifications />
            <OriginLabs />
            <Contact />
            <Footer />
          </div>
        </main>
      )}
    </>
  );
}
