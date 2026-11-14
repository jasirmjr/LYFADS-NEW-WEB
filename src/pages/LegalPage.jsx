import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle2 } from 'lucide-react';

export default function LegalPage() {
  return (
    <div className="pt-28 pb-24 bg-[#F8FAFC]">
      
      {/* Header */}
      <section className="bg-obsidian-950 text-white py-16 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-brand-400 text-xs font-bold border border-blue-500/20 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Legal, SLAs & Privacy Standards</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Privacy Policy & Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2">
            Last Updated: November 2026 • LYF ADS (Bengaluru, India)
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm space-y-10 text-slate-700 text-sm leading-relaxed">
          
          {/* Key Guarantee Box */}
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
            <h3 className="text-base font-bold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              100% Intellectual Property Ownership Policy
            </h3>
            <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
              Unlike legacy agencies that hold domain registrations, ad accounts, or website code hostage, LYF ADS guarantees that upon settlement of agreed project invoices, 100% of the custom source code, GitHub repositories, Figma design systems, RAW 4K camera footage, and Meta/Google ad accounts belong permanently to your business.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Data Privacy & Confidentiality</h2>
            <p>
              LYF ADS respects the proprietary nature of your commercial metrics. All client ad accounts, customer acquisition data, CRM webhooks, and internal business strategies are protected under binding Non-Disclosure Agreements (NDA). We never sell, lease, or share client customer lists with third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Ad Spend & Billing Transparency</h2>
            <p>
              Media budgets spent on Meta (Facebook & Instagram), Google Ads, or YouTube are billed directly by the advertising platforms to the client's corporate credit cards or payment profiles. LYF ADS does not charge markup percentages on direct media spend unless explicitly defined under a performance-share agreement.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Service-Level Agreements (SLAs)</h2>
            <p>
              For retainer clients, LYF ADS commits to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 text-xs sm:text-sm">
              <li>Critical website bugs or checkout failures addressed within 2 hours.</li>
              <li>Creative batch refreshes deployed within agreed 14 to 30 day sprints.</li>
              <li>Dedicated WhatsApp/Slack communication channel with 4-hour standard response time.</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. Jurisdiction & Governing Law</h2>
            <p>
              Any agreements or disputes arising from engagements with LYF ADS shall be governed by and construed in accordance with the laws of India, under the exclusive jurisdiction of the competent courts in Bengaluru, Karnataka.
            </p>
          </div>

          <div className="pt-6 border-t border-slate-200 text-xs text-slate-500">
            For legal inquiries or NDA requests, contact: <a href="mailto:hello@lyfads.com" className="text-brand-600 font-bold hover:underline">hello@lyfads.com</a>
          </div>

        </div>
      </section>

    </div>
  );
}
