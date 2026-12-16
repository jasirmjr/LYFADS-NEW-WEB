import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Film, TrendingUp } from 'lucide-react';

export default function AboutPage({ onOpenProposal }) {
  useEffect(() => {
    document.title = 'About Us | LYF ADS — Web Development, Video Production & Ads in Bengaluru';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Founded in 2018 in Madiwala, Bengaluru, LYF ADS is a full-service web development, 4K video production, 3D CGI, and Meta & Google performance marketing agency serving brands across India and global markets.'
      );
    }
  }, []);

  const coreServices = [
    {
      icon: Code2,
      title: 'Web & E-Commerce Solutions',
      desc: 'Sub-second React, Next.js, and Shopify 2.0 storefronts built in-house for Core Web Vitals, 1-click UPI checkout, and CRM integration.'
    },
    {
      icon: Film,
      title: '4K Video & 3D CGI Production',
      desc: 'In-house Sony FX3 cinema crew, direct-response scriptwriters, and Unreal Engine 5 / Blender artists producing brand films and high-CTR reels.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Ads & Local SEO',
      desc: 'Meta Advantage+, Google Search STAG, Performance Max, and Google 3-Pack local SEO backed by server-side CAPI and GA4 attribution.'
    }
  ];

  const whyChooseReasons = [
    {
      num: '01',
      title: 'One Accountable In-House Squad',
      desc: 'Engineers, scriptwriters, cinematographers, and media buyers work under one roof in Bengaluru—eliminating slow multi-agency handoffs.'
    },
    {
      num: '02',
      title: 'Sub-1.2s Web & Landing Speed',
      desc: 'Every website and campaign landing page is custom-engineered for Core Web Vitals so your paid Meta and Google ad clicks convert faster.'
    },
    {
      num: '03',
      title: '48-Hour Creative Iteration',
      desc: 'When a winning ad hook emerges, our studio scripts, shoots, and launches fresh UGC and reel variations within 48 hours instead of 3 weeks.'
    },
    {
      num: '04',
      title: 'Bengaluru Studio, Global Delivery',
      desc: 'Founded in Madiwala, Bengaluru in 2018, our single in-house studio delivers custom websites, cinema shoots, and ad campaigns for brands across India and global markets.'
    },
    {
      num: '05',
      title: 'Full-Funnel Server Attribution',
      desc: 'We configure Meta Conversions API (CAPI), Google Tag Manager, and GA4 revenue tracking so every rupee of ad spend is transparent.'
    },
    {
      num: '06',
      title: '100% Client IP & Code Ownership',
      desc: 'Zero vendor lock-in: you retain complete ownership of GitHub repositories, Figma design systems, ad accounts, and RAW 4K camera footage.'
    }
  ];

  const experienceMetrics = [
    { value: '150+', label: 'Projects Delivered' },
    
    { value: '100%', label: 'In-House Execution' }
  ];

  const aeoFaqs = [
    {
      q: 'What does LYF ADS do under one roof?',
      a: 'LYF ADS unites full-stack web development (React, Next.js, Shopify), 4K cinema video & 3D CGI production, and Meta/Google performance marketing in one in-house team.'
    },
    {
      q: 'Where is LYF ADS located and who do you serve?',
      a: 'Founded in 2018 in Madiwala, Bengaluru, LYF ADS operates from its Bengaluru studio, partnering with D2C, real estate, healthcare, hospitality, and B2B SaaS brands across India and worldwide.'
    },
    {
      q: 'Why choose LYF ADS over separate agencies?',
      a: 'Keeping developers, filmmakers, and media buyers in one room aligns ad creatives directly with landing page UX, shortens turnaround to 48 hours, and guarantees 100% client ownership.'
    }
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: aeoFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  return (
    <main className="pt-20 bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Full-Width Light Split Photo Hero (Reference Top Section) */}
      <section className="relative w-full min-h-[460px] lg:min-h-[520px] flex items-center overflow-hidden bg-slate-100 border-b border-slate-200/70">
        {/* Background Studio Team Photo on Right */}
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
          alt="LYF ADS in-house web engineering, video production, and marketing team in Bengaluru"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Clean Left-to-Right White Fade for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/88 to-white/20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full">
          <div className="max-w-xl space-y-5">
            <h1 className="text-3xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight leading-[1.12]">
              Websites, Video & Ads{' '}
              <span className="block text-red-600">Built for Your Business</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Founded in 2018 in Madiwala, Bengaluru, LYF ADS unites full-stack React & Shopify engineers, 4K cinema filmmakers, and Meta & Google performance marketers to serve ambitious brands across India and global markets.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-colors"
              >
                <span>Explore Work</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => onOpenProposal?.()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white/90 hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-300 hover:border-slate-900 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. White Band: Centered 3-Card Core Services (Reference "Our Services") */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Our Core Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {coreServices.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200/90 p-7 sm:p-8 text-center shadow-sm hover:shadow-lg hover:border-red-200 transition-all duration-300 flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-red-600/25">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-colors"
            >
              <span>See All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Soft Gray Band: 3x2 Numbered "Why Choose Us" Grid (Reference Section 3) */}
      <section className="py-16 sm:py-20 bg-[#F1F5F9] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-14">
          
            <h2 className="text-3xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {whyChooseReasons.map((reason) => (
              <article key={reason.num} className="flex items-start gap-3.5">
                <div className="flex items-center gap-2 pt-1.5 shrink-0">
                  <span className="text-xs font-mono font-bold text-red-600">
                    {reason.num}
                  </span>
                  <span className="w-7 h-px bg-slate-300 block" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900 leading-snug">
                    {reason.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {reason.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. White Band: Circular Experience Badge + Stacked Metrics (Reference Section 4) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20">
            {/* Overlapping Circular Experience Graphic */}
            <div className="relative flex items-center justify-center shrink-0">
              {/* Accent Red Circle Behind Top-Left */}
              <div className="absolute -top-3 -left-4 w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-red-600 to-rose-600 opacity-95" />

              {/* Decorative Dots on Top-Right */}
              <div className="absolute -top-2 -right-5 w-7 h-7 rounded-full bg-red-600" />
              <div className="absolute top-10 -right-8 w-4 h-4 rounded-full bg-red-500" />

              {/* Main White Experience Circle */}
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-white shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] border border-slate-100 flex flex-col items-center justify-center text-center p-6">
                <span className="text-6xl sm:text-7xl font-heading font-black text-red-600 leading-none tracking-tight">
                  8+
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 mt-2 leading-tight">
                  Years
                  <span className="block">Of Experience</span>
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-1">
                  Since 2018 • Bengaluru
                </span>
              </div>
            </div>

            {/* Right Stacked Key Stats */}
            <div className="space-y-7 text-center md:text-left">
              {experienceMetrics.map((metric, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-3xl sm:text-4xl font-heading font-black text-red-600 leading-none">
                    {metric.value}
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-800">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Concise AEO Direct-Answer Strip */}
      <section className="py-14 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 space-y-1">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-red-600 block">
              Quick Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-900">
              About LYF ADS at a Glance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aeoFaqs.map((item, idx) => (
              <article
                key={idx}
                className="bg-white rounded-xl border border-slate-200/80 p-6 space-y-2 shadow-sm"
              >
                <h3 className="text-sm font-heading font-bold text-slate-900">
                  {item.q}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.a}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
