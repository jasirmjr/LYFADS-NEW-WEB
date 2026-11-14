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
  RefreshCw
} from 'lucide-react';

export default function CostEstimator({ onOpenProposal }) {
  // Web Type
  const [webType, setWebType] = useState('react-site'); // none, landing-page, react-site, shopify
  // Video quantity
  const [videoCount, setVideoCount] = useState(8); // 0, 4, 8, 16
  // Ad Channels
  const [adChannels, setAdChannels] = useState('both'); // none, meta, google, both
  // Add-ons
  const [includeSeo, setIncludeSeo] = useState(true);
  const [include3D, setInclude3D] = useState(false);

  // Dynamic calculation
  const calculation = useMemo(() => {
    // 1. One-time Tech Build
    let oneTimeLow = 0;
    let oneTimeHigh = 0;

    if (webType === 'landing-page') {
      oneTimeLow = 25000;
      oneTimeHigh = 35000;
    } else if (webType === 'react-site') {
      oneTimeLow = 55000;
      oneTimeHigh = 85000;
    } else if (webType === 'shopify') {
      oneTimeLow = 65000;
      oneTimeHigh = 95000;
    }

    if (include3D) {
      oneTimeLow += 25000;
      oneTimeHigh += 40000;
    }

    // 2. Monthly Creative & Media Retainer
    let monthlyLow = 0;
    let monthlyHigh = 0;

    // Videos
    if (videoCount === 4) {
      monthlyLow += 25000;
      monthlyHigh += 35000;
    } else if (videoCount === 8) {
      monthlyLow += 45000;
      monthlyHigh += 60000;
    } else if (videoCount === 16) {
      monthlyLow += 75000;
      monthlyHigh += 105000;
    }

    // Ads
    if (adChannels === 'meta' || adChannels === 'google') {
      monthlyLow += 30000;
      monthlyHigh += 40000;
    } else if (adChannels === 'both') {
      monthlyLow += 50000;
      monthlyHigh += 65000;
    }

    // SEO
    if (includeSeo) {
      monthlyLow += 25000;
      monthlyHigh += 35000;
    }

    // All-in-one unified discount (bundle discount ~15%)
    if (webType !== 'none' && videoCount > 0 && adChannels !== 'none') {
      monthlyLow = Math.round((monthlyLow * 0.85) / 1000) * 1000;
      monthlyHigh = Math.round((monthlyHigh * 0.85) / 1000) * 1000;
    }

    return {
      oneTimeLow,
      oneTimeHigh,
      monthlyLow,
      monthlyHigh
    };
  }, [webType, videoCount, adChannels, includeSeo, include3D]);

  const handleApply = () => {
    if (onOpenProposal) {
      onOpenProposal();
    }
  };

  return (
    <div className="bg-obsidian-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-brand-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Title Header */}
      <div className="max-w-3xl mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20 mb-3">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive Investment Calculator</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Website & Ad Budget Estimator
        </h3>
        <p className="text-sm text-zinc-400 mt-1">
          Customize your required tech stack, video volume, and ad channels to see an instant, transparent ballpark.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. Website / Tech Architecture */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5 text-brand-400" />
              <span>1. Website & Tech Architecture</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: 'Existing Site', sub: 'No web build' },
                { id: 'landing-page', label: 'Landing Page', sub: 'CRO 1-Page Funnel' },
                { id: 'react-site', label: 'React Web App', sub: '5-10 Pages Bespoke' },
                { id: 'shopify', label: 'Shopify Store', sub: '1-Click Checkout' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setWebType(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    webType === item.id 
                      ? 'bg-brand-600/20 border-brand-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Monthly Ad Videos & Reels */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center gap-1.5">
              <Film className="w-3.5 h-3.5 text-amber-400" />
              <span>2. Monthly Video Reels & UGC Creatives</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { count: 0, label: '0 Videos', sub: 'Client provides' },
                { count: 4, label: '4 Videos', sub: '1 / week' },
                { count: 8, label: '8 Videos', sub: '2 / week' },
                { count: 16, label: '16 Videos', sub: 'Full Studio Batch' }
              ].map(item => (
                <button
                  key={item.count}
                  type="button"
                  onClick={() => setVideoCount(item.count)}
                  className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                    videoCount === item.count 
                      ? 'bg-amber-500/20 border-amber-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Paid Ads Channels */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>3. Paid Advertising Management</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'none', label: 'None', sub: 'Organic only' },
                { id: 'meta', label: 'Meta Ads', sub: 'FB & Instagram' },
                { id: 'google', label: 'Google Ads', sub: 'Search & PMax' },
                { id: 'both', label: 'Both Channels', sub: 'Full Synergy' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAdChannels(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    adChannels === item.id 
                      ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-sm' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <p className="text-xs font-bold text-white">{item.label}</p>
                  <p className="text-[10px] text-zinc-400 mt-0.5">{item.sub}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Strategic Add-ons */}
          <div>
            <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block mb-2.5">
              4. Strategic Add-ons
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIncludeSeo(!includeSeo)}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  includeSeo 
                    ? 'bg-brand-600/15 border-brand-500 text-white' 
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-white">Technical & Local SEO</p>
                  <p className="text-[10px] text-zinc-400">Google 3-Pack & organic ranking</p>
                </div>
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                  includeSeo ? 'bg-brand-500 text-white' : 'border border-zinc-700'
                }`}>
                  {includeSeo && <Check className="w-3 h-3" />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setInclude3D(!include3D)}
                className={`p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                  include3D 
                    ? 'bg-amber-500/15 border-amber-500 text-white' 
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <div>
                  <p className="text-xs font-bold text-white">3D Renders / CGI Stunt</p>
                  <p className="text-[10px] text-zinc-400">Photoreal product or FOOH reel</p>
                </div>
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-xs ${
                  include3D ? 'bg-amber-500 text-white' : 'border border-zinc-700'
                }`}>
                  {include3D && <Check className="w-3 h-3" />}
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* Right Output Panel (5 cols) */}
        <div className="lg:col-span-5 bg-zinc-950/90 border border-zinc-800 rounded-2xl p-6 lg:p-7 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
            <span className="text-xs font-mono font-bold text-zinc-400 uppercase">
              Live Ballpark Summary
            </span>
            <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              All-In-One Rate
            </span>
          </div>

          {/* One-Time Tech Build Estimate */}
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">One-Time Tech & Production Setup</span>
            <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {calculation.oneTimeLow > 0 ? (
                <>
                  ₹{calculation.oneTimeLow.toLocaleString('en-IN')} - ₹{calculation.oneTimeHigh.toLocaleString('en-IN')}
                </>
              ) : (
                <span className="text-zinc-500 text-xl font-bold">₹0 (Using Existing Web)</span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400">
              Includes code ownership, QA speed testing, analytics, and 30-day warranty.
            </p>
          </div>

          {/* Monthly Growth Retainer Estimate */}
          <div className="space-y-1 pt-4 border-t border-zinc-800/80">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400 font-medium">Monthly Unified Retainer</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-brand-400">
                15% Bundle Savings
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-black text-brand-400 tracking-tight">
              {calculation.monthlyLow > 0 ? (
                <>
                  ₹{calculation.monthlyLow.toLocaleString('en-IN')} - ₹{calculation.monthlyHigh.toLocaleString('en-IN')}
                  <span className="text-xs text-zinc-400 font-normal ml-1">/ month</span>
                </>
              ) : (
                <span className="text-zinc-500 text-xl font-bold">₹0 / mo</span>
              )}
            </div>
            <p className="text-[11px] text-zinc-400">
              Covers creative video shoots, media buying, weekly sprints, and live reporting.
            </p>
          </div>

          {/* Key Inclusions checklist */}
          <div className="space-y-2 pt-2 text-xs text-zinc-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Zero agency markups on your Google/Meta ad spend</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full copyright and 100% source code / RAW file ownership</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Dedicated Bengaluru squad with weekly live syncs</span>
            </div>
          </div>

          {/* CTA Button */}
          <button
            type="button"
            onClick={handleApply}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-600/30 transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Lock In This Ballpark with a Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[10px] text-center text-zinc-400">
            Final proposal is tailored to your exact industry, margins, and growth milestones.
          </p>

        </div>

      </div>

    </div>
  );
}
