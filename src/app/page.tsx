import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import StatsTrustBar from './components/StatsTrustBar';
import ProgramsSection from './components/ProgramsSection';
import TechnologySection from './components/TechnologySection';
import BottomCTA from './components/BottomCTA';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatsTrustBar />
        <ProgramsSection />
        <TechnologySection />
        <BottomCTA />
      </main>
      <Footer />
    </>
  );
}