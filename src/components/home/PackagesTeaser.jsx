import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, ArrowRight, Calculator, ShieldCheck } from 'lucide-react';
import { packagesData } from '../../data/packagesData';

export default function PackagesTeaser({ onOpenProposal }) {
  return (
    <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-brand-700 text-xs font-bold border border-blue-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Agency Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Predictable Investment. Zero Hidden Markups.
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Choose a focused growth tier or claim a dedicated multidisciplinary squad under one single invoice.
          </p>
        </div>

        {/* 3 Packages Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {packagesData.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                pkg.popular
                  ? 'bg-obsidian-900 text-white border-2 border-brand-500 shadow-2xl scale-[1.02] lg:-translate-y-2'
                  : 'bg-slate-50/80 text-slate-900 border border-slate-200 hover:border-slate-300 shadow-lg shadow-slate-200/40'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-3.5 py-1 rounded-full bg-brand-600 text-white font-bold text-xs uppercase tracking-wider shadow-md">
                  Most Popular for SMBs
                </div>
              )}

              <div>
                {/* Badge & Title */}
                <div className="pb-6 border-b border-slate-200/60 dark:border-zinc-800">
                  <span className={`text-[11px] font-bold uppercase tracking-wider block mb-1 ${pkg.popular ? 'text-brand-400' : 'text-brand-600'}`}>
                    {pkg.badge}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight">{pkg.name}</h3>
                  <p className={`text-xs mt-2 leading-relaxed ${pkg.popular ? 'text-zinc-400' : 'text-slate-600'}`}>
                    {pkg.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-6">
                  <span className={`text-xs block ${pkg.popular ? 'text-zinc-400' : 'text-slate-600'}`}>{pkg.startingLabel}</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-4xl font-black tracking-tight">{pkg.price}</span>
                    <span className={`text-xs ${pkg.popular ? 'text-zinc-400' : 'text-slate-600'}`}>{pkg.billing}</span>
                  </div>
                  <span className="inline-block mt-2 text-[11px] font-medium px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    {pkg.turnaround}
                  </span>
                </div>

                {/* Deliverables Checklist */}
                <div className="space-y-3 pt-2 text-xs">
                  <span className={`font-bold uppercase tracking-wider text-[10px] block ${pkg.popular ? 'text-zinc-400' : 'text-slate-600'}`}>
                    Key Deliverables:
                  </span>
                  
                  {Array.isArray(pkg.deliverables) ? (
                    pkg.deliverables.map((group, gIdx) => (
                      <div key={gIdx} className="space-y-1.5 pb-2">
                        <strong className={`block text-[11px] font-bold ${pkg.popular ? 'text-brand-400' : 'text-brand-700'}`}>
                          {group.pillar}:
                        </strong>
                        {group.items.slice(0, 2).map((item, iIdx) => (
                          <div key={iIdx} className="flex items-start gap-2">
                            <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${pkg.popular ? 'text-emerald-400' : 'text-emerald-600'}`} />
                            <span className={pkg.popular ? 'text-zinc-300' : 'text-slate-700'}>{item}</span>
                          </div>
                        ))}
                      </div>
                    ))
                  ) : (
                    <div className="space-y-2">
                      {pkg.deliverables.build.slice(0, 1).map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>Build:</strong> {item}</span>
                        </div>
                      ))}
                      {pkg.deliverables.create.slice(0, 1).map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Create:</strong> {item}</span>
                        </div>
                      ))}
                      {pkg.deliverables.grow.slice(0, 1).map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                          <span><strong>Grow:</strong> {item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-6 border-t border-slate-200/60 dark:border-zinc-800">
                <button
                  onClick={onOpenProposal}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                    pkg.popular
                      ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-600/30'
                      : 'bg-slate-900 hover:bg-brand-600 text-white shadow-sm'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Link to Cost Estimator banner */}
        <div className="p-6 rounded-3xl bg-slate-100 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Need specific service pricing or custom scope?</h4>
              <p className="text-xs text-slate-600">Explore all 7 official rate cards (Tech from ₹30K, SMM from ₹15K, Video from ₹32K, Influencer Marketing from ₹45K) or use our live calculator.</p>
            </div>
          </div>
          <Link
            to="/packages"
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-red-600 text-slate-900 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm shrink-0"
          >
            <span>View All Service Rate Cards</span>
            <ArrowRight className="w-3.5 h-3.5 text-red-600" />
          </Link>
        </div>

      </div>
    </section>
  );
}
