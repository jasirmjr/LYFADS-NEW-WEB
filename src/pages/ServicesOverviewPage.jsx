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
    <div className="pt-28 pb-20 bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Complete 10-Service Agency Roster</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Everything Your Brand Needs to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Win in 2026.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            From custom Next.js frontend code and cinema camera ad shoots to algorithmic Meta & Google ad management. All executed in-house by our Bengaluru team.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            <button
              onClick={() => setSelectedPillar('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedPillar === 'all'
                  ? 'bg-brand-600 text-white shadow-lg'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              All 10 Services
            </button>
            <button
              onClick={() => setSelectedPillar('build')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'build'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" /> 01. Build (Tech)
            </button>
            <button
              onClick={() => setSelectedPillar('create')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'create'
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <Film className="w-3.5 h-3.5" /> 02. Create (Video & 3D)
            </button>
            <button
              onClick={() => setSelectedPillar('grow')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                selectedPillar === 'grow'
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" /> 03. Grow (Performance Ads)
            </button>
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

                  <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-brand-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs font-semibold text-brand-600 mb-3">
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
                    className="py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs transition-colors cursor-pointer"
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
        <div className="bg-obsidian-900 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-black">Want all 3 pillars working in synergy?</h3>
            <p className="text-sm text-zinc-300">
              Claim our signature Unified Growth Partner retainer. We bundle custom web development, monthly cinema video shoots, and Meta/Google ad management under one roof.
            </p>
          </div>
          <button
            onClick={onOpenProposal}
            className="px-8 py-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-xl shadow-brand-600/30 shrink-0 cursor-pointer"
          >
            Claim All-In-One Partner
          </button>
        </div>
      </section>

    </div>
  );
}
