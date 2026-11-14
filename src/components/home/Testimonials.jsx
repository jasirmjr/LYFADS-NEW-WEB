import React, { useState } from 'react';
import { Star, Play, Quote, CheckCircle2, X } from 'lucide-react';

export default function Testimonials() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [currentVideoName, setCurrentVideoName] = useState('');

  const googleReviews = [
    {
      name: 'Ananya Raghavan',
      role: 'Co-Founder & CMO',
      company: 'Urban Botanics India',
      rating: 5,
      date: 'Google Review • 2 weeks ago',
      text: "Having web developers, scriptwriters, and media buyers under one roof changed everything for our D2C brand. When an ad worked, the team duplicated it into 4 variations within 48 hours. LYF ADS scaled our Meta ROAS to 3.8x while revamping our Shopify store to load under 1.2s.",
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Vikramaditya Hegde',
      role: 'Managing Director',
      company: 'Zenith Prime Living (North Bengaluru)',
      rating: 5,
      date: 'Google Review • 1 month ago',
      text: "The 4K lifestyle walkthrough film LYF ADS shot made our gated villa project look like an international resort. Combined with their landing page and Google PPC setup, we closed 8 luxury units worth ₹32 Crores in 90 days flat with zero broker dependency.",
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    {
      name: 'Dr. Srinivas Murthy',
      role: 'Chief Medical Director',
      company: 'Medispire Ortho & Spine Centres',
      rating: 5,
      date: 'Google Review • 3 months ago',
      text: "We were tired of paying 25% commissions to Practo. LYF ADS created humanized doctor explanation videos and ranked us #1 in Google Maps across Indiranagar, Whitefield, and Jayanagar. Our consultation bookings jumped to 520+ per month directly on WhatsApp.",
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80'
    }
  ];

  const videoTestimonials = [
    {
      name: 'Rohan Mehra',
      company: 'Apex Grand Enclave',
      thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
      duration: '1:45 min',
      highlight: 'How we sold out ₹40Cr inventory with 3D CGI & Meta Ads'
    },
    {
      name: 'Karthik Natarajan',
      company: 'CloudScale AI',
      thumbnail: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
      duration: '2:10 min',
      highlight: '140+ enterprise demo bookings per month via Next.js & Google'
    }
  ];

  const handleOpenVideo = (name) => {
    setCurrentVideoName(name);
    setVideoModalOpen(true);
  };

  return (
    <section className="py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>4.9 / 5.0 Rated on Google (140+ Reviews)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Trusted by Bengaluru's Founders & CMOs
          </h2>
          <p className="text-base text-slate-600">
            Hear directly from business leaders who consolidated their tech, video, and marketing under LYF ADS.
          </p>
        </div>

        {/* Google Reviews 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {googleReviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 p-7 shadow-lg shadow-slate-200/50 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-600 font-mono">{rev.date}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                  <p className="text-[11px] text-slate-500">{rev.role}, {rev.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Testimonials Mini-Strip */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900">Watch Founder Video Interviews</h3>
              <p className="text-xs text-slate-500">Unfiltered conversations about ROI, timelines, and scaling.</p>
            </div>
            <span className="text-xs font-bold text-brand-600 bg-brand-50 px-3 py-1 rounded-full self-start sm:self-auto">
              2 Video Deep Dives
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {videoTestimonials.map((v, i) => (
              <div
                key={i}
                onClick={() => handleOpenVideo(v.company)}
                className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer bg-slate-900 shadow-md"
              >
                <img
                  src={v.thumbnail}
                  alt={v.company}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-90 transition-all duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center group-hover:scale-110 shadow-lg shadow-brand-600/50 transition-transform">
                    <Play className="w-5 h-5 fill-white ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-black/60 text-zinc-300 inline-block mb-1">
                    {v.duration}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-white line-clamp-1">{v.highlight}</p>
                  <p className="text-[11px] text-zinc-300">{v.name} • {v.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Video Testimonial Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <div className="bg-obsidian-900 border border-zinc-700 rounded-3xl w-full max-w-3xl overflow-hidden">
            <div className="p-4 flex items-center justify-between border-b border-zinc-800 text-white">
              <span className="text-sm font-bold">Client Interview: {currentVideoName}</span>
              <button 
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video bg-black flex items-center justify-center">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Client Testimonial"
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
