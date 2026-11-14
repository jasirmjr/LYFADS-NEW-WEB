import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  HeartPulse, 
  ShoppingBag, 
  GraduationCap, 
  UtensilsCrossed, 
  Cpu, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { industriesData } from '../../data/industriesData';

export default function IndustriesGrid() {
  const getIcon = (id) => {
    switch (id) {
      case 'real-estate': return <Building2 className="w-6 h-6 text-amber-600" />;
      case 'd2c-ecommerce': return <ShoppingBag className="w-6 h-6 text-brand-600" />;
      case 'healthcare': return <HeartPulse className="w-6 h-6 text-rose-600" />;
      case 'education': return <GraduationCap className="w-6 h-6 text-indigo-600" />;
      case 'hospitality': return <UtensilsCrossed className="w-6 h-6 text-emerald-600" />;
      case 'b2b-saas': return <Cpu className="w-6 h-6 text-violet-600" />;
      default: return <Building2 className="w-6 h-6 text-brand-600" />;
    }
  };

  return (
    <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
              Sector Mastery
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
              Industries We Drive Revenue For
            </h2>
            <p className="text-base text-slate-600">
              Tailored growth blueprints engineered for the specific customer acquisition cycles of Indian industries.
            </p>
          </div>

          <Link
            to="/industries"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 font-bold text-xs sm:text-sm text-slate-800 shadow-sm transition-all hover:translate-x-0.5 shrink-0"
          >
            <span>Explore All Industry Playbooks</span>
            <ChevronRight className="w-4 h-4 text-brand-600" />
          </Link>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industriesData.map((ind) => (
            <div
              key={ind.id}
              className="bg-slate-50/70 border border-slate-200 rounded-3xl p-7 flex flex-col justify-between hover:bg-white hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
            >
              <div>
                {/* Top Icon & Metric Pill */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm">
                    {getIcon(ind.id)}
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-slate-900 block">{ind.metrics.stat}</span>
                    <span className="text-[10px] text-slate-500">{ind.metrics.label}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">
                  {ind.name}
                </h3>
                <p className="text-xs font-semibold text-brand-600 mb-3">
                  {ind.tagline}
                </p>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {ind.description}
                </p>

                {/* Problems Solved mini list */}
                <div className="space-y-1.5 pt-3 border-t border-slate-200/60 text-[11px] text-slate-700">
                  <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] block">
                    Core Solutions:
                  </span>
                  {ind.keyProblemsSolved.slice(0, 2).map((prob, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-1.5">
                      <span className="text-emerald-500 font-bold">✓</span>
                      <span className="line-clamp-1">{prob}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Link */}
              <div className="pt-6 mt-4 border-t border-slate-200/60">
                <Link
                  to={`/industries#${ind.id}`}
                  className="text-xs font-bold text-slate-800 group-hover:text-brand-600 flex items-center justify-between transition-colors"
                >
                  <span>See {ind.name} Playbook</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
