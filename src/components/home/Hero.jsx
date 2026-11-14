import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';

export default function Hero({ onOpenProposal }) {
  // 4 uniform images representing Tech, Video Production, Creative Studio & Growth
  const heroImages = [
    {
      src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
      alt: 'Cinema Video Production Camera'
    },
    {
      src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      alt: 'Full-Stack Web Development and Code'
    },
    {
      src: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
      alt: 'Brand Content and Creative Studio'
    },
    {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      alt: 'Performance Marketing and Ad Analytics'
    }
  ];

  return (
    <section className="relative bg-white text-slate-900 pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden border-b border-slate-200">
      
      {/* Background Soft Ambient Light */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,rgba(37,99,235,0.06),rgba(255,255,255,0))] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Headline, Subheadline & Dual CTAs (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">

            {/* H1 Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1] font-sans">
              Websites, Video & Ads that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600">
                Grow Your Business.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-xl font-normal leading-relaxed mx-auto lg:mx-0">
              We build, create, and grow brands under one roof—combining full-stack web developers, scriptwriters, graphic designers, video producers, and performance marketers.
            </p>

            {/* Dual CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenProposal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-base text-white bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-600/25 hover:shadow-brand-600/40 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Get a Free Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/work"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl font-bold text-base text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 hover:border-slate-400 shadow-sm transition-all cursor-pointer"
              >
                <span>See Our Work</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>

          </div>

          {/* Right Column: 4 Image Options in a Uniform Pattern Model (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-lg lg:max-w-none mx-auto">
              {heroImages.map((image, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] sm:aspect-square rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 group bg-slate-100"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading={idx < 2 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-300"></div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
