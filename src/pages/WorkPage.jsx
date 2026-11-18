import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Play, 
  X, 
  ArrowRight, 
  ArrowLeft,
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

const resolveCategoryId = (slug) => {
  if (!slug || slug === 'all') return 'all';
  const clean = slug.toLowerCase();
  if (clean === '1' || clean === 'commercial') return 'commercial';
  if (clean === '2' || clean === 'digital-content' || clean === 'digital') return 'digital-content';
  if (clean === '3' || clean === 'tech-web' || clean === 'tech') return 'tech-web';
  if (clean === '4' || clean === 'branding-design' || clean === 'branding') return 'branding-design';
  if (clean === '5' || clean === 'performance-ads' || clean === 'ads') return 'performance-ads';
  
  const found = workCategories.find(c => c.id === clean || c.slug === clean);
  return found ? found.id : 'all';
};

const resolveSubCategory = (categoryData, subSlug) => {
  if (!categoryData || !categoryData.subCategories || !subSlug || subSlug === 'all') return null;
  const clean = subSlug.toLowerCase();
  return categoryData.subCategories.find(s => s.id === clean || s.slug === clean) || null;
};

export default function WorkPage({ onOpenProposal }) {
  const { categorySlug, subCategorySlug } = useParams();
  const navigate = useNavigate();

  // State: 'all' (shows all category overview cards) or category id
  const [activeCategory, setActiveCategory] = useState(() => resolveCategoryId(categorySlug));
  
  // Video player modal state
  const [modalVideo, setModalVideo] = useState(null); // { url, title, client }

  // Hover preview video ref dictionary
  const [hoveredMediaId, setHoveredMediaId] = useState(null);

  // Scroll to section when category changes
  const categorySectionRef = useRef(null);

  useEffect(() => {
    setActiveCategory(resolveCategoryId(categorySlug));
  }, [categorySlug]);

  const currentCategoryData = workCategories.find(c => c.id === activeCategory);
  const currentSubCategoryData = resolveSubCategory(currentCategoryData, subCategorySlug);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    navigate(`/work/${catId}`);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleSelectSubCategory = (subCatSlug) => {
    if (!currentCategoryData) return;
    navigate(`/work/${currentCategoryData.id}/${subCatSlug}`);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleBackToCategory = () => {
    if (!currentCategoryData) {
      navigate('/work');
    } else {
      navigate(`/work/${currentCategoryData.id}`);
    }
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleResetToAll = () => {
    setActiveCategory('all');
    navigate('/work');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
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

  return (
    <div className="bg-[#F8FAFC]">
      
      {/* 1. HERO HEADER: Shown in 'all' categories overview mode */}
      {activeCategory === 'all' && (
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
                className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105"
              >
                All Categories ({workCategories.length})
              </button>

              {workCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleSelectCategory(cat.id)}
                  className="px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer bg-black/50 backdrop-blur-md text-zinc-300 hover:text-white hover:bg-black/70 border border-white/15"
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. DEDICATED CATEGORY HEADER: Shown inside a specific category (e.g. /work/commercial) */}
      {activeCategory !== 'all' && currentCategoryData && !currentSubCategoryData && (
        <section className="pt-32 sm:pt-36 pb-8 border-b border-slate-200/80 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              onClick={handleResetToAll}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-red-600 transition-colors uppercase tracking-wider mb-6 cursor-pointer group"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Categories</span>
            </button>

            <span className="text-[11px] font-mono font-bold text-red-600 uppercase tracking-widest block mb-2">
              PORTFOLIO CATEGORY
            </span>

            <h1 className="text-4xl sm:text-6xl font-heading font-black uppercase text-slate-950 tracking-tight leading-none mb-3">
              {currentCategoryData.title}
            </h1>

            <p className="text-xs sm:text-base text-slate-500 font-medium mb-8">
              {currentCategoryData.subCategories?.length || 0} Sub-Categories • Select a sub-category below to explore all production works
            </p>

            {/* Quick Sub-Category Switcher Filter Pills */}
            {currentCategoryData.subCategories && currentCategoryData.subCategories.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline-flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5 text-red-600" />
                  Sub-Categories:
                </span>
                {currentCategoryData.subCategories.map((subCat) => (
                  <button
                    key={subCat.id}
                    onClick={() => handleSelectSubCategory(subCat.slug)}
                    className="px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer bg-slate-100 hover:bg-slate-950 text-slate-700 hover:text-white border border-slate-200/80 hover:border-slate-950 shadow-2xs hover:scale-105"
                  >
                    <span>{subCat.title}</span>
                    <span className="ml-1.5 opacity-60 font-mono text-[10px]">({subCat.works?.length || 0})</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. DEDICATED SUB-CATEGORY HEADER: Shown inside a specific sub-category (e.g. /work/commercial/moonbliss) */}
      {activeCategory !== 'all' && currentCategoryData && currentSubCategoryData && (
        <section className="pt-32 sm:pt-36 pb-8 border-b border-slate-200/80 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                onClick={handleBackToCategory}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-red-600 transition-colors uppercase tracking-wider cursor-pointer group"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span>Back to {currentCategoryData.title}</span>
              </button>

              <span className="text-slate-300">•</span>

              <button
                onClick={handleResetToAll}
                className="text-xs font-mono font-bold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-wider cursor-pointer"
              >
                All Categories
              </button>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-0.5 bg-red-600 rounded-full"></div>
              <span className="text-[11px] font-mono font-bold text-red-600 uppercase tracking-widest block">
                {currentCategoryData.title} / {currentSubCategoryData.eyebrow || 'SUB-CATEGORY ARCHIVE'}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-heading font-black uppercase text-slate-950 tracking-tight leading-none mb-3">
              {currentSubCategoryData.title}
            </h1>

            <p className="text-xs sm:text-base text-slate-600 max-w-3xl leading-relaxed font-normal mb-8">
              {currentSubCategoryData.description}
            </p>

            {/* Quick Sibling Sub-Categories Switcher */}
            {currentCategoryData.subCategories && currentCategoryData.subCategories.length > 1 && (
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline-block">
                  Other Sub-Categories:
                </span>
                {currentCategoryData.subCategories.map((subCat) => {
                  const isActive = subCat.id === currentSubCategoryData.id || subCat.slug === currentSubCategoryData.slug;
                  return (
                    <button
                      key={subCat.id}
                      onClick={() => handleSelectSubCategory(subCat.slug)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200/80'
                      }`}
                    >
                      <span>{subCat.title}</span>
                      <span className="ml-1 opacity-70 font-mono text-[10px]">({subCat.works?.length || 0})</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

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

        {/* 2. CATEGORY VIEW: LIST OF SUB-CATEGORIES (e.g. /work/commercial) */}
        {activeCategory !== 'all' && currentCategoryData && !currentSubCategoryData && (
          <div className="space-y-12 animate-in fade-in duration-300">
            
            {/* 4-Column Responsive Sub-Category Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(currentCategoryData.subCategories || []).map((subCat, sIdx) => (
                <div
                  key={subCat.id || sIdx}
                  onClick={() => handleSelectSubCategory(subCat.slug)}
                  className="bg-white rounded-3xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  {/* Media Thumbnail Container with auto-playing video preview */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-slate-950 mb-3.5">
                    {subCat.videoUrl ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        poster={subCat.coverImage}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      >
                        <source src={subCat.videoUrl} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={subCat.coverImage}
                        alt={subCat.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                    {/* Top Tag Badge */}
                    {subCat.tag && (
                      <div className="absolute top-2.5 left-2.5 z-10">
                        <span className="px-2.5 py-1 rounded-lg bg-black/60 text-white font-mono text-[10px] font-bold backdrop-blur-md uppercase tracking-wider">
                          {subCat.tag}
                        </span>
                      </div>
                    )}

                    {/* Center Folder/Play Icon Indicator */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-11 h-11 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300">
                        <FolderOpen className="w-5 h-5 ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Title & Sub-Category Info */}
                  <div className="px-1.5 pb-1">
                    <h3 className="font-heading font-black text-base sm:text-lg text-slate-950 uppercase tracking-tight group-hover:text-red-600 transition-colors truncate">
                      {subCat.title}
                    </h3>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-slate-600 transition-colors">
                        {subCat.works?.length || 0} Production Works
                      </span>
                      <span className="text-[11px] font-bold text-red-600 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                        Explore <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Next Level Collaboration Box */}
            <div className="w-full bg-[#f8f9fa] rounded-[28px] p-6 sm:p-10 border border-slate-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6 mt-16 sm:mt-20">
              <div className="space-y-1.5 text-center sm:text-left">
                <h2 className="text-2xl sm:text-4xl font-heading font-black italic uppercase tracking-tight text-slate-950">
                  NEXT LEVEL?
                </h2>
                <p className="text-sm text-slate-600 font-normal">
                  Let's collaborate and bring your brand story to life.
                </p>
              </div>
              <button
                onClick={onOpenProposal}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-slate-950 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-red-600 transition-all shadow-md shrink-0 hover:scale-105 cursor-pointer"
              >
                <span>Start A Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

        {/* 3. DEDICATED SUB-CATEGORY VIEW: LIST OF ALL WORKS IN THIS SUB-CATEGORY (e.g. /work/commercial/moonbliss) */}
        {activeCategory !== 'all' && currentCategoryData && currentSubCategoryData && (
          <div className="space-y-12 animate-in fade-in duration-300">
            
            {/* Header description pill */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <Layers className="w-4 h-4 text-red-600" />
                <span>Showing All {currentSubCategoryData.works?.length || 0} Production Works</span>
              </div>
              <button
                onClick={handleBackToCategory}
                className="text-xs font-mono font-bold text-red-600 hover:text-slate-950 transition-colors uppercase tracking-wider cursor-pointer"
              >
                ← View All Sub-Categories
              </button>
            </div>

            {/* 4-Column Responsive Production Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(currentSubCategoryData.works || []).map((work, wIdx) => (
                <div
                  key={work.id || wIdx}
                  onClick={() => {
                    if (work.videoUrl) {
                      setModalVideo({ url: work.videoUrl, title: work.title, client: work.client });
                    }
                  }}
                  className="bg-white rounded-3xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  {/* Media Thumbnail Container with auto-playing video */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-slate-950 mb-3.5">
                    {work.videoUrl ? (
                      <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        poster={work.coverImage || work.image}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      >
                        <source src={work.videoUrl} type="video/mp4" />
                      </video>
                    ) : (
                      <img
                        src={work.coverImage || work.image}
                        alt={work.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                    {/* Tag badge */}
                    {work.tag && (
                      <div className="absolute top-2.5 left-2.5 z-10">
                        <span className="px-2 py-0.5 rounded-md bg-black/60 text-white font-mono text-[9px] font-bold backdrop-blur-md uppercase tracking-wider">
                          {work.tag}
                        </span>
                      </div>
                    )}

                    {/* Centered Red Play Badge */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Title & Subtitle */}
                  <div className="px-1.5 pb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-red-600 font-bold block mb-0.5">
                      {work.client}
                    </span>
                    <h3 className="font-heading font-black text-sm sm:text-base text-slate-950 uppercase tracking-tight group-hover:text-red-600 transition-colors line-clamp-2">
                      {work.title}
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 group-hover:text-slate-600 transition-colors block mt-2">
                      {work.subtext || 'CLICK TO PLAY PRODUCTION VIDEO'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Back Button */}
            <div className="text-center pt-6">
              <button
                onClick={handleBackToCategory}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to {currentCategoryData.title} Sub-Categories</span>
              </button>
            </div>

            {/* Bottom Next Level Collaboration Box */}
            <div className="w-full bg-[#f8f9fa] rounded-[28px] p-6 sm:p-10 border border-slate-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-6 mt-16">
              <div className="space-y-1.5 text-center sm:text-left">
                <h2 className="text-2xl sm:text-4xl font-heading font-black italic uppercase tracking-tight text-slate-950">
                  NEXT LEVEL?
                </h2>
                <p className="text-sm text-slate-600 font-normal">
                  Let's collaborate and bring your brand story to life.
                </p>
              </div>
              <button
                onClick={onOpenProposal}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-slate-950 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-red-600 transition-all shadow-md shrink-0 hover:scale-105 cursor-pointer"
              >
                <span>Start A Project</span>
                <ArrowUpRight className="w-4 h-4" />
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
         

          <h3 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black tracking-tight text-white uppercase leading-tight">
            Ready to create your brand's next benchmark?
          </h3>
          
          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Consolidate your web architecture, cinema brand films, and performance marketing under one accountable squad.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenProposal}
              className="px-9 py-4 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold text-sm tracking-wide shadow-xl  transition-all hover:scale-105 cursor-pointer uppercase"
            >
              Get Free Strategy Proposal
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
