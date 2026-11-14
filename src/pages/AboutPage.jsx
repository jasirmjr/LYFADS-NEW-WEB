import React from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  Code2, 
  Film, 
  TrendingUp, 
  Clock, 
  Award, 
  CheckCircle2, 
  Users,
  Camera,
  Layers
} from 'lucide-react';
import { cinemaGear } from '../data/teamAndStackData';

export default function AboutPage({ onOpenProposal }) {
  const milestones = [
    { year: '2018', title: 'Founded in Bengaluru', desc: 'Started in Koramangala as a boutique creative studio focused on high-conversion video ads for emerging Indian startups.' },
    { year: '2020', title: 'Engineering & Tech Expansion', desc: 'Added full-stack React and Shopify development in-house to solve client landing page speed and checkout friction.' },
    { year: '2022', title: 'Cinema Line & 3D Lab', desc: 'Invested in permanent Sony Cinema FX cameras, Aputure lighting, and Blender/Unreal Engine 3D production.' },
    { year: '2024', title: 'South India Hub Expansion', desc: 'Expanded delivery across Kochi, Chennai, and Hyderabad, managing over ₹12Cr in annualized ad spend.' },
    { year: '2026', title: 'The Unified Standard', desc: '8+ years of delivering high-converting websites, video content, and performance ads under one roof.' }
  ];

  const values = [
    { title: 'Zero Outsourced Handoffs', desc: 'No anonymous freelance networks. Every developer, scriptwriter, and media buyer is employed in-house.' },
    { title: 'Full Technical Transparency', desc: 'You own 100% of your source code, GitHub repositories, and RAW 4K camera footage. No lock-ins.' },
    { title: 'Speed Over Bureaucracy', desc: 'Because our video editors and web developers sit next to each other, campaign iterations happen in 48 hours, not 3 weeks.' },
    { title: 'Revenue Over Vanity', desc: 'We measure success by blended ROAS, qualified pipeline value, and customer acquisition cost—not just page impressions.' }
  ];

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Founded 2018 in Bengaluru • 8+ Years of Authority</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            The Story Behind{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              LYF ADS.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            We built LYF ADS to solve a single fundamental frustration: why should ambitious businesses have to coordinate with 3 different agencies just to launch a digital campaign?
          </p>
        </div>
      </section>

      {/* Origin Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
              Our Founding Thesis
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              "We build, create, and grow brands — websites, content, and ads under one roof."
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Back in 2018 in Koramangala, Bengaluru, we noticed a recurring pattern among fast-growing Indian companies: they hired a web development agency who built a heavy, slow site; then a video production house who made an artsy video that didn't sell; and then a media agency who blamed the other two when ads failed to convert.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              We asked a simple question: <strong className="text-slate-900">What if full-stack software engineers, direct-response scriptwriters, cinema directors, and media buyers all worked together in the same room?</strong>
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              That insight became LYF ADS. Today, with over 150+ completed projects and ₹12Cr+ in managed ad spend, we are Bengaluru's premier full-service partner for brands that refuse to compromise on either code, creative, or CAC.
            </p>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl relative aspect-[4/3] bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="LYF ADS In-House Team in Bengaluru Hub"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 bg-obsidian-950/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-white">
                <p className="text-xs font-bold text-white">LYF ADS Headquarters</p>
                <p className="text-[11px] text-zinc-400">4th Floor, 80 Feet Road, Koramangala 4th Block, Bengaluru</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-slate-900">The Principles We Work By</h2>
            <p className="text-sm text-slate-600 mt-2">How we ensure high velocity and accountable partnerships.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-brand-600 flex items-center justify-center font-bold mb-4">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8-Year Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
            Our Journey
          </span>
          <h2 className="text-3xl font-black text-slate-900 mt-2">8+ Years of Continuous Growth</h2>
        </div>

        <div className="space-y-6 max-w-3xl mx-auto">
          {milestones.map((m, idx) => (
            <div key={idx} className="flex items-start gap-6 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <span className="text-xl font-mono font-black text-brand-600 shrink-0 mt-0.5">
                {m.year}
              </span>
              <div>
                <h3 className="text-base font-bold text-slate-900 mb-1">{m.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Studio & Tech Gear Strip */}
      <section className="bg-obsidian-950 text-white py-20 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block mb-1">
                Owned Studio Hardware
              </span>
              <h2 className="text-3xl font-black text-white">Cinema Gear & Infrastructure</h2>
            </div>
            <button
              onClick={onOpenProposal}
              className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shrink-0 cursor-pointer"
            >
              Book a Studio Shoot
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cinemaGear.map((gear, idx) => (
              <div key={idx} className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-2xl">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3">
                  <Camera className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{gear.item}</h3>
                <p className="text-xs text-zinc-400">{gear.specs}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
