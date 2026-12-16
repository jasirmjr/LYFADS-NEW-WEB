import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck
} from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { whatsAppUrl, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../../lib/leads';

export default function Footer() {
  return (
    <footer className="bg-white text-slate-600 border-t border-slate-200 pt-16 pb-12 font-sans relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Middle Section: 4 Distinct Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          
          {/* Column 1: Pillar 1 & 2 Services */}
          <div>
            <h4 className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>01. Build & Engineering</span>
            </h4>
            <ul className="space-y-2.5 text-sm mb-6">
              {servicesData.filter(s => s.pillar === 'Build').map(s => (
                <li key={s.slug}>
                  <Link 
                    to={`/services/${s.slug}`}
                    className="text-slate-600 hover:text-slate-950 transition-colors flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-brand-600 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold text-amber-600 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>02. Create, Video & Branding</span>
            </h4>
            <ul className="space-y-2.5 text-sm">
              {servicesData.filter(s => s.pillar === 'Create').map(s => (
                <li key={s.slug}>
                  <Link 
                    to={`/services/${s.slug}`}
                    className="text-slate-600 hover:text-slate-950 transition-colors flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-amber-600 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Pillar 3 Services & Company */}
          <div>
            <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <span>03. Grow, Ads & Influencers</span>
            </h4>
            <ul className="space-y-2.5 text-sm mb-6">
              {servicesData.filter(s => s.pillar === 'Grow').map(s => (
                <li key={s.slug}>
                  <Link 
                    to={`/services/${s.slug}`}
                    className="text-slate-600 hover:text-slate-950 transition-colors flex items-center justify-between group"
                  >
                    <span>{s.title}</span>
                    <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Explore & Portfolios
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/work" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Case Studies & Proof
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Industries We Specialize In
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Pricing Plans & Cost Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Direct Navigation */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Company & Culture
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-slate-600 hover:text-slate-950 transition-colors">
                  About LYF ADS (Founded 2018)
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-slate-600 hover:text-slate-950 transition-colors flex items-center gap-2">
                  <span>Careers</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-brand-50 text-brand-600">
                    We're Hiring
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Book a Strategy Call
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Privacy Policy & Data Security
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-slate-600 hover:text-slate-950 transition-colors">
                  Terms of Service & SLAs
                </Link>
              </li>
            </ul>

          </div>

          {/* Column 4: Official NAP Details & Bengaluru Headquarters */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Bengaluru HQ (Official NAP)
            </h4>

            <div className="space-y-3 text-sm text-slate-500">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-600 shrink-0 mt-1" />
                <div>
                  <strong className="text-slate-900 block font-semibold">LYF ADS Headquarters</strong>
                  <span>4th Floor, 80 Feet Road, Koramangala 4th Block,</span>
                  <span className="block">Bengaluru, Karnataka 560034, India</span>
                  <span className="text-xs text-slate-500 block mt-1">
                    Hub branches: Kochi & Chennai
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:text-slate-950 transition-colors font-medium">
                  {WHATSAPP_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-green-600 shrink-0" />
                <a 
                  href={whatsAppUrl("Hi LYF ADS, I would like to discuss a project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-950 transition-colors"
                >
                  WhatsApp: {WHATSAPP_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <a href="mailto:hello@lyfads.com" className="hover:text-slate-950 transition-colors">
                  hello@lyfads.com
                </a>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900 mb-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Client Visit Policy</span>
              </div>
              <span>Our Koramangala studio & tech lab is open for in-person consultations Monday–Friday, 9:30 AM – 6:30 PM.</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Verified Ratings */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link to="/" className="shrink-0">
              <img src="/brand/lyfads-logo.png" alt="LYF ADS" className="h-10 w-auto" />
            </Link>
            <span>
              © {new Date().getFullYear()} <strong className="text-slate-900">LYF ADS</strong>. All rights reserved. Registered in Bengaluru, India.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-500">
              <span className="text-amber-500">★★★★★</span>
              <strong className="text-slate-900">4.9 / 5.0</strong> on Google Business (140+ Reviews)
            </span>
            <span className="hidden sm:inline text-slate-300">•</span>
            <span className="text-slate-500">Core Promise: Websites, Content & Ads Under One Roof</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
