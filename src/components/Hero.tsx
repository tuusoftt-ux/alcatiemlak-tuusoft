"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, ArrowRight, CheckCircle2, Shield, Star, MapPin } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Hero() {
  const { data } = useContent();
  const [inquiryType, setInquiryType] = useState<"satilik" | "kiralik" | "degerleme">("satilik");
  const [rooms, setRooms] = useState("3+1");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Merhaba ALÇATI EMLAK, ${inquiryType.toUpperCase()} seçeneğinde (${rooms}) gayrimenkul arayışım için detaylı bilgi almak istiyorum.`
    );
    window.open(`https://wa.me/${data.business.whatsapp}?text=${message}`, "_blank");
  };

  return (
    <section
      id="anasayfa"
      className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden py-16 md:py-20 lg:py-24 border-b border-slate-800"
    >
      {/* Background Decorative Gradients */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[32rem] h-[32rem] bg-indigo-600 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT COLUMN: Main Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Slogan pill tag */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold tracking-wide">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>{data.hero.badge_text}</span>
            </div>

            {/* SINGLE H1 HEADING FOR SEO */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {data.hero.title_main}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">
                {data.hero.title_highlight}
              </span>
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {data.hero.subtitle}
            </p>

            {/* DIRECT ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={`tel:${data.business.phone_raw}`}
                className="inline-flex items-center justify-center space-x-2.5 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3.5 rounded-xl font-bold text-base shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 transition-all active:scale-95"
              >
                <Phone className="w-5 h-5" />
                <span>{data.business.phone}</span>
              </a>

              <a
                href={`https://wa.me/${data.business.whatsapp}?text=${encodeURIComponent(data.business.whatsapp_message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2.5 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold text-base shadow-lg shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all active:scale-95"
              >
                <span>WhatsApp İle Ulaşın</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#portfoy"
                className="inline-flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-5 py-3.5 rounded-xl font-semibold text-sm border border-slate-700 transition-colors"
              >
                <span>İlanları İncele</span>
              </a>
            </div>

            {/* Trust Badges List */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Ücretsiz Ekspertiz</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Resmi Emlak Sözleşmesi</span>
              </div>
              <div className="flex items-center space-x-2 col-span-2 sm:col-span-1">
                <Star className="w-4 h-4 text-amber-400 shrink-0 fill-amber-400" />
                <span>4.5/5.0 Google Referansı</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Real Showcase Card & Quick Consultation Widget */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/90 rounded-2xl border border-slate-700 p-5 sm:p-6 shadow-2xl backdrop-blur-xl relative">
              {/* Top Card Header with Real Local Photo */}
              <div className="relative h-48 sm:h-52 rounded-xl overflow-hidden mb-5 border border-slate-700 group">
                <Image
                  src="/images/google/photo-1.jpg"
                  alt="ALÇATI EMLAK Başakşehir Ofis ve Hizmet Binası"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
                  <div>
                    <span className="text-xs font-semibold bg-blue-600 px-2.5 py-1 rounded-md">
                      Bölge Uzmanı
                    </span>
                    <h2 className="text-sm font-bold mt-1 text-white">
                      Kayabaşı & Kayaşehir Portföyü
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-950/80 px-2 py-1 rounded border border-emerald-500/30">
                      Aktif İlanlar
                    </span>
                  </div>
                </div>
              </div>

              {/* QUICK INQUIRY WIDGET FORM */}
              <form onSubmit={handleQuickSearch} className="space-y-3.5">
                <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Hızlı Gayrimenkul Talebi Gönderin
                </div>

                {/* Tabs */}
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-900 rounded-lg border border-slate-700 text-xs">
                  <button
                    type="button"
                    onClick={() => setInquiryType("satilik")}
                    className={`py-1.5 rounded font-medium transition-colors ${
                      inquiryType === "satilik"
                        ? "bg-blue-600 text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Satılık Daire
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryType("kiralik")}
                    className={`py-1.5 rounded font-medium transition-colors ${
                      inquiryType === "kiralik"
                        ? "bg-blue-600 text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Kiralık Mülk
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryType("degerleme")}
                    className={`py-1.5 rounded font-medium transition-colors ${
                      inquiryType === "degerleme"
                        ? "bg-blue-600 text-white shadow"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Değerleme
                  </button>
                </div>

                {/* Rooms selection */}
                <div className="grid grid-cols-4 gap-1.5 text-xs">
                  {["1+1", "2+1", "3+1", "4+1 & Üzeri"].map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setRooms(item)}
                      className={`py-2 px-1 rounded-lg border text-center font-medium transition-all ${
                        rooms === item
                          ? "bg-blue-500/20 border-blue-400 text-blue-200"
                          : "bg-slate-900/60 border-slate-700 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer active:scale-98"
                >
                  <span>Uygun Portföyleri WhatsApp'tan İsteyin</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* HIGH CONTRAST STATS ROW */}
        <div className="mt-14 pt-8 border-t border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {data.hero.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
