import React, { useState, useEffect } from 'react';
import { X, ExternalLink, Share2, Clock } from 'lucide-react';

const youtubeVideos = [
  {
    id: 'GJIPRZnJ2hQ',
    title: 'The Minds Behind The Work E01 | Season 1 (Part 1) | LYF ADS',
    channel: 'LYF ADS',
    youtubeUrl: 'https://youtu.be/GJIPRZnJ2hQ?si=wWs-gwazFXwApCyQ',
    thumbnail: 'https://img.youtube.com/vi/GJIPRZnJ2hQ/maxresdefault.jpg',
    hqThumbnail: 'https://img.youtube.com/vi/GJIPRZnJ2hQ/hqdefault.jpg'
  },
  {
    id: 'OUK4OC0qqs0',
    title: 'The Minds Behind The Work E02 | Season 1 (Part 2) | LYF ADS',
    channel: 'LYF ADS',
    youtubeUrl: 'https://youtu.be/OUK4OC0qqs0?si=8qMeud-YX834ruDL',
    thumbnail: 'https://img.youtube.com/vi/OUK4OC0qqs0/maxresdefault.jpg',
    hqThumbnail: 'https://img.youtube.com/vi/OUK4OC0qqs0/hqdefault.jpg'
  },
  {
    id: 'jvqTzX_j3W0',
    title: 'Malabar Gold & Diamonds | Brand Film Production | LYF ADS',
    channel: 'LYF ADS',
    youtubeUrl: 'https://youtu.be/jvqTzX_j3W0?si=cADRVpwgruOmhf1r',
    thumbnail: 'https://img.youtube.com/vi/jvqTzX_j3W0/maxresdefault.jpg',
    hqThumbnail: 'https://img.youtube.com/vi/jvqTzX_j3W0/hqdefault.jpg'
  }
];

export default function YouTubeShowcase() {
  // Active expanded item index on hover (default 0 as in reference)
  const [activeIndex, setActiveIndex] = useState(0);

  // In-site modal playback state
  const [modalVideo, setModalVideo] = useState(null);

  // Copy toast state
  const [copiedId, setCopiedId] = useState(null);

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

  const handleShare = (e, video) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(video.youtubeUrl);
      setCopiedId(video.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center py-10 sm:py-14 bg-white text-slate-900 border-b border-slate-200/90 overflow-hidden relative">
      <div className="my-auto max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        
        {/* Section Header - Styled identically to Build. Create. Grow. */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-950 font-sans">
            Our YouTube Videos.
          </h2>
        </div>

        {/* 3-Video Accordion Container styled like YouTube Player Embed */}
        <div className="flex flex-col lg:flex-row gap-5 sm:gap-6 h-[54vh] min-h-[440px] max-h-[580px] w-full">
          {youtubeVideos.map((video, idx) => {
            const isExpanded = activeIndex === idx;

            return (
              <div
                key={video.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setModalVideo(video)}
                className={`relative rounded-[28px] sm:rounded-[32px] overflow-hidden cursor-pointer bg-black shadow-lg hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group select-none ${
                  isExpanded
                    ? 'lg:flex-[2.5] h-full ring-2 ring-red-600/70'
                    : 'lg:flex-[1] h-full opacity-90 hover:opacity-100'
                }`}
              >
                {/* Video Poster Thumbnail */}
                <img
                  src={video.thumbnail}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = video.hqThumbnail;
                  }}
                  alt={video.title}
                  className={`w-full h-full object-cover object-center transition-transform duration-700 ${
                    isExpanded ? 'scale-105' : 'scale-100 group-hover:scale-105'
                  }`}
                />

                {/* YouTube-Style Gradient Overlays (Top shadow for title, bottom shadow for controls) */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none" />

                {/* 1. TOP HEADER OVERLAY (Avatar + Video Title + Channel Name, exactly like YouTube Embed) */}
                <div className="absolute top-0 inset-x-0 p-4 sm:p-5 z-20 flex items-start gap-3 bg-gradient-to-b from-black/70 to-transparent">
                  {/* Channel Avatar */}
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-red-600 border border-white/30 flex items-center justify-center font-black italic text-white text-xs sm:text-sm shadow-md shrink-0">
                    L
                  </div>

                  {/* Title and Channel Name */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs sm:text-sm font-bold text-white leading-snug drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] line-clamp-2">
                      {video.title}
                    </h3>
                    <span className="text-[11px] font-medium text-zinc-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] block mt-0.5">
                      {video.channel}
                    </span>
                  </div>
                </div>

                {/* 2. CENTER YOUTUBE PLAY BUTTON (Official Red Rounded-Rectangle Shape) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className={`rounded-[16px] sm:rounded-[20px] bg-[#FF0000] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E60000] ${
                    isExpanded
                      ? 'w-[72px] h-[50px] sm:w-[84px] sm:h-[58px]'
                      : 'w-[56px] h-[38px] sm:w-[64px] sm:h-[44px]'
                  }`}>
                    {/* Official YouTube White Play Triangle */}
                    <svg
                      className={`fill-white ml-0.5 ${isExpanded ? 'w-6 h-6 sm:w-7 sm:h-7' : 'w-5 h-5'}`}
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* 3. BOTTOM OVERLAY CONTROLS (Share/Clock on left, "Watch on YouTube" on right) */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-20 flex items-center justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent">
                  {/* Left: Share & Watch Later Icons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => handleShare(e, video)}
                      className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-colors border border-white/10"
                      title={copiedId === video.id ? 'Copied Link!' : 'Share Video'}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md transition-colors border border-white/10"
                      title="Watch Later on YouTube"
                    >
                      <Clock className="w-3.5 h-3.5" />
                    </a>

                    {copiedId === video.id && (
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-black/80 px-2 py-0.5 rounded-md backdrop-blur-md animate-in fade-in">
                        Copied!
                      </span>
                    )}
                  </div>

                  {/* Right: Iconic "Watch on YouTube" Badge */}
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-black/75 hover:bg-black text-white text-xs font-semibold backdrop-blur-md border border-white/15 shadow-lg hover:scale-105 transition-all"
                    title="Watch directly on YouTube (Opens in new tab)"
                  >
                    <span className="text-[11px] text-zinc-200 font-medium">Watch on</span>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-3 text-[#FF0000] fill-current" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                      <span className="font-heading font-black text-xs text-white tracking-tight">YouTube</span>
                    </div>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Embedded High-Res YouTube Modal Player (Instant 1-Click Playback on Web) */}
      {modalVideo && (
        <div
          onClick={() => setModalVideo(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 text-white">
              <div>
                <span className="text-[10px] font-mono uppercase text-red-500 font-bold block">
                  LYF ADS • YOUTUBE PRODUCTION SHOWCASE
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white truncate">
                  {modalVideo.title}
                </h4>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={modalVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={() => setModalVideo(null)}
                  className="w-9 h-9 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded YouTube Player */}
            <div className="relative aspect-video bg-black w-full">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${modalVideo.id}?autoplay=1&rel=0&modestbranding=1`}
                title={modalVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-zinc-900/60 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
              <span>Produced by LYF ADS In-House Bengaluru Production Squad</span>
              <a
                href={modalVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 font-bold flex items-center gap-1"
              >
                <span>Direct YouTube Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
