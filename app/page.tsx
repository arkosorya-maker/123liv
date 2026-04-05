'use client';

import { useState } from 'react';
import { BackgroundEffects } from '@/components/BackgroundEffects';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { FeaturesGrid } from '@/components/FeaturesGrid';
import { HowItWorks } from '@/components/HowItWorks';
import { PricingCards } from '@/components/PricingCards';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';
import { FacebookConnectModal } from '@/components/FacebookConnectModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStartClick = () => {
    setIsModalOpen(true);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <BackgroundEffects />
      <Navbar onStartClick={handleStartClick} />
      <HeroSection onStartClick={handleStartClick} />
      <FeaturesGrid />
      <HowItWorks />
      <PricingCards onStartClick={handleStartClick} />
      <FinalCTA onStartClick={handleStartClick} />
      <Footer />
      <FacebookConnectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
