import React, { useState, useEffect } from 'react';
import { useParams, useLocation, Link, Navigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Code2,
  Film,
  TrendingUp
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { submitLead } from '../lib/leads';

const PILLAR_IMAGES = {
  Build: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
  Create: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1400&q=80',
  Grow: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80'
};

export default function ServiceDetailPage({ onOpenProposal, forcedSlug }) {
  const { slug } = useParams();
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState(0);
  const [quickForm, setQuickForm] = useState({ name: '', phone: '' });
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const [quickSubmitting, setQuickSubmitting] = useState(false);

  const effectiveSlug =
    forcedSlug || slug || location.pathname.replace(/^\/services\//, '').replace(/^\//, '');

  const service = servicesData.find((s) => s.slug === effectiveSlug);

  useEffect(() => {
    if (service) {
      document.title = `${service.title} in Bengaluru | LYF ADS`;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          `${service.shortDesc} Executed in-house by LYF ADS in Madiwala, Bengaluru.`
        );
      }
    }
  }, [service]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const heroImage = PILLAR_IMAGES[service.pillar] || PILLAR_IMAGES.Build;
  const PillarIcon =
    service.pillar === 'Build' ? Code2 : service.pillar === 'Create' ? Film : TrendingUp;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.pillarTag,
    description: service.overview,
    provider: {
      '@type': 'ProfessionalService',
      name: 'LYF ADS',
      telephone: '+91-91877-06099',
      email: 'infolyfads@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Madiwala, Bengaluru',
        addressRegion: 'Karnataka',
        addressCountry: 'IN'
      }
    },
    areaServed: ['Bengaluru', 'Karnataka', 'India']
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  const handleQuickLead = async (e) => {
    e.preventDefault();
    setQuickSubmitting(true);
    try {
      await submitLead({
        name: quickForm.name,
        phone: quickForm.phone,
        service: service.title,
        source: `service_page_${service.slug}`
      });
    } catch (err) {
      console.warn('Service inquiry notice', err);
    } finally {
      setQuickSubmitting(false);
      setQuickSubmitted(true);
    }
  };

  return (
    <main className="pt-24 pb-20 bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Rounded Hero Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-4">
          <Link to="/" className="hover:text-slate-900 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/services" className="hover:text-slate-900 transition-colors">Services</Link>
          <span>/</span>
          <span className="text-red-600 font-bold">{service.pillar}</span>
          <span>/</span>
          <span className="text-slate-700 truncate">{service.title}</span>
        </nav>

        <div className="relative rounded-3xl overflow-hidden min-h-[340px] sm:min-h-[400px] flex items-center bg-obsidian-950 text-white shadow-xl">
          <img
            src={heroImage}
            alt={service.h1}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/75 to-slate-950/25" />

          <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-2xl space-y-4">
            

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight leading-[1.1]">
              {service.h1}
            </h1>

            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-xl">
              {service.tagline}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenProposal?.(service.pillar, service.slug)}
                className="px-6 py-3 rounded-full bg-white hover:bg-red-600 text-slate-950 hover:text-white font-bold text-xs sm:text-sm shadow-lg transition-colors cursor-pointer inline-flex items-center gap-2"
              >
                <span>Get Proposal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/919187706099?text=Hi%20LYF%20ADS,%20I'm%20interested%20in%20${encodeURIComponent(service.title)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-black/45 hover:bg-black/70 text-white border border-white/25 backdrop-blur-md font-bold text-xs sm:text-sm transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview & Key Facts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-950 tracking-tight">
              Overview
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {service.overview}
            </p>
            
          </div>

          
        </div>
      </section>

      {/* 3. What's Included (Photo Left + Deliverables List Right) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-950 tracking-tight">
              What&apos;s Included
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {service.inHouseTeamExecution.summary}
            </p>
            <div className="rounded-2xl overflow-hidden bg-slate-900 aspect-[4/3] shadow-md">
              <img
                src={heroImage}
                alt={`${service.title} deliverables by LYF ADS Bengaluru`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200/90 border-y border-slate-200/90">
            {service.deliverables.map((item, idx) => (
              <div key={idx} className="py-4 flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-full bg-slate-950 text-white flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-red-400" />
                </div>
                <p className="text-sm font-medium text-slate-900 leading-snug">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Essential FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-950 tracking-tight text-center">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {service.faqs.map((faq, fIdx) => {
              const isOpen = openFaq === fIdx;
              return (
                <div key={fIdx} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : fIdx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-red-600' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </main>
  );
}
