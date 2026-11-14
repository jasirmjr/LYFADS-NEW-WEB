import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'Why does combining video production, web development, and ads under one roof drastically improve ROAS?',
      a: 'Modern ad algorithms on Meta and Google rank ads based on click-through rates, video watch time, and post-click bounce rates. When your scriptwriters, videographers, developers, and media buyers sit in the same room, every video hook matches the landing page headline, and pages load in under 1.2 seconds. When ad fatigue hits, fresh creative variants are tested within 48 hours instead of waiting 3 weeks for an external vendor.'
    },
    {
      q: 'Can we hire LYF ADS just for a website build or a video shoot, without monthly ad management?',
      a: 'Yes, absolutely. While 75% of our clients work with us on all-in-one growth retainers, we frequently execute standalone custom React / Next.js web projects, Shopify storefronts, commercial brand films, or 3D CGI product renders on fixed-scope deliverables.'
    },
    {
      q: 'What is the minimum recommended media ad budget to work with LYF ADS?',
      a: 'For performance ad management (Meta or Google Ads), we recommend a minimum media budget of ₹50,000 to ₹1,00,000 per month paid directly to Google/Meta. This allows the algorithmic bidding systems to exit the learning phase quickly and gather statistically valid conversion data.'
    },
    {
      q: 'How fast can a new website or ad campaign go live?',
      a: 'A conversion-optimized landing page or focused ad campaign can go live in 7 to 14 days. Comprehensive 8-10 page custom React websites or Shopify storefronts typically launch within 3 to 4 weeks, including UX wireframing, copywriting, QA testing, and analytics integration.'
    },
    {
      q: 'Who owns the website source code and the RAW cinema footage?',
      a: 'You do—100%. Once project milestones are fulfilled, all Figma files, GitHub repositories, 4K camera footage, and DaVinci project files are completely transferred to your company with zero intellectual property lock-ins.'
    },
    {
      q: 'Do you work with businesses outside Bengaluru?',
      a: 'Yes. While our headquarters, filming studio, and tech lab are in Koramangala, Bengaluru, we actively manage campaigns and fly our video production crew for shoots across Kochi, Chennai, Hyderabad, Mumbai, and global clients in Dubai and North America.'
    }
  ];

  return (
    <section className="py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-brand-700 text-xs font-bold border border-blue-200">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Everything you need to know about partnering with Bengaluru's full-stack agency.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">
                    {faq.q}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isOpen ? 'bg-brand-600 text-white rotate-180' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
