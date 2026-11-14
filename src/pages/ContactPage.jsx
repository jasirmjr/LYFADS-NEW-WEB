import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Send
} from 'lucide-react';
import { submitLead } from '../lib/supabaseClient';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    service: 'All-In-One Unified Growth',
    budget: '₹75k - ₹1.5L / mo',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Calendly / Cal.com placeholder states
  const [selectedDay, setSelectedDay] = useState('Tomorrow');
  const [selectedSlot, setSelectedSlot] = useState('11:30 AM');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const availableSlots = ['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM'];
  const availableDays = ['Today', 'Tomorrow', 'In 2 Days', 'Next Monday'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitLead({
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        budget: formData.budget,
        notes: formData.message,
        source: 'contact_page'
      });
    } catch (err) {
      console.warn('Lead submit notice', err);
    } finally {
      setSubmitting(false);
      setFormSubmitted(true);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await submitLead({
        name: 'Calendar Booking Prospect',
        phone: '+91 98860 12345',
        email: 'strategy-booking@lyfads.com',
        service: '30-Min Strategy Call',
        timeline: `${selectedDay} @ ${selectedSlot}`,
        source: 'cal_scheduler'
      });
    } catch (e) {}
    setBookingConfirmed(true);
  };

  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-20 border-b border-zinc-800 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-brand-600/15 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-bold border border-brand-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Koramangala 4th Block Hub</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6">
            Let's Talk About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-brand-500 to-indigo-400">
              Scaling Your Brand.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            Drop into our Koramangala creative studio for freshly brewed filter coffee, or schedule a 30-minute discovery call with our strategy leads.
          </p>
        </div>
      </section>

      {/* Main Grid: Form (7 cols) + NAP / Cal.com (5 cols) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column (7 cols): Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/40 p-8 sm:p-10">
            <div className="pb-6 border-b border-slate-100 mb-6">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Send a Direct Project Inquiry
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                We respond within 2 hours during Bengaluru business hours.
              </p>
            </div>

            {formSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Message Received!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. A senior growth director from our Koramangala office will contact you via WhatsApp and Email.
                </p>
                <div className="pt-4">
                  <a
                    href="https://wa.me/919886012345?text=Hi%20LYF%20ADS,%20I%20just%20sent%20an%20inquiry%20via%20your%20website."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-bold text-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Fast-Track on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Verma"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Company / Brand Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Living / Botanics"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98860 12345"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Service or Pillar Needed</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                    >
                      <option>All-In-One Unified Growth (Web + Video + Ads)</option>
                      <option>Custom Web & React Development</option>
                      <option>Shopify E-Commerce Store</option>
                      <option>Commercial Video Production</option>
                      <option>Meta & Google Performance Ads</option>
                      <option>Technical & Local SEO</option>
                      <option>3D CGI & Generative AI</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-700 block mb-1">Estimated Monthly Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500"
                    >
                      <option>₹35,000 - ₹75,000 / mo</option>
                      <option>₹75,000 - ₹1,50,000 / mo (Popular)</option>
                      <option>₹1,50,000 - ₹3,00,000 / mo</option>
                      <option>₹3,00,000+ / mo (Enterprise Squad)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Project Details or Current Obstacles</label>
                  <textarea
                    rows="3"
                    placeholder="Tell us about your target launch timeline, current CAC, or website bottlenecks..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-brand-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Right Column (5 cols): NAP & Booking Embed */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Interactive Cal.com/Calendly Scheduler Widget */}
            <div className="bg-obsidian-900 text-white rounded-3xl p-7 border border-zinc-800 shadow-xl space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                <span className="text-xs font-mono font-bold text-brand-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Direct Video Discovery Call
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400">
                  30 Mins • Free
                </span>
              </div>

              {bookingConfirmed ? (
                <div className="py-6 text-center space-y-2">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    ✓
                  </div>
                  <h4 className="text-sm font-bold text-white">Call Scheduled!</h4>
                  <p className="text-xs text-zinc-300">
                    Confirmed for <strong className="text-white">{selectedDay} at {selectedSlot}</strong>. Google Meet link will arrive on your WhatsApp/Email.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                      1. Select Day:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {availableDays.map(d => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setSelectedDay(d)}
                          className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                            selectedDay === d
                              ? 'bg-brand-600 border-brand-500 text-white font-bold'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-2">
                      2. Select Time (IST):
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {availableSlots.map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSelectedSlot(s)}
                          className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer ${
                            selectedSlot === s
                              ? 'bg-brand-600 border-brand-500 text-white font-bold'
                              : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleBooking}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Confirm Strategy Call ({selectedDay} @ {selectedSlot})</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Official NAP Details Card */}
            <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-5">
              <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Bengaluru Office (Official NAP)
              </h3>

              <div className="space-y-4 text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block font-bold text-sm">LYF ADS Headquarters</strong>
                    <span>4th Floor, 80 Feet Road, Koramangala 4th Block,</span>
                    <span className="block">Bengaluru, Karnataka 560034, India</span>
                    <span className="text-[11px] text-slate-500 block mt-1">
                      Secondary hubs: Kochi & Chennai
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">Office Line & WhatsApp</span>
                    <a href="tel:+919886012345" className="font-bold text-slate-900 hover:text-brand-600">
                      +91 98860 12345
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">Client Inquiries</span>
                    <a href="mailto:hello@lyfads.com" className="font-bold text-slate-900 hover:text-brand-600">
                      hello@lyfads.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Interactive Map Visual */}
              <div className="mt-4 aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
                <iframe
                  title="LYF ADS Bengaluru Location Map"
                  className="w-full h-full border-0 grayscale opacity-90 hover:grayscale-0 transition-all duration-300"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15553.766348421867!2d77.6200!3d12.9345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae144e59000001%3A0x6b84a0d922bb!2sKoramangala%204th%20Block%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1699999999999"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
