import React from 'react';
import { Compass, Lightbulb, Hammer, Rocket, LineChart, FileText } from 'lucide-react';

export default function ProcessTimeline() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      tag: 'Audit & Analysis',
      icon: Compass,
      desc: 'We audit your existing website speed, ad account history, competitors, and unit economics to find immediate conversion leaks.'
    },
    {
      num: '02',
      title: 'Strategy',
      tag: 'Unified Roadmap',
      icon: Lightbulb,
      desc: 'Our tech leads, scriptwriters, and media buyers co-create a single battle plan linking landing pages to video hooks to ad targeting.'
    },
    {
      num: '03',
      title: 'Build & Create',
      tag: 'In-House Production',
      icon: Hammer,
      desc: 'Our developers write bespoke React code while our video crew scripts, shoots with cinema cameras, and edits ad reels in parallel.'
    },
    {
      num: '04',
      title: 'Launch',
      tag: 'Go-Live & Tracking',
      icon: Rocket,
      desc: 'We launch with verified Meta CAPI server-side tracking, Google Tag Manager events, and sub-1.2s page loads.'
    },
    {
      num: '05',
      title: 'Optimise',
      tag: 'Weekly Sprints',
      icon: LineChart,
      desc: 'Continuous creative testing: when fatigue hits, fresh video hooks and landing page variants deploy within 48 hours.'
    },
    {
      num: '06',
      title: 'Report',
      tag: 'Live Attribution',
      icon: FileText,
      desc: 'Zero vanity metrics. You get a live 24/7 Looker Studio dashboard and bi-weekly executive strategy syncs.'
    }
  ];

  return (
    <section className="py-24 bg-white text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Engineered For Speed & Precision
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Our 6-Step Unified Growth Engine
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            From initial concept to scalable customer acquisition in as little as 14 to 30 days.
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={step.num}
                className="bg-slate-50/80 rounded-2xl border border-slate-200 p-7 flex flex-col justify-between hover:bg-white hover:border-brand-300 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-slate-200/60 mb-4">
                    <span className="text-2xl font-black font-mono text-brand-600 group-hover:scale-105 transition-transform">
                      {step.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-brand-600 group-hover:border-brand-300 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                    {step.tag}
                  </span>
                  <h3 className="text-xl font-extrabold text-slate-900 mb-2 mt-0.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/60 flex items-center text-xs font-semibold text-brand-600">
                  <span>Step {idx + 1} of 6</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
