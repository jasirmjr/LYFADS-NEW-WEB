import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Film, 
  TrendingUp, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck,
  Zap,
  ChevronDown
} from 'lucide-react';
import { servicesData, pillarsSummary } from '../data/servicesData';

// Replace with your preferred YouTube Video ID or URL (e.g. ScMzIvxBSi4)
const YOUTUBE_VIDEO_ID = 'ScMzIvxBSi4';

export default function ServicesOverviewPage({ onOpenProposal }) {
  const [selectedPillar, setSelectedPillar] = useState('all');

  const filteredServices = selectedPillar === 'all'
    ? servicesData
    : servicesData.filter(s => s.pillar.toLowerCase() === selectedPillar.toLowerCase());

  return (
    <div className="pb-20 bg-[#F8FAFC]">
      
      {/* Hero Header - Full Single-Screen Size Background YouTube Video */}
      <section className="relative min-h-screen w-full flex flex-col justify-between items-center pt-32 pb-8 overflow-hidden bg-obsidian-950 text-white">
        
        {/* Full-Screen YouTube Background Video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <iframe
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.78vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none border-0"
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&iv_load_policy=3&disablekb=1&fs=0`}
            title="Background Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          {/* Multi-layered dark gradient overlay for optimal legibility */}
          <div className="absolute inset-0 bg-obsidian-950/75 backdrop-blur-[1px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-obsidian-950/80"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        </div>

        {/* Top/Center Content Over Video */}
        <div className="my-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-red-400 text-xs font-bold border border-white/15 mb-6 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>The Complete In-House Agency Service Roster</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white mb-6 font-sans leading-[1.08] drop-shadow-md">
            Everything Your Brand Needs to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400">
              Win in 2026.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-zinc-200 max-w-2xl mx-auto leading-relaxed font-normal drop-shadow-sm mb-8">
            From custom React/Next.js code and brand identity to cinema camera shoots, influencer marketing, and algorithmic Meta & Google ads.
          </p>

          {/* Filter Pills Over Video */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => setSelectedPillar('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-white text-slate-950 shadow-xl'
                  : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20'
              }`}
            >
              All Services ({servicesData.length})
            </button>
            <button
              onClick={() => setSelectedPillar('build')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'build'
                  ? 'bg-red-600 text-white shadow-xl shadow-red-600/30 border border-red-500'
                  : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20'
              }`}
            >
              <Code2 className={`w-3.5 h-3.5 ${selectedPillar === 'build' ? 'text-white' : 'text-red-400'}`} />
              <span>01. Build (Tech)</span>
            </button>
            <button
              onClick={() => setSelectedPillar('create')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'create'
                  ? 'bg-amber-600 text-white shadow-xl shadow-amber-600/30 border border-amber-500'
                  : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20'
              }`}
            >
              <Film className={`w-3.5 h-3.5 ${selectedPillar === 'create' ? 'text-white' : 'text-amber-400'}`} />
              <span>02. Create (Video & 3D)</span>
            </button>
            <button
              onClick={() => setSelectedPillar('grow')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'grow'
                  ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-600/30 border border-emerald-500'
                  : 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20'
              }`}
            >
              <TrendingUp className={`w-3.5 h-3.5 ${selectedPillar === 'grow' ? 'text-white' : 'text-emerald-400'}`} />
              <span>03. Grow (Performance Ads)</span>
            </button>
          </div>

          {/* Quick Trust Badges Strip */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-zinc-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% In-House Bengaluru Squad</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Fixed Milestone Pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-red-400" />
              <span>Rapid 14-30 Day Deployments</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator at Bottom of Full-Screen Hero */}
        <div className="relative z-10 pt-4 pb-2">
          <a
            href="#services-list"
            className="inline-flex flex-col items-center gap-1.5 text-zinc-400 hover:text-white transition-colors text-xs font-medium animate-bounce cursor-pointer"
          >
            <span>Scroll to Services</span>
            <ChevronDown className="w-4 h-4 text-red-500" />
          </a>
        </div>
      </section>

      {/* Services Cards List */}
      <section id="services-list" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const isBuild = service.pillar === 'Build';
            const isCreate = service.pillar === 'Create';
            const isGrow = service.pillar === 'Grow';

            return (
              <div
                key={service.slug}
                className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 p-7 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group"
              >
                <div>
                  {/* Top Pillar Tag & Price */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                    <span className={`text-[11px] font-mono font-bold px-2.5 py-1 rounded-full ${
                      isBuild ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                      isCreate ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {service.pillarNumber}. {service.pillar}
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      From {service.startingPrice}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs font-semibold text-red-600 mb-3">
                    {service.heroBadge}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Deliverables Preview */}
                  <div className="space-y-2 py-4 border-t border-slate-100 text-xs text-slate-700">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Core Deliverables:
                    </span>
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>View Service Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={onOpenProposal}
                    className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs shadow-md shadow-red-600/20 transition-all cursor-pointer"
                  >
                    Proposal
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Pillars Synergy Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-gradient-to-br from-slate-950 via-obsidian-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="space-y-2 max-w-2xl relative z-10">
            <h3 className="text-2xl sm:text-3xl font-black">Want all 3 pillars working in synergy?</h3>
            <p className="text-sm text-slate-300">
              Claim our signature Unified Growth Partner retainer. We bundle custom web development, monthly cinema video shoots, and Meta/Google ad management under one roof.
            </p>
          </div>
          <button
            onClick={onOpenProposal}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-sm shadow-xl shadow-red-600/30 shrink-0 cursor-pointer transition-all active:scale-95 relative z-10"
          >
            Claim All-In-One Partner
          </button>
        </div>
      </section>

    </div>
  );
}
