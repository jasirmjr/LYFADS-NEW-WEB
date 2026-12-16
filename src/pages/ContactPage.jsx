import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Send,
  ArrowRight
} from 'lucide-react';
import { submitLead } from '../lib/leads';

export default function ContactPage() {
  useEffect(() => {
    document.title = 'Contact Us | LYF ADS — Web Development, Video & Ads in Bengaluru';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Contact LYF ADS in Bengaluru for custom React & Shopify websites, 4K commercial video production, and Meta & Google performance ads. Fast response within 2 business hours.'
      );
    }
  }, []);

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitLead({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: 'Contact Page Inquiry',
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

  return (
    <main className="pt-20 bg-white text-slate-900">
      {/* 1. Full-Width Light Split Photo Hero (Same Design Style as About Page) */}
      <section className="relative w-full min-h-[460px] lg:min-h-[520px] flex items-center overflow-hidden bg-slate-100 border-b border-slate-200/70">
        {/* Background Studio Photo */}
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80"
          alt="LYF ADS creative and digital engineering studio in Bengaluru"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Clean Left-to-Right White Fade for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/88 to-white/20" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10 w-full">
          <div className="max-w-xl space-y-5">
            <h1 className="text-3xl sm:text-5xl font-heading font-black text-slate-900 tracking-tight leading-[1.12]">
              Contact Our{' '}
              <span className="block text-red-600">Bengaluru Growth Team</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Ready to build a high-converting website, shoot 4K video ads, or scale Meta & Google campaigns? Connect with our Madiwala, Bengaluru studio—we respond within 2 business hours.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-red-600/20 transition-colors"
              >
                <span>Send a Message</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/919187706099?text=Hi%20LYF%20ADS,%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-white/90 hover:bg-slate-900 text-slate-800 hover:text-white border border-slate-300 hover:border-slate-900 font-bold text-xs sm:text-sm transition-colors"
              >
                <span>WhatsApp Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Get In Touch (Left) + Soft Tinted Form Card (Right) */}
      <section id="contact-form" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (5 Cols): Get In Touch + 2x2 Contact Grid + Socials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-3xl font-heading font-black text-slate-950 tracking-tight">
                Get In <span className="text-red-600">Touch</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                Reach out directly by phone, email, or WhatsApp, or drop a message using the form and our strategy team in Bengaluru will get back to you promptly.
              </p>
            </div>

            {/* 2x2 Contact Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <a
                href="tel:+919187706099"
                className="flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-lg bg-red-600 group-hover:bg-red-700 text-white shadow-sm shadow-red-600/20 flex items-center justify-center shrink-0 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-heading font-bold text-slate-900 block">
                    Phone
                  </span>
                  <span className="text-xs text-slate-500 group-hover:text-red-600 transition-colors block truncate">
                    +91 91877 06099
                  </span>
                </div>
              </a>

              <a
                href="mailto:infolyfads@gmail.com"
                className="flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-lg bg-red-600 group-hover:bg-red-700 text-white shadow-sm shadow-red-600/20 flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-heading font-bold text-slate-900 block">
                    Email
                  </span>
                  <span className="text-xs text-slate-500 group-hover:text-red-600 transition-colors block truncate">
                    infolyfads@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-red-600 text-white shadow-sm shadow-red-600/20 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-heading font-bold text-slate-900 block">
                    Address
                  </span>
                  <span className="text-xs text-slate-500 leading-snug block">
                    Madiwala, Bengaluru, Karnataka 560068
                  </span>
                </div>
              </div>

              <a
                href="https://wa.me/919187706099?text=Hi%20LYF%20ADS,%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-lg bg-red-600 group-hover:bg-red-700 text-white shadow-sm shadow-red-600/20 flex items-center justify-center shrink-0 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-sm font-heading font-bold text-slate-900 block">
                    WhatsApp
                  </span>
                  <span className="text-xs text-slate-500 group-hover:text-red-600 transition-colors block truncate">
                    +91 91877 06099
                  </span>
                </div>
              </a>
            </div>

            {/* Social Media Strip */}
            <div className="pt-6 border-t border-red-100 flex items-center gap-5">
              <span className="text-xs font-heading font-bold text-slate-900">
                Social Media
              </span>
              <div className="flex items-center gap-2.5 text-red-600">
                <a
                  href="https://www.instagram.com/lyfads/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LYF ADS Instagram"
                  className="p-2 rounded-lg bg-red-50 border border-red-100 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                >
                  <svg className="w-4 h-4 fill-none stroke-current stroke-[2]" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@lyfads"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LYF ADS YouTube"
                  className="p-2 rounded-lg bg-red-50 border border-red-100 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/company/lyfads/posts/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LYF ADS LinkedIn"
                  className="p-2 rounded-lg bg-red-50 border border-red-100 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column (7 Cols): Soft Red-Tinted Inquiry Form Box */}
          <div className="lg:col-span-7 bg-red-50/70 rounded-2xl border border-red-100 p-7 sm:p-9">
            {formSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-heading font-black text-slate-950">
                  Message Received!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our Bengaluru team will contact you shortly via WhatsApp and Email.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="https://wa.me/919187706099?text=Hi%20LYF%20ADS,%20I%20just%20submitted%20an%20inquiry%20on%20your%20website."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold text-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Fast-Track on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ email: '', name: '', phone: '', message: '' });
                    }}
                    className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows="5"
                    required
                    placeholder="Message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-red-500 resize-none"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-red-600/25 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <span>{submitting ? 'Sending...' : 'Submit Message'}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 3. Full-Width Map Card (Reference Bottom Section) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="w-full h-[320px] sm:h-[380px] rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
          <iframe
            title="LYF ADS Bengaluru Studio Location Map"
            className="w-full h-full border-0"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15554.783496843734!2d77.612!3d12.9225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae14f8f5b8f1ad%3A0x6b84a0d922bb!2sMadiwala%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1699999999999"
            loading="lazy"
          />
        </div>
      </section>
    </main>
  );
}
