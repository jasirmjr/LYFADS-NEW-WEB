import React, { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { whatsAppUrl, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../../lib/leads';

export default function FloatingActions() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <aside aria-label="Quick contact actions" className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Mini notification pill */}
      {isOpen && (
        <div className="pointer-events-auto bg-obsidian-900 border border-zinc-700/80 text-white rounded-2xl p-3 shadow-2xl max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 flex items-start gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 mt-1 shrink-0 animate-ping"></div>
          <div className="text-xs">
            <p className="font-semibold text-zinc-100">Need a quick strategy estimate?</p>
            <p className="text-zinc-400 text-[11px] mt-0.5">
              WhatsApp our Bengaluru team directly. Avg response time: &lt; 15 mins.
            </p>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-zinc-400 hover:text-white p-1 -mr-1 -mt-1 cursor-pointer"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Buttons */}
      <div className="pointer-events-auto flex items-center gap-2">
        {/* Quick Call Button */}
        <a
          href={`tel:+${WHATSAPP_NUMBER}`}
          className="w-12 h-12 rounded-full bg-obsidian-900 border border-zinc-700 text-white flex items-center justify-center shadow-lg hover:bg-zinc-800 hover:scale-105 active:scale-95 transition-all duration-200 group"
          title={`Direct Call LYF ADS Bengaluru: ${WHATSAPP_DISPLAY}`}
          aria-label="Call our Bengaluru office"
        >
          <Phone className="w-5 h-5 text-emerald-400 group-hover:rotate-12 transition-transform" />
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href={whatsAppUrl("Hi LYF ADS team, I'm looking for a quote for my business (Website / Video / Ads).")}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-green-600 to-emerald-500 text-white flex items-center justify-center shadow-xl shadow-green-600/30 hover:shadow-green-600/50 hover:scale-105 active:scale-95 transition-all duration-200 group"
          title="Chat directly with LYF ADS on WhatsApp"
          aria-label="Chat with LYF ADS on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 text-white fill-white/20 group-hover:scale-110 transition-transform" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-obsidian-950 rounded-full"></span>
        </a>
      </div>

    </aside>
  );
}
