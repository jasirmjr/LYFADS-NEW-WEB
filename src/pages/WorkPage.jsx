import React, { useState, useRef, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Play, 
  X, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp, 
  Filter, 
  ChevronLeft,
  Film,
  Smartphone,
  Code2,
  Palette,
  Target
} from 'lucide-react';
import { workCategories } from '../data/worksData';

export default function WorkPage({ onOpenProposal }) {
  // State: 'all' (shows all category overview cards) or category id (shows all works in that category)
  const [activeCategory, setActiveCategory] = useState('all');
  
  // Video player modal state
  const [modalVideo, setModalVideo] = useState(null); // { url, title, client }

  // Hover preview video ref dictionary
  const [hoveredMediaId, setHoveredMediaId] = useState(null);

  // Scroll to section when category changes
  const categorySectionRef = useRef(null);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setTimeout(() => {
      if (categorySectionRef.current) {
        categorySectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleResetToAll = () => {
    setActiveCategory('all');
    setTimeout(() => {
      if (categorySectionRef.current) {
        categorySectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentCategoryData = workCategories.find(c => c.id === activeCategory);

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* Hero Header */}
      <section className="relative text-white pt-36 pb-20 border-b border-zinc-800 overflow-hidden bg-slate-950">
        {/* Banner Background Image with Cinematic Overlays */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=2000&q=80"
            alt="LYF ADS Production Studio Banner"
            className="w-full h-full object-cover object-center opacity-30 scale-105"
          />
          {/* Deep dark gradient overlay for crystal-clear readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/70 to-slate-950"></div>
          {/* Subtle Ambient Red Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-red-600/20 rounded-full blur-[140px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-black tracking-tight text-white mb-6 uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
            OUR{' '}
            <span className="text-red-600">
              LATEST WORKS
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-200 max-w-3xl mx-auto leading-relaxed font-normal mb-10 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            Explore our recent web projects, video productions, and paid ad campaigns.
          </p>

          {/* Category Switcher Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            <button
              onClick={handleResetToAll}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                  : 'bg-black/50 backdrop-blur-md text-zinc-300 hover:text-white hover:bg-black/70 border border-white/15'
              }`}
            >
              All Categories ({workCategories.length})
            </button>

            {workCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                    : 'bg-black/50 backdrop-blur-md text-zinc-300 hover:text-white hover:bg-black/70 border border-white/15'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Main Works Section Container */}
      <main ref={categorySectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-24">

        {/* 1. OVERVIEW MODE: ALL CATEGORY CARDS (Matching lyfads.com/works) */}
        {activeCategory === 'all' && (
          <div className="space-y-16">
            {workCategories.map((category, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={category.id}
                  className="bg-white rounded-[2.5rem] border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-10 lg:p-12 hover:shadow-2xl transition-all duration-300 group overflow-hidden"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}>
                    
                    {/* Text Side (5 Columns) */}
                    <div className={`lg:col-span-5 flex flex-col justify-between ${
                      isEven ? 'order-1' : 'order-1 lg:order-2 lg:col-start-8'
                    }`}>
                      <div>
                      

                        {/* Big Bold Uppercase Title */}
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-red-600 uppercase tracking-tight leading-none mb-5">
                          {category.title}
                        </h2>

                        {/* Tagline */}
                        <p className="text-sm sm:text-base font-semibold text-slate-800 mb-3 leading-snug">
                          {category.tagline}
                        </p>

                       

                      </div>

                      {/* View Works Button */}
                      <div>
                        <button
                          onClick={() => handleSelectCategory(category.id)}
                          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-950 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md group cursor-pointer"
                        >
                          <span>View Works</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      </div>
                    </div>

                    {/* Media Collage Side (7 Columns) - 6 Thumbnail Mosaic Grid */}
                    <div className={`lg:col-span-7 ${
                      isEven ? 'order-2' : 'order-2 lg:order-1 lg:col-start-1'
                    }`}>
                      <div className="grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-3.5 p-2.5 sm:p-3 bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-inner">
                        {category.collage.map((item, mIdx) => {
                          const isHovered = hoveredMediaId === `${category.id}-${item.id}`;

                          return (
                            <div
                              key={item.id}
                              onMouseEnter={() => setHoveredMediaId(`${category.id}-${item.id}`)}
                              onMouseLeave={() => setHoveredMediaId(null)}
                              onClick={() => {
                                if (item.videoUrl) {
                                  setModalVideo({ url: item.videoUrl, title: item.title, client: item.client });
                                } else {
                                  handleSelectCategory(category.id);
                                }
                              }}
                              className="relative aspect-square sm:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 group/thumb cursor-pointer shadow-sm hover:shadow-md transition-all duration-300"
                            >
                              {/* Background Image / Autoplay Video */}
                              {item.videoUrl ? (
                                <video
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="auto"
                                  poster={item.image}
                                  className={`w-full h-full object-cover transition-transform duration-500 ${
                                    isHovered ? 'scale-110' : 'scale-100'
                                  }`}
                                >
                                  <source src={item.videoUrl} type="video/mp4" />
                                </video>
                              ) : (
                                <img
                                  src={item.image}
                                  alt={item.title}
                                  className={`w-full h-full object-cover transition-transform duration-500 ${
                                    isHovered ? 'scale-110' : 'scale-100'
                                  }`}
                                />
                              )}

                              {/* Dark Gradient Overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                              {/* Badge Block for item.isBadge */}
                              {item.isBadge ? (
                                <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col justify-end p-3 sm:p-4 text-white">
                                 
                                  <span className="text-xs sm:text-sm font-heading font-black uppercase text-white tracking-tight">
                                    {item.badgeText}
                                  </span>
                                </div>
                              ) : (
                                <>
                                  {/* Play Icon Overlay for Videos */}
                                  {item.hasVideo && (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg transition-transform duration-300 ${
                                        isHovered ? 'scale-110 bg-red-600 ring-4 ring-white/30' : 'scale-90 bg-black/60'
                                      }`}>
                                        <Play className="w-4 h-4 fill-white ml-0.5" />
                                      </div>
                                    </div>
                                  )}

                                  {/* Bottom Title Bar on Thumbnail */}
                                  <div className="absolute bottom-0 inset-x-0 p-2 sm:p-3 text-white">
                                   
                                    <span className="text-[11px] sm:text-xs font-bold block truncate text-white">
                                      {item.title}
                                    </span>
                                  </div>
                                </>
                              )}

                            </div>
                          );
                        })}
                      </div>

                  
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 2. CATEGORY DRILL-DOWN MODE: ALL WORKS UNDER SELECTED CATEGORY */}
        {activeCategory !== 'all' && currentCategoryData && (
          <div className="space-y-10 animate-in fade-in duration-300">
            
            {/* Top Navigation & Category Title */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-lg shadow-slate-200/40">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <button
                  onClick={handleResetToAll}
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-red-600 transition-colors uppercase tracking-wider cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to All Categories</span>
                </button>

                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                    {currentCategoryData.works.length} Featured Works
                  </span>
                  <span>•</span>
                  <span>{currentCategoryData.stats}</span>
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-0.5 bg-red-600"></div>
                  <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-widest">
                    {currentCategoryData.eyebrow} ARCHIVE
                  </span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-heading font-black text-red-600 uppercase tracking-tight">
                  {currentCategoryData.title}
                </h2>
                
                <p className="text-sm sm:text-base text-slate-600 max-w-3xl mt-2 leading-relaxed">
                  {currentCategoryData.description}
                </p>
              </div>
            </div>

            {/* List of All Works in this Category */}
            <div className="space-y-12">
              {currentCategoryData.works.map((work, wIdx) => (
                <div
                  key={work.id}
                  className="bg-white rounded-[2rem] border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    
                    {/* Media / Video Preview Column (5 cols) */}
                    <div className="lg:col-span-5 relative bg-slate-950 min-h-[320px] sm:min-h-[380px] overflow-hidden group/media flex flex-col justify-between p-6 sm:p-8">
                      {work.hasVideo && work.videoUrl ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          poster={work.coverImage}
                          className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover/media:scale-105 transition-transform duration-700"
                        >
                          <source src={work.videoUrl} type="video/mp4" />
                        </video>
                      ) : (
                        <img
                          src={work.coverImage}
                          alt={work.title}
                          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover/media:scale-105 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                      {/* Top Badges */}
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-white text-slate-900 text-xs font-bold shadow-md">
                          {work.client}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-black/60 text-white text-xs font-mono backdrop-blur-md">
                          {work.year}
                        </span>
                      </div>

                      {/* Center Play Button */}
                      {work.hasVideo && (
                        <div 
                          onClick={() => setModalVideo({ url: work.videoUrl, title: work.title, client: work.client })}
                          className="relative z-10 my-auto flex flex-col items-center justify-center cursor-pointer group/btn"
                        >
                          <div className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl group-hover/btn:scale-110 group-hover/btn:bg-red-500 transition-all duration-300">
                            <Play className="w-7 h-7 fill-white ml-1" />
                          </div>
                          <span className="text-xs font-bold text-white mt-3 bg-black/50 px-3 py-1 rounded-full backdrop-blur-sm">
                            Click to Watch Video
                          </span>
                        </div>
                      )}

                      {/* Bottom Metric Strip on Image */}
                      <div className="relative z-10 bg-slate-950/90 backdrop-blur-md border border-white/15 p-4 rounded-2xl text-white">
                        <span className="text-[10px] uppercase font-mono text-zinc-400 block mb-0.5">Verified Metric</span>
                        <div className="text-2xl font-black text-emerald-400">
                          {work.heroMetric}
                        </div>
                        <span className="text-xs text-zinc-300">
                          {work.secondaryMetric}
                        </span>
                      </div>
                    </div>

                    {/* Details Column (7 cols) */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                      <div className="space-y-5">
                        
                        <div>
                          <span className="text-xs font-bold text-red-600 block mb-1">
                            Client: {work.client} • {work.location}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-heading font-black text-slate-950 leading-snug">
                            {work.title}
                          </h3>
                        </div>

                        {/* Summary */}
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                          {work.summary}
                        </p>

                        {/* What LYF ADS Squad Executed */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm">
                          <strong className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2 font-mono">
                            Execution Breakdown:
                          </strong>
                          <ul className="space-y-1.5 text-slate-700">
                            {work.whatWeDid.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Results Strip */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {work.results.map((res, rIdx) => (
                            <div key={rIdx} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                              <span className="text-[10px] text-slate-500 block truncate">{res.label}</span>
                              <span className="text-base font-black text-slate-900 block mt-0.5">{res.value}</span>
                              <span className="text-[10px] font-bold text-emerald-600">{res.change}</span>
                            </div>
                          ))}
                        </div>

                      </div>

                      {/* Bottom Footer with Tags & Actions */}
                      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5">
                          {work.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="px-2.5 py-1 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-600">
                              #{tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2.5 w-full sm:w-auto">
                          {work.hasVideo && (
                            <button
                              onClick={() => setModalVideo({ url: work.videoUrl, title: work.title, client: work.client })}
                              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Play className="w-3.5 h-3.5 fill-slate-900" />
                              <span>Play Video</span>
                            </button>
                          )}

                          <button
                            onClick={onOpenProposal}
                            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md shadow-red-600/20 cursor-pointer"
                          >
                            <span>Replicate Result</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Back to All Categories button at bottom */}
            <div className="text-center pt-8">
              <button
                onClick={handleResetToAll}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Return to Category Overview</span>
              </button>
            </div>

          </div>
        )}

      </main>

      {/* Video Player Modal */}
      {modalVideo && (
        <div 
          onClick={() => setModalVideo(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-obsidian-950 border border-zinc-800 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 text-white">
              <div>
                <span className="text-[10px] font-mono uppercase text-red-500 font-bold block">
                  {modalVideo.client || 'LYF ADS Showcase'}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white truncate">
                  {modalVideo.title}
                </h4>
              </div>

              <button
                onClick={() => setModalVideo(null)}
                className="w-9 h-9 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                src={modalVideo.url}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-zinc-900/60 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
              <span>Produced 100% In-House by LYF ADS Bengaluru</span>
              <button
                onClick={() => {
                  setModalVideo(null);
                  onOpenProposal();
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition-colors cursor-pointer"
              >
                Get Proposal For This Scope
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Conversion Banner - Full Width */}
      <section className="w-full bg-obsidian-950 text-white py-20 sm:py-28 border-t border-zinc-800 relative overflow-hidden mt-16 sm:mt-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-red-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-500/10 text-red-400 text-xs font-bold border border-red-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready To Scale?</span>
          </span>

          <h3 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white uppercase leading-tight">
            Ready to create your brand's next benchmark?
          </h3>
          
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Consolidate your web architecture, cinema brand films, and performance marketing under one accountable Bengaluru squad.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenProposal}
              className="px-9 py-4 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-red-600/30 transition-all hover:scale-105 cursor-pointer uppercase"
            >
              Get Free Strategy Proposal
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
