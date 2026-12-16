import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ChevronDown, 
  Phone, 
  MessageCircle, 
  Code2, 
  Film, 
  TrendingUp, 
  Menu, 
  X, 
  ArrowRight,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { servicesData, pillarsSummary } from '../../data/servicesData';
import { whatsAppUrl, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../../lib/leads';

export default function Navbar({ onOpenProposal }) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesLeft, setServicesLeft] = useState(0);
  const location = useLocation();
  const dropdownRef = useRef(null);
  const servicesBtnRef = useRef(null);
  const timeoutRef = useRef(null);

  const updateServicesLeft = () => {
    if (servicesBtnRef.current) {
      const rect = servicesBtnRef.current.getBoundingClientRect();
      setServicesLeft(rect.left);
    }
  };

  useEffect(() => {
    updateServicesLeft();
    window.addEventListener('resize', updateServicesLeft);
    return () => window.removeEventListener('resize', updateServicesLeft);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    updateServicesLeft();
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 180);
  };

  const handleOtherNavHover = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsServicesOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      updateServicesLeft();
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsServicesOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Click outside listener for services dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(e.target) &&
        servicesBtnRef.current &&
        !servicesBtnRef.current.contains(e.target)
      ) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-lg shadow-slate-900/5 py-3' 
          : 'bg-white/90 backdrop-blur-sm border-b border-slate-200/70 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
            <img
              src="/brand/lyfads-logo.png"
              alt="LYF ADS"
              className="h-10 sm:h-11 w-auto group-hover:scale-105 transition-transform"
            />
           
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* 3-Pillar Mega Menu Dropdown Trigger */}
            <div 
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                ref={servicesBtnRef}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isServicesOpen || location.pathname.startsWith('/services')
                    ? 'text-slate-950 bg-slate-100'
                    : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                }`}
                aria-expanded={isServicesOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180 text-red-600' : 'text-slate-400'}`} />
              </button>
            </div>

            <Link
              to="/work"
              onMouseEnter={handleOtherNavHover}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/work' ? 'text-slate-950 bg-slate-100' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              Work
            </Link>

          

            <Link
              to="/about"
              onMouseEnter={handleOtherNavHover}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/about' ? 'text-slate-950 bg-slate-100' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              onMouseEnter={handleOtherNavHover}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/contact' ? 'text-slate-950 bg-slate-100' : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Icons & Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick Call */}
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="p-2.5 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors"
              title={`Call Bengaluru Office: ${WHATSAPP_DISPLAY}`}
            >
              <Phone className="w-4 h-4 text-emerald-600" />
            </a>

            {/* Direct WhatsApp */}
            <a
              href={whatsAppUrl("Hi LYF ADS team, I would like to discuss a project for my business.")}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-green-600" />
            </a>

            {/* Primary Proposal Modal CTA */}
            <button
              onClick={onOpenProposal}
              className="relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-600 shadow-md shadow-red-600/30 hover:shadow-red-600/40 transition-all duration-200 active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Get Free Proposal</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenProposal}
              className="px-3 py-1.5 rounded-lg font-bold text-xs text-white bg-brand-600 hover:bg-brand-500"
            >
              Proposal
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-950 hover:bg-slate-100"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Desktop White-Theme Services Mega Menu (starts at Services button to right edge) */}
      {isServicesOpen && (
        <div 
          ref={dropdownRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{
            left: servicesLeft > 0 ? `${servicesLeft}px` : '16rem',
            right: 0
          }}
          className="hidden lg:block absolute top-full bg-white text-slate-900 border-b border-l border-slate-200/90 shadow-2xl shadow-slate-950/15 rounded-bl-2xl animate-in fade-in slide-in-from-top-1 duration-150 z-50"
        >
          <div className="px-8 lg:px-12 py-8 max-w-5xl">
            <div className="grid grid-cols-3 gap-8 xl:gap-14">
              
              {/* Column 1: Tech & Web Development */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Tech & Web Development
                </p>
                <ul className="space-y-2">
                  {servicesData.filter(s => s.pillar === 'Build').map(s => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        onClick={() => setIsServicesOpen(false)}
                        className="text-sm font-semibold text-slate-800 hover:text-red-600 transition-colors block py-1"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Video & Content Production */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Video & Content Production
                </p>
                <ul className="space-y-2">
                  {servicesData.filter(s => s.pillar === 'Create').map(s => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        onClick={() => setIsServicesOpen(false)}
                        className="text-sm font-semibold text-slate-800 hover:text-red-600 transition-colors block py-1"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Performance Marketing & SEO */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Performance Marketing & SEO
                </p>
                <ul className="space-y-2">
                  {servicesData.filter(s => s.pillar === 'Grow').map(s => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        onClick={() => setIsServicesOpen(false)}
                        className="text-sm font-semibold text-slate-800 hover:text-red-600 transition-colors block py-1"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Bottom Subtle Link Strip */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              
              <Link 
                to="/services" 
                onClick={() => setIsServicesOpen(false)}
                className="text-red-600 font-bold hover:text-red-700 inline-flex items-center gap-1 text-xs transition-colors"
              >
                <span>View All Services & Rate Cards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto animate-in fade-in">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3">
              Services by Pillar
            </p>
            
            {/* Build Pillar */}
            <div className="px-3 py-2">
              <span className="text-xs font-bold text-brand-600 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" /> 01. Build (Tech)
              </span>
              <div className="mt-1.5 space-y-1 pl-4 border-l border-slate-200">
                {servicesData.filter(s => s.pillar === 'Build').map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1 text-sm text-slate-600 hover:text-slate-950"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Create Pillar */}
            <div className="px-3 py-2">
              <span className="text-xs font-bold text-amber-600 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" /> 02. Create (Video, Branding & Design)
              </span>
              <div className="mt-1.5 space-y-1 pl-4 border-l border-slate-200">
                {servicesData.filter(s => s.pillar === 'Create').map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1 text-sm text-slate-600 hover:text-slate-950"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Grow Pillar */}
            <div className="px-3 py-2">
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> 03. Grow (Ads, SEO & Influencers)
              </span>
              <div className="mt-1.5 space-y-1 pl-4 border-l border-slate-200">
                {servicesData.filter(s => s.pillar === 'Grow').map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1 text-sm text-slate-600 hover:text-slate-950"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3 space-y-1">
            <Link to="/work" className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50">
              Case Studies & Work
            </Link>
            <Link to="/industries" className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50">
              Industries Served
            </Link>
            <Link to="/packages" className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50">
              Pricing Packages & Estimator
            </Link>
            <Link to="/about" className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50">
              About LYF ADS Team
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50">
              Contact & Bengaluru Office
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center gap-3">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-900"
            >
              <Phone className="w-4 h-4 text-emerald-600" />
              Call Office
            </a>
            <a
              href={whatsAppUrl("Hi LYF ADS team, I would like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-50 text-green-700 border border-green-200 text-xs font-bold"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
