import React from 'react';
import { XCircle, CheckCircle2, Zap, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { comparisonFactors } from '../../data/packagesData';

export default function WhyOneTeam({ onOpenProposal }) {
  return (
    <section className="py-24 bg-white text-slate-900 border-b border-slate-200 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-bold border border-red-200">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Stop The Fragmented Agency Chaos</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Hiring 3 Separate Agencies <br className="hidden sm:inline" />
            vs. <span className="text-brand-600">LYF ADS Unified Squad</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            When your web developers don't talk to your video creators, and your ad buyers don't know who wrote the script, you waste months and burn money. Here is why all-in-one execution wins.
          </p>
        </div>

        {/* Side-by-side comparison cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-12">
          
          {/* Card 1: The 3-Vendor Trap */}
          <div className="rounded-3xl border border-red-200 bg-red-50/40 p-8 sm:p-10 flex flex-col justify-between relative">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-red-200">
                <div>
                  <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider block">
                    The Fragmented Way
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">
                    3 Separate Fragmented Vendors
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold">
                  ✕
                </div>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Finger-pointing on ROI:</strong>
                    <span className="text-slate-600">Ad agency blames the website for low conversion rates; web developer blames the ad creatives; video editor says they just delivered what was briefed.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Crippling Communication Latency:</strong>
                    <span className="text-slate-600">Minor copy or CTA tweaks require endless email chains, slack pings, and change-request tickets that take 2-3 weeks to deploy.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Bloated Retainer Invoices:</strong>
                    <span className="text-slate-600">You pay 3 separate project management markups, 3 separate retainers (often ₹2L+ per month), yet get disjointed results.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold">Misaligned Brand Identity:</strong>
                    <span className="text-slate-600">The video feels like one brand, the website looks like another, and the Instagram ads look like low-effort canva templates.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-red-200 text-xs font-semibold text-red-700">
              Result: High stress, wasted budget, and stagnant customer acquisition.
            </div>
          </div>

          {/* Card 2: The LYF ADS Unified Way */}
          <div className="rounded-3xl border-2 border-brand-500 bg-obsidian-900 text-white p-8 sm:p-10 flex flex-col justify-between shadow-2xl relative">
            <div className="absolute top-0 right-8 -translate-y-1/2 px-4 py-1 rounded-full bg-brand-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg">
              The LYF ADS Advantage
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                <div>
                  <span className="text-xs font-mono font-bold text-brand-400 uppercase tracking-wider block">
                    The Modern Standard
                  </span>
                  <h3 className="text-2xl font-black text-white">
                    LYF ADS In-House Squad
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold">
                  ✓
                </div>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">100% Single-Source Accountability:</strong>
                    <span className="text-zinc-300">One senior growth director and one unified team responsible for end-to-end qualified revenue, not vanity metrics.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">48-Hour Creative-to-Code Velocity:</strong>
                    <span className="text-zinc-300">When an ad fatigue alert triggers, our video crew shoots fresh variations and our web devs spin up landing page variants within 48 hours.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">40-50% Consolidated Cost Savings:</strong>
                    <span className="text-zinc-300">A single unified retainer covers bespoke React engineering, brand identity, cinema camera video shoots, influencer marketing campaigns, and performance media buying.</span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold">Bespoke Tech Architecture:</strong>
                    <span className="text-zinc-300">Zero bloated templates. We build custom Next.js and Shopify stores that load under 1.2s, boosting Google Quality Scores.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Bengaluru In-House Squad
              </span>
              <button
                onClick={onOpenProposal}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-500 transition-colors cursor-pointer"
              >
                Switch to One Squad
              </button>
            </div>
          </div>

        </div>

        {/* Quick Comparison Data Strip */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-mono text-xs">
                <th className="pb-3 font-bold">Comparison Factor</th>
                <th className="pb-3 font-bold text-red-600">3 Separate Vendors</th>
                <th className="pb-3 font-bold text-brand-600">LYF ADS Unified Team</th>
                <th className="pb-3 font-bold text-slate-800">Your Gain</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {comparisonFactors.map((f, i) => (
                <tr key={i} className="hover:bg-white transition-colors">
                  <td className="py-3.5 font-bold text-slate-900">{f.metric}</td>
                  <td className="py-3.5 text-slate-500">{f.threeAgencies}</td>
                  <td className="py-3.5 font-semibold text-brand-700">{f.lyfAds}</td>
                  <td className="py-3.5">
                    <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[11px]">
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
  );
}
