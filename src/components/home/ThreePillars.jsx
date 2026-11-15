import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Play, 
  Pause, 
  Code2, 
  Film, 
  TrendingUp, 
  CheckCircle2, 
  ChevronRight,
  Zap
} from 'lucide-react';
import { pillarsSummary, servicesData } from '../../data/servicesData';

// Enhanced Pillar Metadata with Video and Poster Links
const pillarMedia = {
  build: {
    number: '01',
    tag: 'Tech & Architecture',
    badgeText: 'React / Next.js / Shopify',
    badgeIcon: Code2,
    videoUrl: 'https://videos.pexels.com/video-files/8632606/8632606-hd_1280_720_25fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop',
    statHighlight: '< 1.2s Core Web Vitals',
    colorAccent: 'text-brand-600',
    borderHover: 'group-hover:border-red-500/40',
    gradientAccent: 'from-red-600 to-rose-600'
  },
  create: {
    number: '02',
    tag: 'Cinema & Content Production',
    badgeText: '4K Cinema / Ad Films / 3D',
    badgeIcon: Film,
    videoUrl: 'https://videos.pexels.com/video-files/3190131/3190131-hd_1280_720_24fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1000&auto=format&fit=crop',
    statHighlight: 'In-House Studio & Red/Sony Cams',
    colorAccent: 'text-amber-500',
    borderHover: 'group-hover:border-amber-500/40',
    gradientAccent: 'from-amber-500 to-orange-600'
  },
  grow: {
    number: '03',
    tag: 'Performance Marketing',
    badgeText: 'Meta / Google Ads / SEO',
    badgeIcon: TrendingUp,
    videoUrl: 'https://videos.pexels.com/video-files/8480232/8480232-hd_1280_720_25fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    statHighlight: '3.4x Avg. Client ROAS',
    colorAccent: 'text-emerald-500',
    borderHover: 'group-hover:border-emerald-500/40',
    gradientAccent: 'from-emerald-500 to-teal-600'
  }
};

export default function ThreePillars({ onOpenProposal }) {
  // Individual play state for each card's video
  const videoRefs = {
    build: useRef(null),
    create: useRef(null),
    grow: useRef(null)
  };

  const [isPlaying, setIsPlaying] = useState({
    build: true,
    create: true,
    grow: true
  });

  const toggleVideoPlay = (id) => {
    const video = videoRefs[id]?.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(prev => ({ ...prev, [id]: true }));
    } else {
      video.pause();
      setIsPlaying(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <section className="py-24 bg-[#F8FAFC] text-slate-900 relative overflow-hidden">
      {/* Subtle background ambient dot grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 text-brand-600 text-xs font-black tracking-wide border border-red-200 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>The 3-Pillar Unified Operating Model</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 font-sans">
            Build. Create. Grow.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Most businesses hire one vendor for tech, another for video shoots, and a third for Meta ads — then watch them blame each other when conversions flatline. At LYF ADS, all three pillars work together seamlessly.
          </p>
        </div>

        {/* 3 Pillars Cards Grid with Videos */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillarsSummary.map((pillar) => {
            const media = pillarMedia[pillar.id] || pillarMedia.build;
            const pillarServices = servicesData.filter(s => s.pillar.toLowerCase() === pillar.id);
            const BadgeIcon = media.badgeIcon;
            const playing = isPlaying[pillar.id];

            return (
              <div 
                key={pillar.id}
                className={`bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group hover:-translate-y-1.5 hover:shadow-2xl ${media.borderHover}`}
              >
                {/* Top Accent Gradient Line */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${media.gradientAccent}`} />

                <div>
                  {/* Pillar Video Showcase Frame */}
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden cursor-pointer" onClick={() => toggleVideoPlay(pillar.id)}>
                    <video
                      ref={videoRefs[pillar.id]}
                      src={media.videoUrl}
                      poster={media.posterUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />

                    {/* Subtle Dark Gradient Vignette for Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent pointer-events-none" />

                    {/* Top Video Badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10 pointer-events-none">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[11px] font-bold">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span>{media.number} / {pillar.name.toUpperCase()}</span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-[11px] font-bold shadow-sm">
                        <BadgeIcon className="w-3 h-3 text-brand-600" />
                        <span>{media.badgeText}</span>
                      </div>
                    </div>

                    {/* Bottom Video Overlay Header */}
                    <div className="absolute bottom-3 left-4 right-4 z-10 flex items-end justify-between">
                      <div>
                        <span className="text-[11px] font-bold tracking-wider uppercase text-red-400 block mb-0.5">
                          {media.tag}
                        </span>
                        <h3 className="text-2xl font-black text-white tracking-tight leading-none drop-shadow-sm">
                          {pillar.name}
                        </h3>
                      </div>

                      {/* Interactive Play/Pause Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVideoPlay(pillar.id);
                        }}
                        aria-label={playing ? 'Pause Video' : 'Play Video'}
                        className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 flex items-center justify-center text-white transition-all transform active:scale-95 cursor-pointer shadow-sm"
                      >
                        {playing ? (
                          <Pause className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7">
                    
                    {/* Subtitle & Description */}
                    <div className="mb-5">
                      <h4 className="text-xs font-black text-brand-600 uppercase tracking-wider mb-2">
                        {pillar.subtitle}
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed font-normal">
                        {pillar.description}
                      </p>
                    </div>

                    {/* High-Impact Stat / Feature Pill */}
                    <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                      <Zap className="w-4 h-4 text-brand-600 flex-shrink-0" />
                      <span className="text-xs font-bold text-slate-800">
                        {media.statHighlight}
                      </span>
                    </div>

                    {/* Core Specialized Services */}
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                          Core Specialized Services:
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {pillarServices.length} Offerings
                        </span>
                      </div>

                      <ul className="space-y-2">
                        {pillarServices.map(service => (
                          <li key={service.slug}>
                            <Link
                              to={`/services/${service.slug}`}
                              className="flex items-center justify-between p-2.5 rounded-xl hover:bg-red-50/70 border border-transparent hover:border-red-100 transition-all group/item"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover/item:bg-brand-600 transition-colors" />
                                <span className="text-sm font-semibold text-slate-800 group-hover/item:text-brand-600 transition-colors">
                                  {service.title}
                                </span>
                              </div>
                              <ArrowRight className="w-4 h-4 text-slate-400 group-hover/item:text-brand-600 group-hover/item:translate-x-1 transition-all" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                </div>

                {/* Bottom Card Action Footer */}
                <div className="p-6 sm:p-7 pt-0">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/services"
                      className="text-xs font-bold text-slate-700 hover:text-brand-600 flex items-center gap-1.5 group/btn transition-colors"
                    >
                      <span>Explore Pillar</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>

                    <button
                      type="button"
                      onClick={onOpenProposal}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Get Proposal</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}