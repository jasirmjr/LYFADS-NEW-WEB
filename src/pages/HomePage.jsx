import React from 'react';
import Hero from '../components/home/Hero';
import TrustBar from '../components/home/TrustBar';
import ThreePillars from '../components/home/ThreePillars';
import YouTubeShowcase from '../components/home/YouTubeShowcase';
import FinalCtaBand from '../components/home/FinalCtaBand';

export default function HomePage({ onOpenProposal }) {
  return (
    <main className="min-h-screen">
      {/* 1. Hero */}
      <Hero onOpenProposal={onOpenProposal} />

      {/* 2. Trust Bar */}
      <TrustBar />

      {/* 3. Three Pillars Services Block */}
      <ThreePillars onOpenProposal={onOpenProposal} />

      {/* 4. Visual Production YouTube Showcase */}
      <YouTubeShowcase />

      {/* 5. Final Conversion CTA Band */}
      <FinalCtaBand onOpenProposal={onOpenProposal} />
    </main>
  );
}
