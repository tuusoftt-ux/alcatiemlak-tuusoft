"use client";

import React, { useState } from "react";
import { X, Send } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function WhatsAppWidget() {
  const { data } = useContent();
  const [isOpen, setIsOpen] = useState(false);

  // Original official WhatsApp SVG Path (Strict Rule)
  const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );

  return (
    <div className="fixed bottom-20 md:bottom-6 right-5 z-40">
      {/* CHAT POPUP WINDOW */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                <WhatsAppIcon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-none">{data.business.name}</h4>
                <div className="flex items-center space-x-1.5 mt-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  <span className="text-[11px] text-emerald-100 font-medium">Çevrimiçi</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-slate-50 space-y-3">
            <div className="bg-white p-3.5 rounded-2xl rounded-tl-sm border border-slate-200 shadow-sm text-xs sm:text-sm text-slate-800 leading-relaxed">
              <p className="font-semibold text-emerald-700 mb-1">
                Merhaba! Size nasıl yardımcı olabiliriz?
              </p>
              <p>
                Başakşehir ve Kayaşehir bölgesindeki satılık-kiralık daireler ve arsa yatırımlarınız için bize WhatsApp&apos;tan dilediğiniz an yazabilirsiniz. 🏠
              </p>
              <span className="text-[10px] text-slate-400 block text-right mt-1.5">Şimdi</span>
            </div>
          </div>

          {/* Action CTA Button */}
          <div className="p-3 bg-white border-t border-slate-100">
            <a
              href={`https://wa.me/${data.business.whatsapp}?text=${encodeURIComponent(data.business.whatsapp_message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-2 active:scale-98"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp&apos;ta Yaz</span>
              <Send className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        </div>
      )}

      {/* FLOATING TRIGGER BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white focus:outline-none"
        aria-label="WhatsApp Sohbetini Aç"
      >
        {isOpen ? (
          <X className="w-7 h-7" />
        ) : (
          <WhatsAppIcon className="w-7 h-7" />
        )}
      </button>
    </div>
  );
}
