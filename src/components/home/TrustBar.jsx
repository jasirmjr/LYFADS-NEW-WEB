import React from 'react';
import { Star, ShieldCheck, Award, Sparkles } from 'lucide-react';

export default function TrustBar() {
  // Row 1 Logos (12 Brands) - Moves Right to Left
  const row1Logos = [
    {
      name: 'Razorpay',
      category: 'Fintech Payments',
      color: '#3395FF',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-blue-400">
          <path d="M13.976 2L4 13.085h5.512L7.382 22 20 9.176h-5.918L13.976 2z" />
        </svg>
      )
    },
    {
      name: 'Shopify',
      category: 'E-Commerce Tech',
      color: '#95BF47',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-emerald-400">
          <path d="M19.5 7.5L16.2 3.8C16 3.5 15.6 3.4 15.3 3.5L13.5 4.1C13.2 3.4 12.6 3 11.9 3C11.6 3 10.3 3.4 9.8 4.6L7.9 5.2C7.5 5.3 7.3 5.7 7.4 6.1L8.7 13.9L4 15.1L8.8 21.6C9.1 22 9.6 22.1 10 21.8L19.4 14.7C19.7 14.5 19.8 14.1 19.8 13.8L19.5 7.5ZM12.2 5.1C12.3 5.4 12.4 5.9 12.3 6.3L10.3 6.9C10.6 5.8 11.2 5.3 12.2 5.1Z" />
        </svg>
      )
    },
    {
      name: 'CRED',
      category: 'Fintech Unicorn',
      color: '#FFFFFF',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-zinc-100">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <path d="M8 8h8v4a4 4 0 0 1-4 4H8V8z" />
        </svg>
      )
    },
    {
      name: 'Swiggy',
      category: 'Quick Commerce',
      color: '#FC8019',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-orange-400">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      )
    },
    {
      name: 'Urban Company',
      category: 'On-Demand D2C',
      color: '#FFFFFF',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-zinc-200">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 10v4a3 3 0 0 0 6 0v-4" />
        </svg>
      )
    },
    {
      name: 'Freshworks',
      category: 'Enterprise SaaS',
      color: '#FF6B00',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-amber-400">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 6v12M6 12h12" stroke="#09090B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      name: 'PhonePe',
      category: 'Payments & UPI',
      color: '#6739B7',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-purple-400">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.5h-2v-2H9v-2h2v-2H9V8.5h4a2.5 2.5 0 0 1 0 5h-1z" />
        </svg>
      )
    },
    {
      name: 'Cult.fit',
      category: 'Health & Fitness',
      color: '#FF3278',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-rose-400">
          <path d="M12 2L4 7v6c0 5.55 3.84 10.74 8 12 4.16-1.26 8-6.45 8-12V7l-8-5zm-1 14h2v2h-2v-2zm0-8h2v6h-2V8z" />
        </svg>
      )
    },
    {
      name: 'Tata Digital',
      category: 'Enterprise Group',
      color: '#0085CA',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-blue-300">
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <path d="M7 9h10M12 9v7" />
        </svg>
      )
    },
    {
      name: 'Sobha Developers',
      category: 'Luxury Real Estate',
      color: '#E0A96D',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-amber-300">
          <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z" />
        </svg>
      )
    },
    {
      name: 'Zenith Living',
      category: 'Premium Villas',
      color: '#38BDF8',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-cyan-400">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      )
    },
    {
      name: 'Urban Botanics',
      category: 'Organic Skincare D2C',
      color: '#10B981',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-emerald-400">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.75A14.47 14.47 0 0 0 3 13.5c0 1.5.5 2.5 1 3.5C5 13 8 10 17 8z" />
        </svg>
      )
    }
  ];

  // Row 2 Logos (12 Brands) - Moves Left to Right
  const row2Logos = [
    {
      name: 'Zepto',
      category: '10-Min Delivery D2C',
      color: '#7B2CBF',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-purple-400">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      )
    },
    {
      name: 'Shiprocket',
      category: 'Logistics & Courier',
      color: '#00B4D8',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-sky-400">
          <path d="M12 2.5s-4 4.5-4 9.5a4 4 0 0 0 8 0c0-5-4-9.5-4-9.5zm-5 13.5l-3 2v3l3-1 2-4zm10 0l-2 4 3 1v-3l-1-2z" />
        </svg>
      )
    },
    {
      name: 'Zerodha',
      category: 'Fintech Investing',
      color: '#0052CC',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-blue-400">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      )
    },
    {
      name: 'Zoho',
      category: 'Cloud SaaS Suite',
      color: '#E42528',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-red-400">
          <rect x="3" y="3" width="8" height="8" rx="2" />
          <rect x="13" y="3" width="8" height="8" rx="2" fill="#3B82F6" />
          <rect x="3" y="13" width="8" height="8" rx="2" fill="#10B981" />
          <rect x="13" y="13" width="8" height="8" rx="2" fill="#F59E0B" />
        </svg>
      )
    },
    {
      name: 'Licious',
      category: 'Direct-to-Consumer',
      color: '#E53935',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-rose-500">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      )
    },
    {
      name: 'Dunzo',
      category: 'Instant Delivery',
      color: '#00D26A',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-green-400">
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
      )
    },
    {
      name: 'Myntra',
      category: 'Fashion Retail',
      color: '#FF3F6C',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-pink-500">
          <path d="M4 18l4-12 4 8 4-8 4 12h-3l-2.5-8-2.5 5-2.5-5-2.5 8z" />
        </svg>
      )
    },
    {
      name: 'Godrej Properties',
      category: 'Real Estate Developer',
      color: '#B76E79',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-rose-300">
          <path d="M3 21h18M6 18V7l6-4 6 4v11M9 10h2M13 10h2M9 14h2M13 14h2" />
        </svg>
      )
    },
    {
      name: 'Medispire',
      category: 'Ortho & Spine Network',
      color: '#06D6A0',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-teal-400">
          <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z" />
        </svg>
      )
    },
    {
      name: 'CloudScale AI',
      category: 'Enterprise Infrastructure',
      color: '#6366F1',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-indigo-400">
          <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" />
        </svg>
      )
    },
    {
      name: 'Prestige Group',
      category: 'Commercial & Retail',
      color: '#F4A261',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current stroke-2 text-amber-400">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
    },
    {
      name: 'Harvest Greens',
      category: 'Hydroponic Farm-to-Fork',
      color: '#80ED99',
      svg: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-emerald-300">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.93c-3.96-.48-7-3.86-7-7.93 0-.62.08-1.22.21-1.8l5.79 5.79v1.94c0 .55.45 1 1 1zm5.91-4.04c-.16-.36-.45-.66-.82-.85L15 12.5V11c0-.55-.45-1-1-1h-2V8h2c.55 0 1-.45 1-1V5.5c2.61 1.25 4.5 3.73 4.91 6.89z" />
        </svg>
      )
    }
  ];

  // Seamless duplication for infinite marquee looping
  const duplicatedRow1 = [...row1Logos, ...row1Logos];
  const duplicatedRow2 = [...row2Logos, ...row2Logos];

  return (
    <section className="bg-obsidian-950 border-b border-zinc-800/80 py-10 relative overflow-hidden">
      
      {/* Top 4 Proof Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-8 border-b border-zinc-800/80">
          
          {/* Google 4.9 Star Rating */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-black shrink-0">
              4.9★
            </div>
            <div>
              <div className="flex items-center gap-1 text-amber-400 text-xs">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
                <span className="text-white font-bold ml-1">4.9 / 5.0</span>
              </div>
              <p className="text-[11px] text-zinc-400">140+ Verified Google Reviews (Bengaluru)</p>
            </div>
          </div>

          {/* Meta Partner */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-brand-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Meta Business Partner</p>
              <p className="text-[11px] text-zinc-400">Certified Paid Social & CAPI Trackers</p>
            </div>
          </div>

          {/* Google Partner */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Official Google Partner</p>
              <p className="text-[11px] text-zinc-400">Search STAG & Performance Max Tier</p>
            </div>
          </div>

          {/* 8+ Years / Founded 2018 */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-xs shrink-0">
              2018
            </div>
            <div>
              <p className="text-xs font-bold text-white">8+ Years in Business</p>
              <p className="text-[11px] text-zinc-400">Founded in Bengaluru, India</p>
            </div>
          </div>

        </div>

        {/* Section Heading for Logos */}
        <div className="text-center pt-2">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400">
            Trusted by 150+ Leading Brands, Startups & Real Estate Developers
          </p>
        </div>
      </div>

      {/* CONTINUOUS MOVING LOGO CAROUSELS CONTAINER */}
      <div className="relative w-full overflow-hidden space-y-4">
        
        {/* Left & Right Gradient Fade Edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-obsidian-950 via-obsidian-950/80 to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-36 bg-gradient-to-l from-obsidian-950 via-obsidian-950/80 to-transparent z-10"></div>

        {/* ROW 1: Right to Left Animation */}
        <div className="flex overflow-hidden select-none py-1">
          <div className="animate-marquee-left flex items-center gap-4 sm:gap-6">
            {duplicatedRow1.map((logo, index) => (
              <div
                key={`row1-${index}`}
                className="px-5 py-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-brand-500/50 hover:bg-zinc-800/70 flex items-center gap-3 shrink-0 transition-all duration-200 group cursor-default shadow-sm"
              >
                <div className="p-1.5 rounded-xl bg-zinc-950/80 border border-zinc-800 group-hover:scale-110 transition-transform">
                  {logo.svg}
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-zinc-100 group-hover:text-white transition-colors block leading-tight">
                    {logo.name}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-medium block">
                    {logo.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ROW 2: Left to Right Animation */}
        <div className="flex overflow-hidden select-none py-1">
          <div className="animate-marquee-right flex items-center gap-4 sm:gap-6">
            {duplicatedRow2.map((logo, index) => (
              <div
                key={`row2-${index}`}
                className="px-5 py-3 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-emerald-500/50 hover:bg-zinc-800/70 flex items-center gap-3 shrink-0 transition-all duration-200 group cursor-default shadow-sm"
              >
                <div className="p-1.5 rounded-xl bg-zinc-950/80 border border-zinc-800 group-hover:scale-110 transition-transform">
                  {logo.svg}
                </div>
                <div>
                  <span className="text-xs sm:text-sm font-bold text-zinc-100 group-hover:text-white transition-colors block leading-tight">
                    {logo.name}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-medium block">
                    {logo.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
