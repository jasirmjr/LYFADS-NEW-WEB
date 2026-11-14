import React, { useState } from 'react';
import { Sparkles, MapPin, Briefcase, CheckCircle2, ArrowRight, Heart, Coffee, Laptop, Send } from 'lucide-react';

export default function CareersPage() {
  const [appliedRole, setAppliedRole] = useState(null);
  const [applicantEmail, setApplicantEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const openPositions = [
    {
      title: 'Senior Full-Stack Engineer (React / Next.js / Tailwind)',
      team: 'Build & Tech Squad',
      type: 'Full-time • On-site in Bengaluru',
      experience: '3 - 6 Years',
      desc: 'Build ultra-fast, Core Web Vitals-optimized web applications, headless e-commerce stores, and high-converting CRO funnels.'
    },
    {
      title: 'Direct-Response Ad Scriptwriter & Creative Lead',
      team: 'Create & Pre-Production',
      type: 'Full-time • On-site in Bengaluru',
      experience: '2 - 5 Years',
      desc: 'Script 15-30 second high-converting vertical video ads, Instagram reels, and hook variations for D2C skincare, real estate, and B2B SaaS.'
    },
    {
      title: 'In-House Cinematographer & Director of Photography (DP)',
      team: 'Video & Film Production',
      type: 'Full-time • On-site in Bengaluru',
      experience: '3 - 7 Years',
      desc: 'Operate our Sony FX3 / A7S III cinema cameras, shape Aputure lighting grids, and shoot broadcast-grade commercials on location.'
    },
    {
      title: 'Senior Meta & Google Ads Media Buyer',
      team: 'Grow & Performance Squad',
      type: 'Full-time • On-site in Bengaluru',
      experience: '3 - 6 Years',
      desc: 'Manage ₹50L+ monthly ad budgets across Meta Advantage+ and Google PMax with tight attribution and server-side CAPI tracking.'
    }
  ];

  const perks = [
    { title: 'Top-of-Market Compensation', desc: 'Competitive salary + bi-annual performance profit-sharing bonuses.' },
    { title: 'High-End Gear', desc: 'Latest Apple M-series MacBooks, calibrated 4K monitors, and Sony cinema access.' },
    { title: 'Koramangala Hub', desc: 'Modern studio space in 4th Block with coffee, snacks, and walking distance to cafes.' },
    { title: 'Accelerated Learning', desc: 'Zero agency red tape. Work directly with founders and execute fast.' }
  ];

  const handleApply = (e) => {
    e.preventDefault();
    if (applicantEmail) {
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join Our In-House Squad in Koramangala</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Build the Future of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Agency Execution.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            We are hiring elite engineers, cinematographers, scriptwriters, and media buyers who want to work together under one unified roof.
          </p>
        </div>
      </section>

      {/* Perks Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Why Build Your Career at LYF ADS</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">High agency standards, zero toxic bureaucracy.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((p, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <h2 className="text-2xl font-black text-slate-900 mb-6">Active Open Positions (Bengaluru HQ)</h2>

        {openPositions.map((job, idx) => (
          <div
            key={idx}
            className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-brand-700">
                  {job.team}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {job.type} • {job.experience}
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900">{job.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{job.desc}</p>
            </div>

            <button
              onClick={() => { setAppliedRole(job.title); setSubmitted(false); }}
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
            >
              <span>Apply for Role</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </section>

      {/* Application Drawer / Modal */}
      {appliedRole && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl relative">
            <button
              onClick={() => setAppliedRole(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-800"
            >
              ✕
            </button>

            <h3 className="text-lg font-black text-slate-900 mb-1">Apply for Position</h3>
            <p className="text-xs text-brand-600 font-bold mb-4">{appliedRole}</p>

            {submitted ? (
              <div className="py-6 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  ✓
                </div>
                <h4 className="text-base font-bold text-slate-900">Application Submitted!</h4>
                <p className="text-xs text-slate-600">
                  Our talent team will review your profile and reach out within 48 hours. You can also send your portfolio directly to <strong className="text-slate-900">careers@lyfads.com</strong>.
                </p>
                <button
                  onClick={() => setAppliedRole(null)}
                  className="mt-4 px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aditi Sharma"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Your Work Email *</label>
                  <input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="aditi@domain.com"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Portfolio or GitHub / LinkedIn URL *</label>
                  <input
                    type="url"
                    required
                    placeholder="https://linkedin.com/in/... or github.com/..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Submit Application</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
