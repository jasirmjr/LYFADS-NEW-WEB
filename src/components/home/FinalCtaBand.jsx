import React, { useState } from 'react';
import { Sparkles, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { submitLead, whatsAppUrl, WHATSAPP_DISPLAY } from '../../lib/leads';

const QUICK_SERVICES = [
  'All-In-One Unified Growth (Web + Video + Ads)',
  'Bespoke React / Next.js Web Application',
  'Shopify 2.0 E-Commerce Storefront',
  'Commercial Video Production & UGC Reels',
  'Meta & Google Performance Ads Scaling',
  'Technical & Local SEO Domination',
];

export default function FinalCtaBand({ onOpenProposal }) {
  const [quickName, setQuickName] = useState('');
  const [quickContact, setQuickContact] = useState('');
  const [quickService, setQuickService] = useState(QUICK_SERVICES[0]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    const name = quickName.trim();
    const contact = quickContact.trim();
    if (!name || !contact || submitting) return;

    const isEmail = contact.includes('@');
    setSubmitting(true);
    try {
      // Opens WhatsApp synchronously (before any await) and emails the lead via the CMS Worker.
      await submitLead({
        name,
        phone: isEmail ? '' : contact,
        email: isEmail ? contact : '',
        service: quickService,
        notes: 'Callback requested from the quick enquiry form.',
        source: 'quick_enquiry',
      });
    } catch (err) {
      console.warn('Quick enquiry email failed; WhatsApp was opened as a fallback.', err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-obsidian-950 text-white relative overflow-hidden border-t border-zinc-800">
      
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-50"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-gradient-to-b from-zinc-900 to-obsidian-900 border border-zinc-700/80 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left 7 Columns: Headline & Value Proposition */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ready to Stop Managing 3 Different Vendors?</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                Let's grow your brand <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400">
                  under one roof.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed">
                Connect your website architecture, original video shoots, and performance advertising into a single high-velocity growth engine.
              </p>

              {/* In-House Squad Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-zinc-300 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Free Initial Technical & Ad Account Audit</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Direct Access to Senior Specialists in Bengaluru</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>No Lock-In Long Term Traps</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% Code & RAW Footage Ownership</span>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={onOpenProposal}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-600/30 transition-all duration-200 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Claim Your Free Strategy Call</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsAppUrl("Hi LYF ADS team, I'd like to discuss a unified growth plan for my business.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-sm text-green-400 bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Right 5 Columns: Fast-Inquiry Form */}
            <div className="lg:col-span-5 bg-obsidian-950/90 border border-zinc-700/80 rounded-2xl p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <h3 className="text-base font-bold text-white">Quick In-House Inquiry</h3>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold">
                  Fast Response
                </span>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-white">We're on it!</h4>
                  <p className="text-xs text-zinc-300">
                    A LYF ADS growth director will WhatsApp or call you within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-zinc-300 block mb-1">
                      Primary Goal
                    </label>
                    <select
                      value={quickService}
                      onChange={(e) => setQuickService(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-brand-500"
                    >
                      {QUICK_SERVICES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-zinc-300 block mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Vikram Sharma"
                      value={quickName}
                      onChange={(e) => setQuickName(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-zinc-300 block mb-1">
                      Your Phone, WhatsApp or Email *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="+91 98765 43210 or you@company.com"
                      value={quickContact}
                      onChange={(e) => setQuickContact(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-brand-600 hover:bg-brand-500 disabled:opacity-60 disabled:cursor-wait transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{submitting ? 'Sending…' : <>Request Callback in &lt; 2 Hours</>}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-[10px] text-center text-zinc-400">
                    Koramangala, Bengaluru HQ • Serving Bengaluru, Kochi & Chennai
                  </p>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
