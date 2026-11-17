import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ChevronRight
} from 'lucide-react';
import { pillarsSummary, servicesData } from '../../data/servicesData';

// Enhanced Pillar Metadata with Video and Poster Links
const pillarMedia = {
  build: {
    number: '01',
    tag: 'Tech & Architecture',
    videoUrl: 'https://videos.pexels.com/video-files/8632606/8632606-hd_1280_720_25fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop',
    colorAccent: 'text-brand-600',
    borderHover: 'hover:border-red-500/40',
    gradientAccent: 'from-red-600 to-rose-600'
  },
  create: {
    number: '02',
    tag: 'Cinema & Content Production',
    videoUrl: 'https://videos.pexels.com/video-files/3190131/3190131-hd_1280_720_24fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1000&auto=format&fit=crop',
    colorAccent: 'text-amber-500',
    borderHover: 'hover:border-amber-500/40',
    gradientAccent: 'from-amber-500 to-orange-600'
  },
  grow: {
    number: '03',
    tag: 'Performance Marketing',
    videoUrl: 'https://videos.pexels.com/video-files/8480232/8480232-hd_1280_720_25fps.mp4',
    posterUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    colorAccent: 'text-emerald-500',
    borderHover: 'hover:border-emerald-500/40',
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
    <section className="py-20 lg:py-28 bg-[#F8FAFC] text-slate-900 relative overflow-hidden">
      {/* Subtle background ambient dot grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.4]"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 font-sans">
            Build. Create. Grow.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            Stop paying three different agencies to point fingers when your sales stall. At LYF ADS, your tech, video production, and Meta ads live under one roof—built to work together and engineered to convert
          </p>
        </div>

        {/* 3 Pillars Alternating Zig-Zag Horizontal Cards */}
        <div className="space-y-8 lg:space-y-10 w-full">
          {pillarsSummary.map((pillar, index) => {
            const media = pillarMedia[pillar.id] || pillarMedia.build;
            const pillarServices = servicesData.filter(s => s.pillar.toLowerCase() === pillar.id);
            const isReversed = index % 2 === 1; // Card 1 (Build): Left, Card 2 (Create): Right, Card 3 (Grow): Left

            return (
              <div 
                key={pillar.id}
                className={`bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/40 flex flex-col ${
                  isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
                } transition-all duration-300 relative overflow-hidden group hover:shadow-2xl ${media.borderHover}`}
              >
                {/* Pillar Video Showcase Frame (Generous Height & Width) */}
                <div 
                  className="relative md:w-[40%] lg:w-[42%] shrink-0 min-h-[260px] md:min-h-[320px] lg:min-h-[360px] overflow-hidden bg-slate-900 cursor-pointer" 
                  onClick={() => toggleVideoPlay(pillar.id)}
                >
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

                  {/* Bottom Video Overlay Header */}
                  <div className="absolute bottom-4 left-5 right-5 z-10 flex items-end justify-between">
                    <div>
                      <span className="text-xs font-bold tracking-wider uppercase text-red-400 block mb-1">
                        {media.tag}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none drop-shadow-sm font-sans">
                        {pillar.name}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Body Content & Services */}
                <div className="p-6 sm:p-8 lg:p-9 flex-1 flex flex-col justify-between gap-5">
                  
                  {/* Subtitle & Description */}
                  <div>
                    <h4 className="text-xs sm:text-sm font-black text-brand-600 uppercase tracking-wider mb-2">
                      {pillar.subtitle}
                    </h4>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Core Specialized Services in Grid */}
                  <div className="pt-4 border-t border-slate-100 space-y-2.5">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      Core Specialized Services:
                    </span>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {pillarServices.map(service => (
                        <li key={service.slug}>
                          <Link
                            to={`/services/${service.slug}`}
                            className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50/80 hover:bg-red-50/70 border border-slate-100 hover:border-red-100 transition-all group/item"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover/item:bg-brand-600 shrink-0 transition-colors" />
                              <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover/item:text-brand-600 truncate transition-colors">
                                {service.title}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-brand-600 group-hover/item:translate-x-1 shrink-0 transition-all ml-1.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Card Action Footer */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/services"
                      className="text-xs sm:text-sm font-bold text-slate-700 hover:text-brand-600 flex items-center gap-1.5 group/btn transition-colors"
                    >
                      <span>Explore Pillar</span>
                      <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>

                    <button
                      type="button"
                      onClick={onOpenProposal}
                      className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 transition-all shadow-sm hover:shadow-md cursor-pointer flex items-center gap-2"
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
