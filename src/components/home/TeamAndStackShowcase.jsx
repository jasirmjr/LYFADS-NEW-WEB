import React, { useState } from 'react';
import { 
  Code2, 
  Sparkles, 
  Film, 
  TrendingUp, 
  Camera, 
  Layers, 
  CheckCircle2, 
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { teamDisciplines, techStackBadges, cinemaGear } from '../../data/teamAndStackData';

export default function TeamAndStackShowcase() {
  const [activeTab, setActiveTab] = useState('team'); // 'team', 'stack', 'gear'

  return (
    <section className="py-24 bg-obsidian-950 text-white border-b border-zinc-800 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-brand-400 text-xs font-bold border border-blue-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% In-House Bengaluru Squad</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            The Specialists Behind Your Growth
          </h2>
          <p className="text-base sm:text-lg text-zinc-400">
            We don't outsource to anonymous freelancers. Every developer, scriptwriter, cinematographer, and media buyer is employed in-house under one roof.
          </p>

          {/* Navigation Toggle Tabs */}
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-zinc-900 border border-zinc-800 mt-4">
            <button
              onClick={() => setActiveTab('team')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'team' ? 'bg-brand-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
              }`}
            >
              In-House Roles (4 Disciplines)
            </button>
            <button
              onClick={() => setActiveTab('stack')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'stack' ? 'bg-brand-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Tech & Creative Stack
            </button>
            <button
              onClick={() => setActiveTab('gear')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'gear' ? 'bg-brand-600 text-white shadow-lg' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Cinema Production Gear
            </button>
          </div>
        </div>

        {/* TAB 1: In-House Disciplines & Roles */}
        {activeTab === 'team' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
            {teamDisciplines.map((discipline, idx) => (
              <div
                key={idx}
                className="bg-zinc-900/80 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-6 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                      {idx === 0 && <Code2 className="w-5 h-5 text-blue-400" />}
                      {idx === 1 && <Sparkles className="w-5 h-5 text-amber-400" />}
                      {idx === 2 && <Film className="w-5 h-5 text-rose-400" />}
                      {idx === 3 && <TrendingUp className="w-5 h-5 text-emerald-400" />}
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {discipline.category}
                    </h3>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${discipline.tagColor}`}>
                    In-House
                  </span>
                </div>

                <div className="space-y-4">
                  {discipline.roles.map((role, rIdx) => (
                    <div key={rIdx} className="bg-zinc-950/60 rounded-2xl p-4 border border-zinc-800/80">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-zinc-100">{role.title}</h4>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1">{role.desc}</p>
                      <div className="mt-2 text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                        <span className="text-zinc-400 font-semibold">Skills:</span> {role.skills}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: Tech & Creative Stack Badges */}
        {activeTab === 'stack' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {techStackBadges.map((badge, bIdx) => (
                <div
                  key={bIdx}
                  className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 hover:border-brand-500/50 hover:bg-zinc-900 transition-all group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-400 px-2 py-0.5 rounded bg-zinc-800">
                      {badge.category}
                    </span>
                    <span className="text-[10px] text-zinc-400 font-medium">{badge.level}</span>
                  </div>
                  <h4 className="text-base font-extrabold text-white group-hover:text-brand-400 transition-colors">
                    {badge.name}
                  </h4>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                Modern stack only: No legacy PHP plugins or sluggish drag-and-drop builders.
              </span>
              <span className="text-zinc-300 font-semibold">
                Core Web Vitals &lt; 1.2s Guaranteed
              </span>
            </div>
          </div>
        )}

        {/* TAB 3: In-House Cinema Gear */}
        {activeTab === 'gear' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cinemaGear.map((g, gIdx) => (
                <div
                  key={gIdx}
                  className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4">
                    <Camera className="w-4 h-4" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1.5">{g.item}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{g.specs}</p>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-300">
              <span className="flex items-center gap-2">
                <Film className="w-4 h-4 text-amber-400 shrink-0" />
                All cameras, lighting, and audio equipment are permanently owned and maintained in our Bengaluru studio.
              </span>
              <span className="font-bold text-white">
                Available for on-location shoots across South India
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
