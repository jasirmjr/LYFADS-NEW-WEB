import React, { useState } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Tag, 
  HelpCircle, 
  ChevronDown, 
  Layers, 
  Cpu, 
  TrendingUp,
  Code2,
  Film
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { caseStudiesData } from '../data/caseStudiesData';

export default function ServiceDetailPage({ onOpenProposal, forcedSlug }) {
  const { slug } = useParams();
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(0);

  // Extract slug either from prop, url param, or pathname
  const effectiveSlug = forcedSlug || slug || location.pathname.replace(/^\/services\//, '').replace(/^\//, '');

  const service = servicesData.find(s => s.slug === effectiveSlug);

  // If slug doesn't match any of the 10 services, fallback to overview
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Find related case study
  const relatedCaseStudy = caseStudiesData.find(c => c.id === service.relatedCaseStudyId) || caseStudiesData[0];

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Hero Section */}
      <section className="bg-obsidian-950 text-white py-16 sm:py-24 border-b border-zinc-800 relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-brand-400 font-bold">{service.pillar}</span>
            <span>/</span>
            <span className="text-white">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left 8 Cols: H1 + Overview */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Pillar {service.pillarNumber} • {service.pillarTag}</span>
              </div>

              {/* Dynamic Primary SEO H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                {service.h1}
              </h1>

              <p className="text-lg text-brand-300 font-semibold">
                {service.tagline}
              </p>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                {service.overview}
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenProposal(service.pillar, service.slug)}
                  className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-600/30 transition-all cursor-pointer"
                >
                  Get Proposal for {service.title}
                </button>
                <a
                  href={`https://wa.me/919886012345?text=Hi%20LYF%20ADS,%20I'm%20interested%20in%20${encodeURIComponent(service.title)}%20for%20my%20business.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 rounded-xl font-bold text-sm text-zinc-300 bg-zinc-900 border border-zinc-700 hover:text-white hover:bg-zinc-800 transition-colors"
                >
                  WhatsApp Fast-Track
                </a>
              </div>
            </div>

            {/* Right 4 Cols: Fast Facts Card */}
            <div className="lg:col-span-4 bg-zinc-900/90 border border-zinc-700/80 rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
                  Service Snapshot
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                  In-House Squad
                </span>
              </div>

              <div>
                <span className="text-xs text-zinc-400 block">Starting Investment</span>
                <span className="text-3xl font-black text-white block mt-0.5">{service.startingPrice}</span>
                <span className="text-[11px] text-zinc-400">Tailored to exact scope & milestones</span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block">Timeline</span>
                  <strong className="text-xs text-white block mt-0.5">{service.duration}</strong>
                </div>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block">Execution</span>
                  <strong className="text-xs text-white block mt-0.5">100% In-House</strong>
                </div>
              </div>

              <div className="pt-2 text-xs text-zinc-300 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Koramangala, Bengaluru Team</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Full Copyright Ownership</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column (8 cols): Deliverables & In-House Team Execution */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Detailed Deliverables Checklist */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-200/40">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-600 flex items-center justify-center font-bold">
                  ✓
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    What's Included in This Service
                  </h2>
                  <p className="text-xs text-slate-500">Every deliverable is handled with strict quality control.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/60">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-800 leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How Our In-House Team Executes It */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-200/40">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100 mb-6">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    How Our In-House Squad Executes It
                  </h2>
                  <p className="text-xs text-slate-500">{service.inHouseTeamExecution.summary}</p>
                </div>
              </div>

              <div className="space-y-4">
                {service.inHouseTeamExecution.roles.map((r, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-600"></span>
                      {r.role}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{r.contribution}</p>
                  </div>
                ))}
              </div>

              {/* Tech Stack Badges */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                  Tools & Technologies Deployed:
                </span>
                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Service-Specific FAQs */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-200/40">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-xs text-slate-500">Specific to {service.title}</p>
                </div>
              </div>

              <div className="space-y-3">
                {service.faqs.map((faq, fIdx) => {
                  const isOpen = openFaq === fIdx;
                  return (
                    <div key={fIdx} className="border border-slate-200 rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(isOpen ? -1 : fIdx)}
                        className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 bg-slate-50/50 hover:bg-slate-50"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-brand-600' : 'text-slate-400'}`} />
                      </button>
                      {isOpen && (
                        <div className="p-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-white">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column (4 cols): Related Case Study & Sticky Proposal Box */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Sticky Proposal Box */}
            <div className="bg-obsidian-900 text-white rounded-3xl p-7 border border-zinc-800 shadow-xl sticky top-28 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready to Launch?</span>
              </div>

              <h3 className="text-xl font-black tracking-tight text-white">
                Request a Proposal for {service.title}
              </h3>

              <p className="text-xs text-zinc-300 leading-relaxed">
                Receive a detailed scope breakdown, technical milestones, and exact pricing tailored to your brand in Bengaluru.
              </p>

              <div className="p-4 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Starting From:</span>
                  <span className="font-bold text-white">{service.startingPrice}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Turnaround:</span>
                  <span className="font-bold text-white">{service.duration}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Ownership:</span>
                  <span className="font-bold text-emerald-400">100% Client Owned</span>
                </div>
              </div>

              <button
                onClick={() => onOpenProposal(service.pillar, service.slug)}
                className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Get Free Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-zinc-400">
                Or call our Koramangala studio: +91 98860 12345
              </p>
            </div>

            {/* Related Case Study Teaser Card */}
            {relatedCaseStudy && (
              <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
                <span className="text-[11px] font-mono font-bold text-brand-600 uppercase tracking-wider block">
                  Related Case Study
                </span>
                
                <div className="aspect-video rounded-xl overflow-hidden bg-slate-900 relative">
                  <img
                    src={relatedCaseStudy.coverImage}
                    alt={relatedCaseStudy.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/70 text-emerald-400 text-[10px] font-bold">
                    {relatedCaseStudy.heroMetric}
                  </div>
                </div>

                <h4 className="text-sm font-bold text-slate-900 leading-snug">
                  {relatedCaseStudy.title}
                </h4>

                <p className="text-xs text-slate-600 line-clamp-2">
                  {relatedCaseStudy.problem}
                </p>

                <Link
                  to={`/work#${relatedCaseStudy.id}`}
                  className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 pt-2 border-t border-slate-100"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

          </div>

        </div>
      </div>

    </div>
  );
}
