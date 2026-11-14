import React from 'react';
import { Sparkles, Check, Calculator, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import CostEstimator from '../components/interactive/CostEstimator';
import { packagesData, comparisonFactors } from '../data/packagesData';

export default function PackagesPage({ onOpenProposal }) {
  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-brand-400 text-xs font-bold border border-blue-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Honest & Predictable Pricing</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Transparent Pricing Tiers &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Custom Cost Estimator.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Consolidate your website development, video shoots, and paid ad management into one transparent monthly investment. Zero hidden surcharges.
          </p>
        </div>
      </section>

      {/* Main 3 Packages Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20">
          {packagesData.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between transition-all duration-300 relative ${
                pkg.popular
                  ? 'bg-obsidian-900 text-white border-2 border-brand-500 shadow-2xl scale-[1.02] lg:-translate-y-2'
                  : 'bg-white text-slate-900 border border-slate-200 hover:border-slate-300 shadow-xl shadow-slate-200/50'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1 rounded-full bg-brand-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg">
                  Most Popular for Scaling Brands
                </div>
              )}

              <div>
                <div className="pb-6 border-b border-slate-100 dark:border-zinc-800">
                  <span className={`text-xs font-mono font-bold uppercase tracking-wider block mb-1 ${pkg.popular ? 'text-brand-400' : 'text-brand-600'}`}>
                    {pkg.badge}
                  </span>
                  <h3 className="text-2xl font-black tracking-tight">{pkg.name}</h3>
                  <p className={`text-xs mt-2 leading-relaxed ${pkg.popular ? 'text-zinc-300' : 'text-slate-600'}`}>
                    {pkg.description}
                  </p>
                </div>

                <div className="py-6">
                  <span className={`text-xs block ${pkg.popular ? 'text-zinc-400' : 'text-slate-500'}`}>{pkg.startingLabel}</span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-4xl font-black tracking-tight">{pkg.price}</span>
                    <span className={`text-xs ${pkg.popular ? 'text-zinc-400' : 'text-slate-500'}`}>{pkg.billing}</span>
                  </div>
                  <span className="inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    {pkg.turnaround}
                  </span>
                </div>

                {/* Deliverables List */}
                <div className="space-y-4 pt-2 text-xs">
                  <span className={`font-bold uppercase tracking-wider text-[10px] block ${pkg.popular ? 'text-zinc-400' : 'text-slate-500'}`}>
                    Full Scope Inclusions:
                  </span>
                  
                  {Array.isArray(pkg.deliverables) ? (
                    pkg.deliverables.map((group, gIdx) => (
                      <div key={gIdx} className="space-y-1.5 pb-2">
                        <strong className={`block text-xs font-bold ${pkg.popular ? 'text-brand-400' : 'text-brand-700'}`}>
                          {group.pillar}:
                        </strong>
                        {group.items.map((item, iIdx) => (
                          <div key={iIdx} className="flex items-start gap-2">
                            <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${pkg.popular ? 'text-emerald-400' : 'text-emerald-600'}`} />
                            <span className={pkg.popular ? 'text-zinc-300' : 'text-slate-700'}>{item}</span>
                          </div>
                        ))}
                      </div>
                    ))
                  ) : (
                    <div className="space-y-2.5">
                      {pkg.deliverables.build.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>Build:</strong> {item}</span>
                        </div>
                      ))}
                      {pkg.deliverables.create.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span><strong>Create:</strong> {item}</span>
                        </div>
                      ))}
                      {pkg.deliverables.grow.map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-600 shrink-0 mt-0.5" />
                          <span><strong>Grow:</strong> {item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-slate-100 dark:border-zinc-800">
                <button
                  onClick={() => onOpenProposal()}
                  className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                    pkg.popular
                      ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-xl shadow-brand-600/30'
                      : 'bg-slate-900 hover:bg-brand-600 text-white shadow-sm'
                  }`}
                >
                  {pkg.cta}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Embedded Interactive Cost Estimator */}
        <div className="my-16">
          <CostEstimator onOpenProposal={onOpenProposal} />
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-200/40">
          <div className="mb-6">
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Why LYF ADS Saves 40-50% Compared to 3 Vendors
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Consolidated overhead, zero handoff lag, and single-source accountability.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-mono text-xs">
                  <th className="pb-3 font-bold">Comparison Factor</th>
                  <th className="pb-3 font-bold text-red-600">3 Separate Vendors</th>
                  <th className="pb-3 font-bold text-brand-600">LYF ADS Unified Squad</th>
                  <th className="pb-3 font-bold text-slate-800">Your Business Benefit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {comparisonFactors.map((f, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="py-4 font-bold text-slate-900">{f.metric}</td>
                    <td className="py-4 text-slate-500">{f.threeAgencies}</td>
                    <td className="py-4 font-semibold text-brand-700">{f.lyfAds}</td>
                    <td className="py-4">
                      <span className="inline-block px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 font-bold text-xs">
                        {f.advantage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </section>

    </div>
  );
}
