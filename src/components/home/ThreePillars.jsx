import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Film, TrendingUp, ArrowRight, CheckCircle2, Sparkles, Layers } from 'lucide-react';
import { pillarsSummary, servicesData } from '../../data/servicesData';

export default function ThreePillars({ onOpenProposal }) {
  const getIcon = (id) => {
    switch (id) {
      case 'build': return <Code2 className="w-6 h-6 text-brand-400" />;
      case 'create': return <Film className="w-6 h-6 text-amber-400" />;
      case 'grow': return <TrendingUp className="w-6 h-6 text-emerald-400" />;
      default: return <Layers className="w-6 h-6 text-brand-400" />;
    }
  };

  return (
    <section className="py-24 bg-[#F8FAFC] text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 text-xs font-bold border border-red-200">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>The 3-Pillar Unified Operating Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Build. Create. Grow.
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Most businesses hire one vendor for tech, another for video shoots, and a third for Meta ads—then watch them blame each other when conversions flatline. At LYF ADS, all three pillars work together seamlessly.
          </p>
        </div>

        {/* 3 Pillars Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillarsSummary.map((pillar) => {
            const pillarServices = servicesData.filter(s => s.pillar.toLowerCase() === pillar.id);

            return (
              <div 
                key={pillar.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 p-8 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Top Pillar Accent Gradient Bar */}
                <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${pillar.accentColor}`}></div>

                <div>
                  {/* Pillar Number & Icon Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center">
                        {getIcon(pillar.id)}
                      </div>
                      <div>
                        <span className="text-xs font-mono font-bold text-slate-400">
                          PILLAR {pillar.number}
                        </span>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                          {pillar.name}
                        </h3>
                      </div>
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      In-House
                    </span>
                  </div>

                  {/* Subtitle & Description */}
                  <div className="py-5">
                    <h4 className="text-sm font-bold text-brand-600 uppercase tracking-wider mb-2">
                      {pillar.subtitle}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Services Included */}
                  <div className="py-4 border-t border-slate-100 space-y-3">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Core Specialized Services:
                    </span>
                    <ul className="space-y-2.5">
                      {pillarServices.map(service => (
                        <li key={service.slug}>
                          <Link
                            to={`/services/${service.slug}`}
                            className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors group/item"
                          >
                            <span className="text-sm font-semibold text-slate-800 group-hover/item:text-brand-600 transition-colors">
                              {service.title}
                            </span>
                            <ArrowRight className="w-4 h-4 text-slate-400 group-hover/item:text-brand-600 group-hover/item:translate-x-1 transition-all" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* The Synergy Connector (How it connects to other pillars) */}
                  <div className={`p-4 rounded-2xl mt-4 border text-xs ${pillar.lightBg} ${pillar.borderColor}`}>
                    <strong className="block font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-brand-600" />
                      How It Connects Under One Roof:
                    </strong>
                    <span className="text-slate-700 leading-relaxed block">
                      {pillar.howItConnects}
                    </span>
                  </div>
                </div>

                {/* Bottom Card CTA */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to="/services"
                    className="text-xs font-bold text-slate-700 hover:text-brand-600 flex items-center gap-1 group/btn"
                  >
                    <span>Explore Pillar Services</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>

                  <button
                    onClick={onOpenProposal}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 transition-colors cursor-pointer"
                  >
                    Get Proposal
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
