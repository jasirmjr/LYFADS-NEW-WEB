import React, { useState, useEffect } from 'react';
import { 
  X, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  Phone, 
  Mail, 
  Building, 
  User, 
  Calendar,
  MessageCircle,
  HelpCircle,
  Clock
} from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { submitLead } from '../../lib/supabaseClient';

export default function ProposalModal({ isOpen, onClose, initialPillar = null, initialService = null }) {
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([]);
  const [budget, setBudget] = useState('₹75,000 - ₹1,50,000 / mo');
  const [timeline, setTimeline] = useState('Within 2 to 4 Weeks');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedServices([initialService]);
    } else if (initialPillar) {
      const match = servicesData.filter(s => s.pillar.toLowerCase() === initialPillar.toLowerCase()).map(s => s.slug);
      setSelectedServices(match);
    }
  }, [initialService, initialPillar, isOpen]);

  // Reset or lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const toggleService = (slug) => {
    if (selectedServices.includes(slug)) {
      setSelectedServices(selectedServices.filter(s => s !== slug));
    } else {
      setSelectedServices([...selectedServices, slug]);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const readableServices = selectedServices.length > 0 
        ? selectedServices.map(s => servicesData.find(d => d.slug === s)?.title || s).join(', ')
        : 'All-In-One Unified Scope';

      await submitLead({
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        email: formData.email,
        service: readableServices,
        budget: budget,
        timeline: timeline,
        notes: formData.notes,
        source: 'proposal_modal'
      });
    } catch (err) {
      console.warn('Lead submission fallback notice', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  const resetModal = () => {
    setStep(1);
    setIsSubmitted(false);
    setSelectedServices([]);
    onClose();
  };

  const budgetOptions = [
    { label: '₹10,000 - ₹35,000', desc: 'Graphic design retainer, SMM basic, or single video package' },
    { label: '₹35,000 - ₹75,000', desc: 'Starter growth, influencer seeding sprint, or landing page build' },
    { label: '₹75,000 - ₹1,50,000', desc: 'Most popular: Unified Web + Ad Shoots + Influencers + Paid Ads' },
    { label: '₹1,50,000 - ₹3,00,000', desc: 'Advanced SaaS / E-Com, brand identity system, or multi-creator sprint' },
    { label: '₹3,00,000+ / mo', desc: 'Full event experience branding, cinema brand films, or enterprise scale' }
  ];

  const timelineOptions = [
    'Immediately (Within 7 Days)',
    'Within 2 to 4 Weeks',
    'Next Quarter (Planning Phase)',
    'Just Estimating Budget'
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-obsidian-900 border border-zinc-700/80 rounded-3xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Bar */}
        <div className="px-6 py-5 border-b border-zinc-800 flex items-center justify-between bg-obsidian-950/80">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center font-bold text-white text-sm">
              L
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Free Project Proposal & Strategy Call</span>
                <span className="hidden sm:inline px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  Bengaluru Hub
                </span>
              </h3>
              <p className="text-xs text-zinc-400">
                LYF ADS In-House Squad • Zero obligation • Response in &lt; 2 hrs
              </p>
            </div>
          </div>
          <button
            onClick={resetModal}
            className="w-8 h-8 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar (if not submitted) */}
        {!isSubmitted && (
          <div className="px-6 pt-4 pb-2 bg-obsidian-900/50 border-b border-zinc-800/50 flex items-center justify-between text-xs font-semibold">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-brand-400' : 'text-zinc-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 1 ? 'bg-brand-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>1</span>
              <span>Services</span>
            </div>
            <div className="w-8 h-0.5 bg-zinc-800"></div>
            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-brand-400' : 'text-zinc-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 2 ? 'bg-brand-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>2</span>
              <span>Budget & Timeline</span>
            </div>
            <div className="w-8 h-0.5 bg-zinc-800"></div>
            <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-brand-400' : 'text-zinc-500'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${step >= 3 ? 'bg-brand-500 text-white' : 'bg-zinc-800 text-zinc-400'}`}>3</span>
              <span>Contact Details</span>
            </div>
          </div>
        )}

        {/* Body Content */}
        <div className="p-6">
          {isSubmitted ? (
            /* Confirmation Screen */
            <div className="text-center py-6 space-y-5 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-2xl font-black text-white">Proposal Request Received!</h3>
                <p className="text-sm text-zinc-300 max-w-md mx-auto">
                  Thank you, <span className="text-white font-semibold">{formData.name}</span>! Our strategy director is reviewing your brand scope and will contact you via WhatsApp & Email within 2 hours.
                </p>
              </div>

              {/* Summary box */}
              <div className="bg-zinc-950/70 p-4 rounded-2xl border border-zinc-800 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between text-zinc-400">
                  <span>Selected Scope:</span>
                  <span className="text-white font-medium text-right">
                    {selectedServices.length > 0 
                      ? selectedServices.map(s => servicesData.find(d => d.slug === s)?.title || s).slice(0, 2).join(', ') + (selectedServices.length > 2 ? ` +${selectedServices.length - 2} more` : '')
                      : 'All-In-One Unified Scope'}
                  </span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Budget Tier:</span>
                  <span className="text-white font-medium">{budget}</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Timeline:</span>
                  <span className="text-white font-medium">{timeline}</span>
                </div>
              </div>

              {/* Fast-Track WhatsApp CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/919886012345?text=Hi%20LYF%20ADS,%20I%20just%20submitted%20a%20proposal%20for%20${encodeURIComponent(formData.company || formData.name)}.%20Looking%20forward%20to%20connecting.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-sm shadow-lg shadow-green-600/30 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Fast-Track on WhatsApp</span>
                </a>
                <button
                  onClick={resetModal}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-sm transition-colors cursor-pointer"
                >
                  Done & Close
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            /* STEP 1: Select Pillars & Services */
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-lg font-bold text-white">What does your brand need?</h4>
                  <p className="text-xs text-zinc-400">Select one or multiple services across our 3 pillars.</p>
                </div>
                <span className="text-xs text-zinc-400 font-mono">
                  {selectedServices.length} Selected
                </span>
              </div>

              {/* Grid of services */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                {servicesData.map((service) => {
                  const isSelected = selectedServices.includes(service.slug);
                  return (
                    <button
                      key={service.slug}
                      type="button"
                      onClick={() => toggleService(service.slug)}
                      className={`p-3 rounded-xl border text-left transition-all duration-150 flex items-start gap-3 cursor-pointer ${
                        isSelected 
                          ? 'bg-brand-600/15 border-brand-500 shadow-md shadow-brand-500/10' 
                          : 'bg-zinc-950/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-md mt-0.5 flex items-center justify-center shrink-0 text-xs font-bold transition-colors ${
                        isSelected ? 'bg-brand-500 text-white' : 'border border-zinc-700 text-transparent'
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400">
                            {service.pillar}
                          </span>
                          <p className="text-xs font-bold text-white truncate">{service.title}</p>
                        </div>
                        <p className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                          {service.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quick Select All / Reset */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedServices(servicesData.map(s => s.slug))}
                  className="text-xs text-brand-400 hover:text-brand-300 font-medium cursor-pointer"
                >
                  Select All 3 Pillars (Full-Stack Partner)
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={selectedServices.length === 0}
                  className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    selectedServices.length > 0 
                      ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-600/25' 
                      : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  }`}
                >
                  <span>Continue to Budget</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : step === 2 ? (
            /* STEP 2: Budget & Timeline */
            <div className="space-y-5">
              <div>
                <h4 className="text-lg font-bold text-white">Estimated Monthly Investment & Timeline</h4>
                <p className="text-xs text-zinc-400">Helps us allocate the right senior squad and creative resources.</p>
              </div>

              {/* Budget options */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                  Target Monthly Investment (Excluding Media Ad Spend)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {budgetOptions.map(opt => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setBudget(opt.label)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        budget === opt.label 
                          ? 'bg-brand-600/15 border-brand-500 shadow-sm' 
                          : 'bg-zinc-950/50 border-zinc-800 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{opt.label}</span>
                        {budget === opt.label && <Check className="w-4 h-4 text-brand-400" />}
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-1">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline options */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                  Desired Kickoff Timeline
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timelineOptions.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeline(t)}
                      className={`p-2.5 rounded-xl border text-center text-xs font-medium transition-all cursor-pointer ${
                        timeline === t 
                          ? 'bg-brand-600/15 border-brand-500 text-white font-bold' 
                          : 'bg-zinc-950/50 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Services</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-600/25 transition-all cursor-pointer"
                >
                  <span>Continue to Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* STEP 3: Contact Info */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h4 className="text-lg font-bold text-white">Where should we send your custom proposal?</h4>
                <p className="text-xs text-zinc-400">We keep your details strictly confidential. No spam ever.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300 flex items-center gap-1">
                    <User className="w-3 h-3 text-brand-400" /> Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Vikram Sharma"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300 flex items-center gap-1">
                    <Building className="w-3 h-3 text-brand-400" /> Company or Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Acme Tech / Botanics"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-emerald-400" /> Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98860 12345"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-300 flex items-center gap-1">
                    <Mail className="w-3 h-3 text-blue-400" /> Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="vikram@company.com"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-300">
                  Project Notes or Current Challenges (Optional)
                </label>
                <textarea
                  rows="2"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Tell us about your current CAC, website hurdles, or growth targets..."
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500 resize-none"
                ></textarea>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-400 hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-brand-600 via-blue-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-lg shadow-brand-600/30 transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Generating Proposal...</span>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Submit Proposal Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
