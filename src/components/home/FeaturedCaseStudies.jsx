import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { caseStudiesData as initialCaseStudies } from '../../data/caseStudiesData';
import { getCaseStudies } from '../../lib/supabaseClient';

export default function FeaturedCaseStudies({ onOpenProposal }) {
  const [studies, setStudies] = useState(initialCaseStudies);

  useEffect(() => {
    async function loadData() {
      try {
        const liveStudies = await getCaseStudies();
        if (liveStudies && liveStudies.length > 0) {
          setStudies(liveStudies);
        }
      } catch (e) {}
    }
    loadData();
  }, []);

  const featuredCases = studies.filter(c => c.featured);

  return (
    <section className="py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Real Revenue Proof</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
              Featured Case Studies
            </h2>
            <p className="text-base text-slate-600">
              How our unified Build, Create, and Grow model eliminates bottlenecks and creates scalable revenue for Indian businesses.
            </p>
          </div>

          <Link
            to="/work"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-slate-400 font-bold text-xs sm:text-sm text-slate-800 shadow-sm transition-all hover:translate-x-0.5 shrink-0"
          >
            <span>View All Client Case Studies</span>
            <ChevronRight className="w-4 h-4 text-brand-600" />
          </Link>
        </div>

        {/* 3 Featured Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredCases.map((study) => (
            <div
              key={study.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group"
            >
              <div>
                
                {/* Image & Hero Metric Overlay */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={study.coverImage}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 font-bold text-[11px] shadow-sm">
                      {study.industry}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white font-mono text-[10px]">
                      {study.location}
                    </span>
                  </div>

                  {/* Primary Metric Ribbon */}
                  <div className="absolute bottom-4 left-4 right-4 bg-obsidian-900/90 backdrop-blur-md border border-white/10 p-3 rounded-2xl flex items-center justify-between text-white">
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase tracking-wider block font-medium">Hero Result</span>
                      <strong className="text-base sm:text-lg font-black text-emerald-400">{study.heroMetric}</strong>
                    </div>
                    <span className="text-xs font-semibold text-zinc-300 bg-white/10 px-2 py-1 rounded-lg">
                      {study.secondaryMetric}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 sm:p-7 space-y-5">
                  <div>
                    <span className="text-xs font-bold text-brand-600 block mb-1">
                      {study.client} • {study.timeline}
                    </span>
                    <h3 className="text-lg font-black text-slate-900 leading-snug group-hover:text-brand-600 transition-colors">
                      {study.title}
                    </h3>
                  </div>

                  {/* Structured Problem -> What We Did -> Result */}
                  <div className="space-y-3.5 text-xs">
                    
                    {/* The Problem */}
                    <div className="bg-rose-50/70 border border-rose-100 rounded-xl p-3">
                      <span className="font-bold text-rose-700 uppercase tracking-wider block mb-1">
                        The Problem:
                      </span>
                      <p className="text-slate-700 leading-relaxed line-clamp-2">
                        {study.problem}
                      </p>
                    </div>

                    {/* What We Did */}
                    <div className="bg-blue-50/70 border border-blue-100 rounded-xl p-3">
                      <span className="font-bold text-brand-700 uppercase tracking-wider block mb-1">
                        What We Executed Under One Roof:
                      </span>
                      <p className="text-slate-700 leading-relaxed line-clamp-2">
                        {study.whatWeDid[0]} + {study.whatWeDid[1]}
                      </p>
                    </div>

                    {/* Key Metrics Strip */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {study.results.slice(0, 2).map((res, i) => (
                        <div key={i} className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5">
                          <span className="text-[10px] text-slate-500 block truncate">{res.label}</span>
                          <div className="flex items-center justify-between mt-0.5">
                            <span className="font-black text-slate-900 text-sm">{res.value}</span>
                            <span className="text-[10px] font-bold text-emerald-600">{res.change}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                  </div>

                </div>

              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0">
                <Link
                  to={`/work#${study.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-slate-100 hover:bg-brand-600 text-slate-800 hover:text-white font-bold text-xs transition-all duration-200"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
