import React, { useState, useEffect } from 'react';
import { Sparkles, TrendingUp, Filter, CheckCircle2, ArrowRight, Quote } from 'lucide-react';
import { caseStudiesData as initialCaseStudies } from '../data/caseStudiesData';
import { getCaseStudies } from '../lib/supabaseClient';

export default function WorkPage({ onOpenProposal }) {
  const [studies, setStudies] = useState(initialCaseStudies);
  const [selectedPillar, setSelectedPillar] = useState('All');
  const [selectedIndustry, setSelectedIndustry] = useState('All');

  useEffect(() => {
    async function loadData() {
      try {
        const liveStudies = await getCaseStudies();
        if (liveStudies && liveStudies.length > 0) {
          setStudies(liveStudies);
        }
      } catch (err) {
        console.warn('Using bundled case studies', err);
      }
    }
    loadData();
  }, []);

  const pillarsList = ['All', 'Full-Stack', 'Build', 'Create', 'Grow'];
  const industriesList = ['All', 'Real Estate', 'D2C & E-Commerce', 'Healthcare & Clinics', 'B2B SaaS'];

  const filteredStudies = studies.filter(study => {
    const matchesPillar = selectedPillar === 'All' || study.pillar === selectedPillar;
    const matchesIndustry = selectedIndustry === 'All' || study.industry.toLowerCase().includes(selectedIndustry.toLowerCase());
    return matchesPillar && matchesIndustry;
  });

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 mb-4">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Verified Results & Real Case Studies</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Our Work Speaks in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Revenue & ROAS.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            See how our in-house squad engineers high-converting websites, scripts cinema-grade commercials, and manages multi-crore ad campaigns across South India.
          </p>

          {/* Interactive Filters Bar */}
          <div className="mt-10 bg-zinc-900/90 border border-zinc-800 p-4 rounded-2xl max-w-4xl mx-auto space-y-4">
            
            {/* Filter by Pillar */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-mono text-zinc-400 mr-2 flex items-center gap-1">
                <Filter className="w-3 h-3 text-brand-400" /> Pillar:
              </span>
              {pillarsList.map(p => (
                <button
                  key={p}
                  onClick={() => setSelectedPillar(p)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedPillar === p
                      ? 'bg-brand-600 text-white shadow-md'
                      : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            {/* Filter by Industry */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-zinc-800">
              <span className="text-xs font-mono text-zinc-400 mr-2">Industry:</span>
              {industriesList.map(ind => (
                <button
                  key={ind}
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedIndustry === ind
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {filteredStudies.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <p className="text-base text-slate-600">No case studies match this filter combination.</p>
            <button
              onClick={() => { setSelectedPillar('All'); setSelectedIndustry('All'); }}
              className="mt-3 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredStudies.map((study) => (
            <div
              key={study.id}
              id={study.id}
              className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden scroll-mt-32"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
                
                {/* Visual / Image Side (5 cols) */}
                <div className="lg:col-span-5 relative bg-slate-900 min-h-[340px] flex flex-col justify-between p-6 sm:p-8 overflow-hidden">
                  <img
                    src={study.coverImage}
                    alt={study.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                  <div className="relative z-10 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                      {study.industry}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-slate-900/80 text-white text-xs font-mono">
                      {study.location}
                    </span>
                  </div>

                  <div className="relative z-10 bg-obsidian-950/90 backdrop-blur-md border border-white/10 p-5 rounded-2xl text-white mt-auto">
                    <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                        Pillar: {study.pillar}
                      </span>
                      <span className="text-xs font-bold text-amber-300">{study.timeline}</span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                      {study.heroMetric}
                    </div>
                    <span className="text-xs text-zinc-300 font-medium">
                      {study.secondaryMetric}
                    </span>
                  </div>
                </div>

                {/* Content Side (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-5">
                    <div>
                      <span className="text-xs font-bold text-brand-600 block mb-1">
                        Client: {study.client}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                        {study.title}
                      </h2>
                    </div>

                    {/* Problem */}
                    <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 text-xs sm:text-sm">
                      <strong className="text-rose-700 font-bold block mb-1 uppercase tracking-wider text-[10px]">
                        The Challenge / Problem:
                      </strong>
                      <p className="text-slate-700 leading-relaxed">{study.problem}</p>
                    </div>

                    {/* What We Executed */}
                    <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm">
                      <strong className="text-brand-700 font-bold block mb-1.5 uppercase tracking-wider text-[10px]">
                        What LYF ADS In-House Squad Executed:
                      </strong>
                      <ul className="space-y-1.5 text-slate-700">
                        {study.whatWeDid.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2">
                            <span className="text-brand-600 font-bold">✓</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Results Metrics Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {study.results.map((res, rIdx) => (
                        <div key={rIdx} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                          <span className="text-[10px] text-slate-500 block truncate">{res.label}</span>
                          <span className="text-base font-black text-slate-900 block mt-0.5">{res.value}</span>
                          <span className="text-[10px] font-bold text-emerald-600">{res.change}</span>
                        </div>
                      ))}
                    </div>

                    {/* Testimonial Quote */}
                    {study.testimonial && (
                      <div className="p-4 rounded-2xl bg-slate-50 border-l-4 border-brand-500 text-xs sm:text-sm italic text-slate-700">
                        "{study.testimonial.quote}"
                        <p className="text-[11px] font-bold text-slate-900 mt-2 not-italic">
                          — {study.testimonial.author}, {study.testimonial.role} ({study.testimonial.company})
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Bottom Action */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {study.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={onOpenProposal}
                      className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Replicate This Result</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>

              </div>
            </div>
          ))
        )}
      </section>

      {/* CTA Bottom Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-obsidian-900 text-white rounded-3xl p-8 sm:p-12 border border-zinc-800 text-center space-y-4">
          <h3 className="text-2xl sm:text-3xl font-black">Ready to create our next benchmark case study?</h3>
          <p className="text-sm text-zinc-300 max-w-xl mx-auto">
            Book a strategy audit with our Bengaluru leadership team to map out your 90-day growth plan.
          </p>
          <button
            onClick={onOpenProposal}
            className="px-8 py-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm shadow-xl shadow-brand-600/30 cursor-pointer"
          >
            Claim Free Growth Audit
          </button>
        </div>
      </section>

    </div>
  );
}
