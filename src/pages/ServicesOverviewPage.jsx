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
  Zap
} from 'lucide-react';
import { servicesData, pillarsSummary } from '../data/servicesData';

export default function ServicesOverviewPage({ onOpenProposal }) {
  const [selectedPillar, setSelectedPillar] = useState('all');

  const filteredServices = selectedPillar === 'all'
    ? servicesData
    : servicesData.filter(s => s.pillar.toLowerCase() === selectedPillar.toLowerCase());

  return (
    <div className="pb-20 bg-[#F8FAFC]">
      
      {/* Hero Header - Standard Clean Light Style */}
      <section className="relative bg-white text-slate-900 pt-32 pb-16 lg:pt-36 lg:pb-20 border-b border-slate-200 overflow-hidden">
        {/* Background Dot Matrix Grid */}
        <div className="absolute inset-0 dot-grid-pattern opacity-60 pointer-events-none"></div>

        {/* Subtle Warm Red Ambient Radial Glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[350px] bg-red-500/5 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-600 text-xs font-bold border border-red-200/80 mb-5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>The Complete In-House Agency Service Roster</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 mb-5 font-sans leading-[1.1]">
            Everything Your Brand Needs to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-rose-600 to-red-500">
              Win in 2026.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            From custom React/Next.js code and brand identity to cinema camera shoots, influencer marketing, and algorithmic Meta & Google ads.
          </p>

          {/* Filter Pills in Standard Clean Style */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-8">
            <button
              onClick={() => setSelectedPillar('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-slate-950 text-white shadow-md shadow-slate-950/20'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              All Services ({servicesData.length})
            </button>
            <button
              onClick={() => setSelectedPillar('build')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'build'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/25 border border-red-600'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Code2 className={`w-3.5 h-3.5 ${selectedPillar === 'build' ? 'text-white' : 'text-red-600'}`} />
              <span>01. Build (Tech)</span>
            </button>
            <button
              onClick={() => setSelectedPillar('create')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'create'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/25 border border-amber-600'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Film className={`w-3.5 h-3.5 ${selectedPillar === 'create' ? 'text-white' : 'text-amber-600'}`} />
              <span>02. Create (Video & 3D)</span>
            </button>
            <button
              onClick={() => setSelectedPillar('grow')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'grow'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25 border border-emerald-600'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <TrendingUp className={`w-3.5 h-3.5 ${selectedPillar === 'grow' ? 'text-white' : 'text-emerald-600'}`} />
              <span>03. Grow (Performance Ads)</span>
            </button>
          </div>

          {/* Quick Trust Badges Strip */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% In-House Bengaluru Squad</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Fixed Milestone Pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-red-600" />
              <span>Rapid 14-30 Day Deployments</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Cards List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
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
