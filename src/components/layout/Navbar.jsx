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

export default function Navbar({ onOpenProposal }) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);
  const servicesBtnRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
          ? 'bg-obsidian-950/95 backdrop-blur-md border-b border-zinc-800/80 shadow-xl py-3' 
          : 'bg-obsidian-950/80 backdrop-blur-sm border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group focus:outline-none">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-red-600 flex items-center justify-center font-black italic text-white text-lg shadow-lg shadow-red-600/25 group-hover:scale-105 transition-transform border border-white/10">
              L
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-white flex items-center font-sans">
                LYF<span className="text-red-600">ADS</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 ml-1.5 animate-pulse"></span>
              </span>
              <span className="text-[9px] uppercase tracking-wider text-zinc-400 font-medium -mt-0.5">
                Tech • Content • Growth
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* 3-Pillar Mega Menu Dropdown Trigger */}
            <div>
              <button
                ref={servicesBtnRef}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isServicesOpen || location.pathname.startsWith('/services')
                    ? 'text-white bg-white/10'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={isServicesOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isServicesOpen ? 'rotate-180 text-red-500' : 'text-zinc-400'}`} />
              </button>
            </div>

            <Link
              to="/work"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/work' ? 'text-white bg-white/10' : 'text-zinc-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Work
            </Link>

            <Link
              to="/industries"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/industries' ? 'text-white bg-white/10' : 'text-zinc-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Industries
            </Link>

            <Link
              to="/packages"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/packages' ? 'text-white bg-white/10' : 'text-zinc-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Packages & Pricing
            </Link>

            <Link
              to="/about"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/about' ? 'text-white bg-white/10' : 'text-zinc-300 hover:text-white hover:bg-white/5'
              }`}
            >
              About
            </Link>

            <Link
              to="/blog"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/blog' ? 'text-white bg-white/10' : 'text-zinc-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                location.pathname === '/contact' ? 'text-white bg-white/10' : 'text-zinc-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Icons & Primary CTA */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Quick Call */}
            <a
              href="tel:+919886012345"
              className="p-2.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Call Bengaluru Office: +91 98860 12345"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
            </a>

            {/* Direct WhatsApp */}
            <a
              href="https://wa.me/919886012345?text=Hi%20LYF%20ADS%20team,%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4 text-green-400" />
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
              className="p-2 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Desktop Full-Width White-Theme Services Mega Menu */}
      {isServicesOpen && (
        <div 
          ref={dropdownRef}
          className="hidden lg:block absolute top-full left-0 right-0 w-full bg-white text-slate-900 border-t border-b border-slate-200 shadow-2xl shadow-slate-900/15 animate-in fade-in slide-in-from-top-1 duration-200 z-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-3 gap-6 xl:gap-8">
              
              {/* Pillar 1: Build */}
              <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-red-100/80 border border-red-200/60 text-red-600 flex items-center justify-center font-bold shadow-xs">
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold tracking-wider text-red-600 uppercase">01. BUILD</span>
                      <h4 className="text-sm font-black text-slate-900 leading-tight">Tech & Engineering</h4>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {servicesData.filter(s => s.pillar === 'Build').map(s => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={() => setIsServicesOpen(false)}
                          className="block p-2.5 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200/70 transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-slate-800 group-hover:text-red-600 transition-colors">
                              {s.title}
                            </p>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-red-600 shrink-0" />
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {s.heroBadge}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pillar 2: Create */}
              <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-100/80 border border-amber-200/60 text-amber-600 flex items-center justify-center font-bold shadow-xs">
                      <Film className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold tracking-wider text-amber-600 uppercase">02. CREATE</span>
                      <h4 className="text-sm font-black text-slate-900 leading-tight">Video, Branding & Design</h4>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {servicesData.filter(s => s.pillar === 'Create').map(s => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={() => setIsServicesOpen(false)}
                          className="block p-2.5 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200/70 transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-slate-800 group-hover:text-amber-600 transition-colors">
                              {s.title}
                            </p>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-amber-600 shrink-0" />
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {s.heroBadge}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pillar 3: Grow */}
              <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/90 hover:border-slate-300 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 mb-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100/80 border border-emerald-200/60 text-emerald-600 flex items-center justify-center font-bold shadow-xs">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono font-bold tracking-wider text-emerald-600 uppercase">03. GROW</span>
                      <h4 className="text-sm font-black text-slate-900 leading-tight">Performance & Influencers</h4>
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {servicesData.filter(s => s.pillar === 'Grow').map(s => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          onClick={() => setIsServicesOpen(false)}
                          className="block p-2.5 rounded-xl hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200/70 transition-all group"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                              {s.title}
                            </p>
                            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-600 shrink-0" />
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                            {s.heroBadge}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>

            {/* Bottom Strip */}
            <div className="mt-6 pt-4 border-t border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
              <span className="flex items-center gap-2 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                All services executed 100% in-house in Bengaluru. Zero outsourced handoffs.
              </span>
              <Link 
                to="/services" 
                onClick={() => setIsServicesOpen(false)}
                className="text-red-600 font-bold hover:text-red-700 flex items-center gap-1.5 group transition-colors"
              >
                <span>View All Services & Rate Cards</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-obsidian-900 border-b border-zinc-800 px-4 pt-4 pb-6 space-y-4 max-h-[85vh] overflow-y-auto animate-in fade-in">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 px-3">
              Services by Pillar
            </p>
            
            {/* Build Pillar */}
            <div className="px-3 py-2">
              <span className="text-xs font-bold text-brand-400 flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" /> 01. Build (Tech)
              </span>
              <div className="mt-1.5 space-y-1 pl-4 border-l border-zinc-800">
                {servicesData.filter(s => s.pillar === 'Build').map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1 text-sm text-zinc-300 hover:text-white"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Create Pillar */}
            <div className="px-3 py-2">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" /> 02. Create (Video, Branding & Design)
              </span>
              <div className="mt-1.5 space-y-1 pl-4 border-l border-zinc-800">
                {servicesData.filter(s => s.pillar === 'Create').map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1 text-sm text-zinc-300 hover:text-white"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            {/* Grow Pillar */}
            <div className="px-3 py-2">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" /> 03. Grow (Ads, SEO & Influencers)
              </span>
              <div className="mt-1.5 space-y-1 pl-4 border-l border-zinc-800">
                {servicesData.filter(s => s.pillar === 'Grow').map(s => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="block py-1 text-sm text-zinc-300 hover:text-white"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-3 space-y-1">
            <Link to="/work" className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5">
              Case Studies & Work
            </Link>
            <Link to="/industries" className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5">
              Industries Served
            </Link>
            <Link to="/packages" className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5">
              Pricing Packages & Estimator
            </Link>
            <Link to="/about" className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5">
              About LYF ADS Team
            </Link>
            <Link to="/blog" className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5">
              Growth Insights & Blog
            </Link>
            <Link to="/contact" className="block px-3 py-2 rounded-lg text-sm font-semibold text-zinc-200 hover:bg-white/5">
              Contact & Bengaluru Office
            </Link>
          </div>

          <div className="pt-2 border-t border-zinc-800 flex items-center gap-3">
            <a
              href="tel:+919886012345"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 text-xs font-bold text-white"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              Call Office
            </a>
            <a
              href="https://wa.me/919886012345?text=Hi%20LYF%20ADS%20team,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-600/20 text-green-400 border border-green-500/30 text-xs font-bold"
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
