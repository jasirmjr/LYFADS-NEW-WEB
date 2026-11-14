import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Sparkles, 
  CheckCircle2, 
  TrendingUp, 
  Code2, 
  Film, 
  X, 
  Star,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function Hero({ onOpenProposal }) {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <section className="relative bg-obsidian-950 text-white pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden border-b border-zinc-800">
      
      {/* Background Ambient Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-600/15 rounded-full blur-[140px]"></div>
        <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-indigo-600/10 rounded-full blur-[130px]"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Dual CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-700/80 text-xs font-semibold text-zinc-300 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Bengaluru's Full-Stack Tech, Content & Performance Agency</span>
              <span className="hidden sm:inline text-zinc-500">•</span>
              <span className="hidden sm:inline text-brand-400 font-bold">Koramangala HQ</span>
            </div>

            {/* H1 Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] font-sans">
              Websites, Video & Ads that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
                Grow Your Business.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-zinc-300 max-w-2xl font-normal leading-relaxed mx-auto lg:mx-0">
              We build, create, and grow brands under one roof—combining full-stack web developers, scriptwriters, graphic designers, video producers, and performance marketers.
            </p>

            {/* In-House Pill Highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-zinc-300 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Zero Freelancer Outsourcing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-400" />
                Sub-1.2s Fast React Builds
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                In-House Cinema Shoots
              </span>
            </div>

            {/* Dual CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenProposal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-600/30 hover:shadow-brand-600/50 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Get a Free Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold text-base text-zinc-200 bg-zinc-900/90 border border-zinc-700/80 hover:bg-zinc-800 hover:text-white hover:border-zinc-600 transition-all cursor-pointer"
              >
                <span>See Our Work</span>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </Link>
            </div>

            {/* Verified Google Badge */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-3 text-xs text-zinc-400">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>
                <strong className="text-white">4.9/5 Rating</strong> by 140+ Bengaluru SMBs & D2C Brands
              </span>
            </div>

          </div>

          {/* Right Column: Poster-First Lightweight Showreel Preview (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Card Container */}
              <div className="relative rounded-3xl overflow-hidden border border-zinc-700/80 bg-zinc-900 shadow-2xl group">
                
                {/* Poster Image */}
                <div className="aspect-[4/3] sm:aspect-[16/11] relative overflow-hidden bg-zinc-950">
                  <img
                    src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80"
                    alt="LYF ADS Video Production & Cinema Camera in Bengaluru Studio"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/40 to-transparent"></div>

                  {/* Play Trigger Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={() => setShowreelOpen(true)}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-600/90 hover:bg-brand-500 text-white flex items-center justify-center shadow-2xl shadow-brand-600/50 hover:scale-110 active:scale-95 transition-all duration-300 group/btn cursor-pointer"
                      aria-label="Play 2026 Agency Showreel"
                    >
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1 text-white group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>

                  {/* Live Showreel Eyebrow */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-950/80 backdrop-blur-md border border-white/10 text-[11px] font-bold text-white">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    <span>2026 Agency Showreel (0:58)</span>
                  </div>
                </div>

                {/* Bottom Bar Info on Poster Card */}
                <div className="p-5 bg-obsidian-900/90 border-t border-zinc-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">In-House Creative & Tech Reel</h4>
                      <p className="text-xs text-zinc-400">Featuring Sony FX3 Shoots, React Web Apps & 3D Visuals</p>
                    </div>
                    <button
                      onClick={() => setShowreelOpen(true)}
                      className="text-xs font-bold text-brand-400 hover:text-brand-300 flex items-center gap-1 cursor-pointer"
                    >
                      Watch <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Floating Mini-Badge 1: Verified ROAS */}
              <div className="absolute -top-4 -left-4 sm:-left-6 bg-obsidian-900/95 backdrop-blur-md border border-zinc-700 rounded-2xl p-3 shadow-xl flex items-center gap-3 animate-in fade-in duration-500">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider block">Meta & Google</span>
                  <strong className="text-sm font-extrabold text-white">3.4x Avg. ROAS</strong>
                </div>
              </div>

              {/* Floating Mini-Badge 2: In-House Team */}
              <div className="absolute -bottom-5 -right-3 sm:-right-6 bg-obsidian-900/95 backdrop-blur-md border border-zinc-700 rounded-2xl p-3 shadow-xl flex items-center gap-3 animate-in fade-in duration-500">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 text-brand-400 flex items-center justify-center">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider block">One Unified Roof</span>
                  <strong className="text-sm font-extrabold text-white">Dev + Film + Ads</strong>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* Showreel Lightbox Modal */}
      {showreelOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-obsidian-900 rounded-3xl overflow-hidden border border-zinc-700 shadow-2xl">
            <div className="p-4 flex items-center justify-between border-b border-zinc-800">
              <span className="text-sm font-bold text-white flex items-center gap-2">
                <Film className="w-4 h-4 text-brand-400" />
                LYF ADS — 2026 Brand Reel & Showreel
              </span>
              <button
                onClick={() => setShowreelOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center relative">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&mute=0"
                title="LYF ADS Showreel Preview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
