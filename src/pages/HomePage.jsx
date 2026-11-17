import React from 'react';
import Hero from '../components/home/Hero';
import TrustBar from '../components/home/TrustBar';
import ThreePillars from '../components/home/ThreePillars';
import ResultsMetrics from '../components/home/ResultsMetrics';
import FeaturedCaseStudies from '../components/home/FeaturedCaseStudies';
import IndustriesGrid from '../components/home/IndustriesGrid';
import Testimonials from '../components/home/Testimonials';
import PackagesTeaser from '../components/home/PackagesTeaser';
import FaqAccordion from '../components/home/FaqAccordion';
import BlogPreview from '../components/home/BlogPreview';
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

      {/* 4. Results Metrics Strip */}
      <ResultsMetrics />

      {/* 5. Featured Case Studies */}
      <FeaturedCaseStudies onOpenProposal={onOpenProposal} />

      {/* 6. Industries We Serve */}
      <IndustriesGrid />

      {/* 10. Testimonials & Video Reviews */}
      <Testimonials />

      {/* 11. Packages Teaser */}
      <PackagesTeaser onOpenProposal={onOpenProposal} />

      {/* 12. FAQ Accordion */}
      <FaqAccordion />

      {/* 13. Latest Blog Posts */}
      <BlogPreview />

      {/* 14. Final Conversion CTA Band */}
      <FinalCtaBand onOpenProposal={onOpenProposal} />
    </main>
  );
}
