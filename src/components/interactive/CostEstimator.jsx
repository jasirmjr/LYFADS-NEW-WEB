import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Code2, 
  Film, 
  TrendingUp, 
  ShieldCheck,
  RefreshCw,
  Users,
  Layers,
  Palette
} from 'lucide-react';

export default function CostEstimator({ onOpenProposal }) {
  // 1. Tech & Web Architecture
  const [webType, setWebType] = useState('standard-site'); // none, basic-site (30k), standard-site (1.2L), premium-app (2.5L)
  
  // 2. Video Production Tier
  const [videoTier, setVideoTier] = useState('standard'); // none, basic (32k), standard (1.02L), premium (5.03L)

  // 3. Social Media Management Tier
  const [smmTier, setSmmTier] = useState('standard'); // none, basic (15k), standard (25k), premium (40k)

  // 4. Paid Ads Management
  const [adChannels, setAdChannels] = useState('meta'); // none, meta (+30k), google (+30k), both (+50k)

  // 5. Add-ons
  const [influencerPlan, setInfluencerPlan] = useState('none'); // none, seeding (45k), growth (1.2L)
  const [includeBranding, setIncludeBranding] = useState(false); // +1.2L
  const [includeEventBranding, setIncludeEventBranding] = useState(false); // +2.5L
  const [includeGraphicDesign, setIncludeGraphicDesign] = useState(false); // +18,999

  // Dynamic calculation based on official rate cards
  const calculation = useMemo(() => {
    // A. One-Time Projects (Tech, Video, Brand Identity, Event Branding)
    let oneTime = 0;

    // Tech
    if (webType === 'basic-site') oneTime += 30000;
    else if (webType === 'standard-site') oneTime += 120000;
    else if (webType === 'premium-app') oneTime += 250000;

    // Video Production Packages
    if (videoTier === 'basic') oneTime += 32000;
    else if (videoTier === 'standard') oneTime += 102000;
    else if (videoTier === 'premium') oneTime += 503000;

    // Branding / Event Add-ons
    if (includeBranding) oneTime += 120000;
    if (includeEventBranding) oneTime += 250000;

    // Influencer Campaign Sprints (Per sprint)
    if (influencerPlan === 'seeding') oneTime += 45000;
    else if (influencerPlan === 'growth') oneTime += 120000;

    // B. Monthly Ongoing Retainers (Social Media, Graphic Design, Ads)
    let monthly = 0;

    // SMM
    if (smmTier === 'basic') monthly += 14999;
    else if (smmTier === 'standard') monthly += 24999;
    else if (smmTier === 'premium') monthly += 39999;

    // Graphic Design Retainer
    if (includeGraphicDesign) monthly += 18999;

    // Paid Ads Management
    if (adChannels === 'meta' || adChannels === 'google') monthly += 30000;
    else if (adChannels === 'both') monthly += 50000;

    // Consolidated bundle discount (~10-15% if bundling multiple services)
    let discount = 0;
    if (oneTime > 50000 && monthly > 30000) {
      discount = Math.round((monthly * 0.15) / 100) * 100;
    }

    return {
      oneTime,
      monthly: monthly - discount,
      discount
    };
  }, [webType, videoTier, smmTier, adChannels, influencerPlan, includeBranding, includeEventBranding, includeGraphicDesign]);

  const handleApply = () => {
    if (onOpenProposal) {
      onOpenProposal();
    }
  };

  return (
    <div className="bg-obsidian-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Title Header */}
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400 border border-red-500/20 mb-3">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive Rate Card Calculator</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Live Service Budget & Retainer Estimator
        </h3>
        <p className="text-sm text-zinc-400 mt-1">
          Select your required web tier, video volume, social media management, influencer campaigns, and ads to calculate your exact investment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Tech & Web Architecture */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5 text-brand-400" />
                1. Web & Tech Architecture
              </span>
              <span className="text-[11px] text-zinc-400">Official Tech Rate Card</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: 'No Web Build', price: '₹0', sub: 'Existing Site' },
                { id: 'basic-site', label: 'Basic Web', price: '₹30,000', sub: '1-5 Page Responsive' },
                { id: 'standard-site', label: 'Standard Web', price: '₹1,20,000', sub: 'Up to 15p + E-Com' },
                { id: 'premium-app', label: 'Premium App', price: '₹2,50,000', sub: 'Custom SaaS & APIs' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setWebType(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    webType === item.id 
                      ? 'bg-red-600/20 border-red-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[11px] font-mono text-red-400 mt-0.5">{item.price}</p>
                  <p className="text-[10px] text-zinc-400">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Video Production Packages */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-amber-400" />
                2. Video Production & Shoots
              </span>
              <span className="text-[11px] text-zinc-400">Official Video Rate Card</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: 'No Videos', price: '₹0', sub: 'Client provides' },
                { id: 'basic', label: 'Basic (8 Vids)', price: '₹32,000', sub: 'Presentation Vids' },
                { id: 'standard', label: 'Standard (14 Vids)', price: '₹1,02,000', sub: '12 Pres. + 2 Creative' },
                { id: 'premium', label: 'Premium (19 Vids)', price: '₹5,03,000', sub: '16 Pres. + 3 Cinema' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setVideoTier(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    videoTier === item.id 
                      ? 'bg-amber-500/20 border-amber-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[11px] font-mono text-amber-400 mt-0.5">{item.price}</p>
                  <p className="text-[10px] text-zinc-400">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Social Media Management Retainer */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                3. Social Media Management (Monthly)
              </span>
              <span className="text-[11px] text-zinc-400">Official SMM Rate Card</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: 'None', price: '₹0', sub: 'No monthly SMM' },
                { id: 'basic', label: 'Basic SMM', price: '₹14,999/mo', sub: '1 Platform • 12 Posts' },
                { id: 'standard', label: 'Standard SMM', price: '₹24,999/mo', sub: '2 Platforms • 16 Posts' },
                { id: 'premium', label: 'Premium SMM', price: '₹39,999/mo', sub: '4 Platforms + Influencer' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSmmTier(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    smmTier === item.id 
                      ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[11px] font-mono text-emerald-400 mt-0.5">{item.price}</p>
                  <p className="text-[10px] text-zinc-400">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Influencer Marketing Sprints */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-red-400" />
                4. Influencer Marketing Sprints
              </span>
              <span className="text-[11px] text-red-400 font-bold">New Capability</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { id: 'none', label: 'No Influencer Campaign', price: '₹0', sub: 'Organic & paid ads only' },
                { id: 'seeding', label: 'Starter Seeding Sprint', price: '₹45,000', sub: '10–12 Micro Creators + UGC' },
                { id: 'growth', label: 'Growth Collaboration', price: '₹1,20,000', sub: '25+ Creators + Whitelisted Ads' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setInfluencerPlan(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    influencerPlan === item.id 
                      ? 'bg-red-600/20 border-red-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[11px] font-mono text-red-400 mt-0.5">{item.price}</p>
                  <p className="text-[10px] text-zinc-400">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 5. Paid Ads Management */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                5. Paid Advertising Management (Meta & Google)
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: 'None', sub: 'No media buying' },
                { id: 'meta', label: 'Meta Ads', sub: '+₹30k/mo (FB & IG)' },
                { id: 'google', label: 'Google Ads', sub: '+₹30k/mo (Search & PMax)' },
                { id: 'both', label: 'Both Channels', sub: '+₹50k/mo (Full Funnel)' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAdChannels(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    adChannels === item.id 
                      ? 'bg-blue-600/20 border-blue-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 6. Strategic Specialized Add-ons */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5">
              6. Additional Specialized Add-ons
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setIncludeBranding(!includeBranding)}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  includeBranding 
                    ? 'bg-red-600/15 border-red-500 text-white' 
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-white">Brand Identity System</p>
                  <p className="text-[10px] text-red-400 font-mono">+₹1,20,000</p>
                  <p className="text-[10px] text-zinc-400">Logo, guidelines & stationery</p>
                </div>
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                  includeBranding ? 'bg-red-600 text-white' : 'border border-zinc-700'
                }`}>
                  {includeBranding && <Check className="w-3 h-3" />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIncludeEventBranding(!includeEventBranding)}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  includeEventBranding 
                    ? 'bg-red-600/15 border-red-500 text-white' 
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-white">Event Experience</p>
                  <p className="text-[10px] text-red-400 font-mono">+₹2,50,000</p>
                  <p className="text-[10px] text-zinc-400">Stage, LED graphics & 4K video</p>
                </div>
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                  includeEventBranding ? 'bg-red-600 text-white' : 'border border-zinc-700'
                }`}>
                  {includeEventBranding && <Check className="w-3 h-3" />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setIncludeGraphicDesign(!includeGraphicDesign)}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  includeGraphicDesign 
                    ? 'bg-red-600/15 border-red-500 text-white' 
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-white">Graphic Retainer</p>
                  <p className="text-[10px] text-red-400 font-mono">+₹18,999/mo</p>
                  <p className="text-[10px] text-zinc-400">Carousels, posters & pitch decks</p>
                </div>
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                  includeGraphicDesign ? 'bg-red-600 text-white' : 'border border-zinc-700'
                }`}>
                  {includeGraphicDesign && <Check className="w-3 h-3" />}
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* Right Summary Card (5 cols) */}
        <div className="lg:col-span-5 bg-zinc-950 rounded-2xl border border-zinc-800 p-6 sm:p-7 space-y-6 lg:sticky lg:top-28">
          
          <div className="border-b border-zinc-800 pb-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
              Estimated Investment Breakdown
            </span>
            <h4 className="text-lg font-bold text-white">Your Tailored Scope</h4>
          </div>

          {/* Breakdown Items */}
          <div className="space-y-4 text-xs">
            
            {/* One-Time Tech & Video Capital */}
            <div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-zinc-400 font-medium">One-Time Project Investment:</span>
                <span className="text-white font-mono font-bold text-sm">
                  ₹{calculation.oneTime.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Covers custom code architecture, studio video shoots, branding, and influencer sprints.
              </p>
            </div>

            {/* Monthly Retainer */}
            <div className="pt-3 border-t border-zinc-800">
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-zinc-400 font-medium">Monthly Retainer:</span>
                <span className="text-white font-mono font-bold text-sm">
                  ₹{calculation.monthly.toLocaleString('en-IN')}/mo
                </span>
              </div>
              <p className="text-[11px] text-zinc-400">
                Covers monthly social media management, continuous graphic design, and paid ads scaling.
              </p>
            </div>

            {/* Bundle Savings */}
            {calculation.discount > 0 && (
              <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Consolidated Bundle Discount: <strong>₹{calculation.discount.toLocaleString('en-IN')}/mo off</strong> applied!</span>
              </div>
            )}

          </div>

          {/* Total Highlight */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-red-600/15 via-rose-600/10 to-transparent border border-red-500/30">
            <span className="text-[10px] uppercase font-bold text-red-400 tracking-wider block">
              Combined Estimate
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                ₹{(calculation.oneTime + calculation.monthly).toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-zinc-400">Total first month</span>
            </div>
            <p className="text-[11px] text-zinc-400 mt-1">
              Includes full project kickoff + first month of active growth sprint.
            </p>
          </div>

          {/* CTA Action */}
          <div className="space-y-3 pt-2">
            <button
              onClick={handleApply}
              className="w-full py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Lock in This Scope with Free Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[10px] text-center text-zinc-400">
              No spam. Direct review by a Bengaluru Senior Strategist within 4 business hours.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}