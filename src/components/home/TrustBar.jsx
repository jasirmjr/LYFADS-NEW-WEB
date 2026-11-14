import React from 'react';
import { Star, ShieldCheck, CheckCircle2, Award } from 'lucide-react';

export default function TrustBar() {
  const clientLogos = [
    { name: 'Zenith Living', label: 'Luxury Real Estate' },
    { name: 'Urban Botanics', label: 'D2C Skincare' },
    { name: 'Medispire Ortho', label: 'Healthcare Network' },
    { name: 'CloudScale AI', label: 'Enterprise B2B' },
    { name: 'Harvest Greens', label: 'Agritech D2C' },
    { name: 'Apex Villas', label: 'Real Estate Developer' }
  ];

  return (
    <section className="bg-obsidian-900 border-b border-zinc-800/80 py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-zinc-800/60">
          
          {/* Google 4.9 Star Rating */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-black">
              4.9★
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400 text-xs">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
                <span className="text-white font-bold ml-1">4.9 / 5.0</span>
              </div>
              <p className="text-[11px] text-zinc-400">140+ Verified Google Reviews (Bengaluru)</p>
            </div>
          </div>

          {/* Meta Partner */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-brand-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Meta Business Partner</p>
              <p className="text-[11px] text-zinc-400">Certified Paid Social & CAPI Trackers</p>
            </div>
          </div>

          {/* Google Partner */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Official Google Partner</p>
              <p className="text-[11px] text-zinc-400">Search STAG & Performance Max Tier</p>
            </div>
          </div>

          {/* 8+ Years / Founded 2018 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs">
              2018
            </div>
            <div>
              <p className="text-xs font-bold text-white">8+ Years in Business</p>
              <p className="text-[11px] text-zinc-400">Founded in Bengaluru, India</p>
            </div>
          </div>

        </div>

        {/* Client Logos Strip */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 shrink-0">
            Trusted by South India's Top Brands:
          </p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 sm:gap-10">
            {clientLogos.map((client) => (
              <div 
                key={client.name} 
                className="flex flex-col items-center sm:items-start group cursor-default opacity-60 hover:opacity-100 transition-opacity"
              >
                <span className="text-sm font-extrabold tracking-tight text-white group-hover:text-brand-300 transition-colors">
                  {client.name}
                </span>
                <span className="text-[10px] text-zinc-400">
                  {client.label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
