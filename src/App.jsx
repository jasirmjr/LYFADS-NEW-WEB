import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';

// Admin Auth Provider
import { AdminAuthProvider } from './context/AdminAuthContext';
import AdminRoute from './components/admin/AdminRoute';
import AdminLayout from './components/admin/AdminLayout';

// Public Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import ProposalModal from './components/interactive/ProposalModal';

// Public Pages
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

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminWorkPage from './pages/admin/AdminWorkPage';
import AdminBlogPage from './pages/admin/AdminBlogPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminLeadsPage from './pages/admin/AdminLeadsPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Public Layout Wrapper (Header, Footer, Floating WhatsApp, Proposal Modal)
function PublicLayout({ onOpenProposal }) {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-brand-600 selection:text-white">
      <Navbar onOpenProposal={() => onOpenProposal()} />
      <div className="flex-grow">
        <Outlet />
      </div>
      <Footer />
      <FloatingActions />
    </div>
  );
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
    <AdminAuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* ======================================================== */}
          {/* ADMIN CMS ROUTES                                          */}
          {/* ======================================================== */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route index element={<AdminDashboardPage />} />
            <Route path="work" element={<AdminWorkPage />} />
            <Route path="blogs" element={<AdminBlogPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="leads" element={<AdminLeadsPage />} />
          </Route>

          {/* ======================================================== */}
          {/* CLIENT-FACING PUBLIC ROUTES                              */}
          {/* ======================================================== */}
          <Route element={<PublicLayout onOpenProposal={handleOpenProposal} />}>
            <Route path="/" element={<HomePage onOpenProposal={handleOpenProposal} />} />
            
            {/* Services Overview & Dynamic Route */}
            <Route path="/services" element={<ServicesOverviewPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/services/:slug" element={<ServiceDetailPage onOpenProposal={handleOpenProposal} />} />
            
            {/* Direct 10 Clean Service Routes */}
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

            {/* Works & Dedicated Category & Sub-Category Pages */}
            <Route path="/work" element={<WorkPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/work/:categorySlug" element={<WorkPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/work/:categorySlug/:subCategorySlug" element={<WorkPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/works" element={<Navigate to="/work" replace />} />
            <Route path="/works/:categorySlug" element={<WorkPage onOpenProposal={handleOpenProposal} />} />
            <Route path="/works/:categorySlug/:subCategorySlug" element={<WorkPage onOpenProposal={handleOpenProposal} />} />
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

            {/* Catch-all redirect */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>

        {/* Global Multi-Step Proposal Modal */}
        <ProposalModal
          isOpen={isProposalOpen}
          onClose={handleCloseProposal}
          initialPillar={proposalPillar}
          initialService={proposalService}
        />
      </BrowserRouter>
    </AdminAuthProvider>
  );
}
