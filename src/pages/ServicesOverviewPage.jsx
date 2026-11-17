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

export default function ServicesOverviewPage({ onOpenProposal }) {
  const [selectedPillar, setSelectedPillar] = useState('all');

  const filteredServices = selectedPillar === 'all'
    ? servicesData
    : servicesData.filter(s => s.pillar.toLowerCase() === selectedPillar.toLowerCase());

  return (
    <div className="pb-20 bg-[#F8FAFC]">
      
      {/* Hero Header - Full Single-Screen Size Background Video */}
      <section className="relative min-h-screen w-full flex flex-col justify-between items-center pt-32 pb-8 overflow-hidden bg-obsidian-950 text-white">
        
        {/* Full-Screen Background Video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="/111.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Top/Center Content Over Video */}
        <div className="my-auto max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white mb-6 font-sans leading-[1.08] drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            Everything Your Brand Needs to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400">
              Win in 2026.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-zinc-100 max-w-2xl mx-auto leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mb-8">
            From custom web architecture and brand films to targeted Meta and Google campaigns, we handle every step of your customer journey.
          </p>

          {/* Filter Pills Over Video */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => setSelectedPillar('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-white text-slate-950 shadow-xl border border-white'
                  : 'bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-white/25 drop-shadow-md'
              }`}
            >
              All Services ({servicesData.length})
            </button>
            <button
              onClick={() => setSelectedPillar('build')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'build'
                  ? 'bg-white text-slate-950 shadow-xl border border-white'
                  : 'bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-white/25 drop-shadow-md'
              }`}
            >
              Web & Tech
            </button>
            <button
              onClick={() => setSelectedPillar('create')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'create'
                  ? 'bg-white text-slate-950 shadow-xl border border-white'
                  : 'bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-white/25 drop-shadow-md'
              }`}
            >
              Video & Design
            </button>
            <button
              onClick={() => setSelectedPillar('grow')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'grow'
                  ? 'bg-white text-slate-950 shadow-xl border border-white'
                  : 'bg-black/40 hover:bg-black/60 text-white backdrop-blur-md border border-white/25 drop-shadow-md'
              }`}
            >
              Ads & SEO
            </button>
          </div>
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

    

    </div>
  );
}
