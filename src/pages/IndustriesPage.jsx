import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  ShoppingBag, 
  HeartPulse, 
  GraduationCap, 
  UtensilsCrossed, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  TrendingUp,
  Layers
} from 'lucide-react';
import { industriesData } from '../data/industriesData';

export default function IndustriesPage({ onOpenProposal }) {
  const getIcon = (id) => {
    switch (id) {
      case 'real-estate': return <Building2 className="w-7 h-7 text-amber-500" />;
      case 'd2c-ecommerce': return <ShoppingBag className="w-7 h-7 text-blue-500" />;
      case 'healthcare': return <HeartPulse className="w-7 h-7 text-rose-500" />;
      case 'education': return <GraduationCap className="w-7 h-7 text-indigo-500" />;
      case 'hospitality': return <UtensilsCrossed className="w-7 h-7 text-emerald-500" />;
      case 'b2b-saas': return <Cpu className="w-7 h-7 text-purple-500" />;
      default: return <Building2 className="w-7 h-7 text-brand-500" />;
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Specialized Domain Playbooks</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Industry Growth Engines{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Built in Bengaluru.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            One-size-fits-all marketing fails. We customize our tech stack, video formats, and ad funnels to match the exact buying psychology of your industry.
          </p>
        </div>
      </section>

      {/* Industries Deep Dive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {industriesData.map((ind) => (
          <div
            key={ind.id}
            id={ind.id}
            className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 p-8 sm:p-10 scroll-mt-32"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left 7 Cols */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center">
                    {getIcon(ind.id)}
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      {ind.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-brand-600">
                      {ind.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {ind.description}
                </p>

                {/* Key Problems Solved */}
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                    Key Bottlenecks We Eliminate:
                  </span>
                  {ind.keyProblemsSolved.map((prob, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{prob}</span>
                    </div>
                  ))}
                </div>

                {/* Recommended Stack */}
                <div className="pt-4 border-t border-slate-100">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                    Recommended Unified Stack:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {ind.recommendedStack.map((item, idx) => (
                      <span key={idx} className="px-3 py-1 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Stat Box & CTA */}
              <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-6">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 block">
                    Verified Benchmark
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 mt-1">
                    {ind.metrics.stat}
                  </div>
                  <span className="text-xs text-slate-600 font-medium">
                    {ind.metrics.label}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 space-y-1.5">
                  <strong className="text-slate-900 block font-bold">
                    Need an industry-specific audit?
                  </strong>
                  <span>We evaluate your competitors, landing page load times, and video creative gaps for free.</span>
                </div>

                <button
                  onClick={onOpenProposal}
                  className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-brand-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request {ind.name} Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        ))}
      </section>

    </div>
  );
}
