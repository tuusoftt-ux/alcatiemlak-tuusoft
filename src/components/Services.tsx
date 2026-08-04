"use client";

import React from "react";
import {
  Home,
  KeyRound,
  Building2,
  TrendingUp,
  FileCheck,
  ShieldCheck,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Services() {
  const { data } = useContent();

  const iconMapping: Record<string, React.ReactNode> = {
    Home: <Home className="w-6 h-6 text-blue-600" />,
    KeyRound: <KeyRound className="w-6 h-6 text-emerald-600" />,
    Building2: <Building2 className="w-6 h-6 text-indigo-600" />,
    TrendingUp: <TrendingUp className="w-6 h-6 text-amber-600" />,
    FileCheck: <FileCheck className="w-6 h-6 text-cyan-600" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-purple-600" />,
  };

  return (
    <section id="hizmetler" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">
            Hizmet Alanlarımız
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
            Başakşehir&apos;de Kapsamlı Gayrimenkul Çözümleri
          </h2>
          <p className="text-slate-400 mt-3 text-base sm:text-lg">
            Satılık daire arayışından ticari yatırımlara, kira yönetiminden resmi ekspertize kadar tüm süreçlerde yanınızdayız.
          </p>
        </div>

        {/* 6 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.services.map((service) => (
            <div
              key={service.id}
              className="bg-slate-800/90 hover:bg-slate-800 rounded-2xl p-7 border border-slate-700/80 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1"
            >
              <div>
                {/* Icon header */}
                <div className="w-14 h-14 rounded-xl bg-slate-700/60 border border-slate-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {iconMapping[service.icon] || <Home className="w-6 h-6 text-blue-400" />}
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Feature bullets */}
                <div className="space-y-2 mb-6 border-t border-slate-700/60 pt-4">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <a
                href={`https://wa.me/${data.business.whatsapp}?text=${encodeURIComponent(
                  `Merhaba ALÇATI EMLAK, "${service.title}" hizmetiniz hakkında detaylı bilgi ve danışmanlık talep ediyorum.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 w-full py-2.5 px-4 rounded-xl bg-slate-700/80 hover:bg-blue-600 text-white text-xs font-bold transition-colors shadow-sm"
              >
                <span>Detaylı Bilgi & Danışmanlık</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
