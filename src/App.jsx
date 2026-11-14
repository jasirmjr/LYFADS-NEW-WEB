import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import ProposalModal from './components/interactive/ProposalModal';

// Pages
import HomePage from './pages/HomePage';
import ServicesOverviewPage from './pages/ServicesOverviewPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import WorkPage from './pages/WorkPage';
import IndustriesPage from './pages/IndustriesPage';
import AboutPage from './pages/AboutPage';
import PackagesPage from './pages/PackagesPage';
import BlogPage from './pages/BlogPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

// Scroll to top helper
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Wrapper component to pass dynamic service slug when accessing root service slugs
function DirectServiceWrapper({ slug, onOpenProposal }) {
  return <ServiceDetailPage onOpenProposal={onOpenProposal} forcedSlug={slug} />;
}

export default function App() {
  const [isProposalOpen, setIsProposalOpen] = useState(false);
  const [proposalPillar, setProposalPillar] = useState(null);
  const [proposalService, setProposalService] = useState(null);

  const handleOpenProposal = (pillar = null, service = null) => {
    setProposalPillar(pillar);
    setProposalService(service);
    setIsProposalOpen(true);
  };

  const handleCloseProposal = () => {
    setIsProposalOpen(false);
    setProposalPillar(null);
    setProposalService(null);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-brand-600 selection:text-white">
        
        {/* Sticky Header with 3-Pillar Mega-Menu */}
        <Navbar onOpenProposal={() => handleOpenProposal()} />

        {/* Dynamic Route Pages */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenProposal={handleOpenProposal} />} />
            
            {/* Services Overview & Dynamic Route */}
            <Route path="/services" element={<ServicesOverviewPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            
            {/* All 10 Direct Clean Service Routes */}
            <Route path="/web-development" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/ecommerce-development" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/landing-pages" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/video-production" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/ad-creatives" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/3d-ai-production" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/meta-ads" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/google-ads" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/seo" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/social-media-marketing" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />

            {/* Other Core Pages */}
            <Route path="/work" element={<WorkPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/industries" element={<IndustriesPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/about" element={<AboutPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/packages" element={<PackagesPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* Legal */}
            <Route path="/privacy-policy" element={<LegalPage />} />
            <Route path="/terms-of-service" element={<LegalPage />} />
            <Route path="/legal" element={<LegalPage />} />

            {/* Catch-all redirect to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        {/* Global Footer */}
        <Footer />

        {/* Floating WhatsApp and Quick Call Actions */}
        <FloatingActions />

        {/* Multi-Step Free Proposal Modal */}
        <ProposalModal
          isOpen={isProposalOpen}
          onClose={handleCloseProposal}
          initialPillar={proposalPillar}
          initialService={proposalService}
        />

      </div>
    </BrowserRouter>
  );
}
