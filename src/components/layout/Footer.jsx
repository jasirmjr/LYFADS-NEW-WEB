import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';
import { servicesData } from '../../data/servicesData';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-obsidian-950 text-zinc-300 border-t border-zinc-800/80 pt-16 pb-12 font-sans relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Section: Brand Statement & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-zinc-800/80 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-zinc-950 via-zinc-900 to-red-600 flex items-center justify-center font-black italic text-white text-lg border border-white/10">
                L
              </div>
              <span className="text-2xl font-black italic tracking-tighter text-white">LYF<span className="text-red-600">ADS</span></span>
            </div>
            <p className="text-lg font-medium text-zinc-200">
              "We build, create, and grow brands — websites, content, and ads under one roof."
            </p>
            <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Bengaluru’s full-service digital marketing, cinema-grade video production, and custom web technology powerhouse. No fragmented vendors, no blame games—just end-to-end accountable revenue growth.
            </p>
          </div>

          <div className="lg:col-span-5 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
              Join Our Growth Dispatch
            </h4>
            <p className="text-xs text-zinc-400 mb-4">
              Real-world CRO experiments, ad scripts, and technical SEO tactics delivered bi-weekly.
            </p>
            {newsletterSubscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>You're subscribed! Expect actionable growth tactics in your inbox.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 bg-obsidian-900 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Section: 4 Distinct Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-12">
          
          {/* Column 1: Pillar 1 & 2 Services */}
          <div>
            <h4 className="text-xs font-bold text-brand-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>01. Build & Engineering</span>
            </h4>
            <ul className="space-y-2.5 text-sm mb-6">
              {servicesData.filter(s => s.pillar === 'Build').map(s => (
                <li key={s.slug}>
                  <Link 
                    to={`/services/${s.slug}`}
                    className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-brand-400 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>02. Create, Video & Branding</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {servicesData.filter(s => s.pillar === 'Create').map(s => (
                <li key={s.slug}>
                  <Link 
                    to={`/services/${s.slug}`}
                    className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Pillar 3 Services & Company */}
          <div>
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>03. Grow, Ads & Influencers</span>
            </h4>
            <ul className="space-y-2.5 text-sm mb-6">
              {servicesData.filter(s => s.pillar === 'Grow').map(s => (
                <li key={s.slug}>
                  <Link 
                    to={`/services/${s.slug}`}
                    className="text-zinc-400 hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-zinc-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-4">
              Explore & Portfolios
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/work" className="text-zinc-400 hover:text-white transition-colors">
                  Case Studies & Proof
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-zinc-400 hover:text-white transition-colors">
                  Industries We Specialize In
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-zinc-400 hover:text-white transition-colors">
                  Pricing Plans & Cost Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Direct Navigation */}
          <div>
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-4">
              Company & Culture
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-zinc-400 hover:text-white transition-colors">
                  About LYF ADS (Founded 2018)
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-zinc-400 hover:text-white transition-colors flex items-center gap-2">
                  <span>Careers</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-brand-500/20 text-brand-400">
                    We're Hiring
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-zinc-400 hover:text-white transition-colors">
                  Knowledge Hub & Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-white transition-colors">
                  Book a Strategy Call
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-zinc-400 hover:text-white transition-colors">
                  Privacy Policy & Data Security
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-zinc-400 hover:text-white transition-colors">
                  Terms of Service & SLAs
                </Link>
              </li>
            </ul>

            <div className="mt-6 pt-6 border-t border-zinc-800">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block mb-2">
                Certified Partner Network
              </span>
              <div className="flex flex-wrap gap-2 text-[11px] text-zinc-400">
                <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">Meta Business Partner</span>
                <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">Google Partner</span>
                <span className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800">Shopify Partner</span>
              </div>
            </div>
          </div>

          {/* Column 4: Official NAP Details & Bengaluru Headquarters */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              Bengaluru HQ (Official NAP)
            </h4>

            <div className="space-y-3 text-sm text-zinc-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-400 shrink-0 mt-1" />
                <div>
                  <strong className="text-white block font-semibold">LYF ADS Headquarters</strong>
                  <span>4th Floor, 80 Feet Road, Koramangala 4th Block,</span>
                  <span className="block">Bengaluru, Karnataka 560034, India</span>
                  <span className="text-xs text-zinc-400 block mt-1">
                    Hub branches: Kochi & Chennai
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+919886012345" className="hover:text-white transition-colors font-medium">
                  +91 98860 12345
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <a 
                  href="https://wa.me/919886012345?text=Hi%20LYF%20ADS,%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: +91 98860 12345
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:hello@lyfads.com" className="hover:text-white transition-colors">
                  hello@lyfads.com
                </a>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400">
              <div className="flex items-center gap-1.5 font-semibold text-white mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Client Visit Policy</span>
              </div>
              <span>Our Koramangala studio & tech lab is open for in-person consultations Monday–Friday, 9:30 AM – 6:30 PM.</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Verified Ratings */}
        <div className="pt-8 border-t border-zinc-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <div>
            © {new Date().getFullYear()} <strong className="text-white">LYF ADS</strong>. All rights reserved. Registered in Bengaluru, India.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-zinc-400">
              <span className="text-amber-400">★★★★★</span>
              <strong className="text-white">4.9 / 5.0</strong> on Google Business (140+ Reviews)
            </span>
            <span className="hidden sm:inline text-zinc-700">•</span>
            <span className="text-zinc-400">Core Promise: Websites, Content & Ads Under One Roof</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
