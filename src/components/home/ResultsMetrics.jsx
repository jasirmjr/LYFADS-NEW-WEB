import React from 'react';
import { TrendingUp, Award, Layers, Clock, Zap, CheckCircle2 } from 'lucide-react';

export default function ResultsMetrics() {
  const stats = [
    {
      metric: '150+',
      label: 'Projects Delivered',
      sub: 'Custom React Web, E-Com & Brand Shoots',
      icon: Layers,
      color: 'text-brand-600',
      bgColor: 'bg-blue-50'
    },
    {
      metric: '₹12Cr+',
      label: 'Ad Spend Managed',
      sub: 'Meta, Google Search & Performance Max',
      icon: TrendingUp,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    {
      metric: '3.4x',
      label: 'Average Client ROAS',
      sub: 'Verified blended return on media budget',
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    },
    {
      metric: '8+ Years',
      label: 'Continuous Authority',
      sub: 'Founded in Bengaluru in 2018',
      icon: Clock,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Eyebrow */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
            Real Impact • No Vanity Metrics
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Proven Performance Across Bengaluru & South India
          </h2>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div 
                key={idx}
                className="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-slate-300 hover:shadow-lg transition-all duration-200"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl ${s.bgColor} ${s.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-1">
                    {s.metric}
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">
                    {s.label}
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-2 pt-2 border-t border-slate-200/60">
                  {s.sub}
                </p>
              </div>
            );
          })}
        </div>

        {/* Secondary KPI Bar */}
        <div className="mt-10 py-4 px-6 rounded-2xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span><strong>0.9s – 1.2s</strong> Avg Mobile Page Speed</span>
          </div>
          <div className="hidden md:inline text-zinc-700">•</div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span><strong>2,400+</strong> Ad Creatives & Video Hooks Tested</span>
          </div>
          <div className="hidden md:inline text-zinc-700">•</div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            <span><strong>100%</strong> In-House Team (Zero White-Labeling)</span>
          </div>
        </div>

      </div>
    </section>
  );
}
