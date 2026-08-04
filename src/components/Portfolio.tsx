"use client";

import React, { useState } from "react";
import Image from "next/image";
import { MapPin, Maximize2, Layers, Check, Phone, ArrowUpRight } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Portfolio() {
  const { data } = useContent();
  const [activeFilter, setActiveFilter] = useState("Tümü");

  const categories = ["Tümü", "Satılık Daire", "Kiralık Daire", "Ticari & Rezidans"];

  const filteredPortfolio = data.portfolio.filter((item) => {
    if (activeFilter === "Tümü") return true;
    if (activeFilter === "Satılık Daire") return item.type.includes("Satılık Daire");
    if (activeFilter === "Kiralık Daire") return item.type.includes("Kiralık Daire");
    if (activeFilter === "Ticari & Rezidans") return item.type.includes("Ticari") || item.type.includes("Rezidans");
    return true;
  });

  return (
    <section id="portfoy" className="py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
              Güncel Portföyümüz
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Öne Çıkan Başakşehir & Kayaşehir İlanları
            </h2>
            <p className="text-slate-600 mt-2 text-base max-w-2xl">
              Bölgenin en prestijli sitelerinde, tapusu hazır, doğru fiyatlı satılık ve kiralık gayrimenkuller.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? "bg-blue-700 text-white shadow-md"
                    : "bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPortfolio.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group"
            >
              {/* Photo & Badge */}
              <div className="relative h-60 w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.image || "/images/google/photo-1.jpg"}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-lg">
                  {item.type}
                </div>
                <div className="absolute bottom-3 right-3 bg-blue-700/95 backdrop-blur-md text-white text-sm font-extrabold px-3.5 py-1.5 rounded-lg shadow-lg">
                  {item.price}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 mb-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{item.location}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  {/* Specs row */}
                  <div className="grid grid-cols-3 gap-2 py-3 my-3 border-y border-slate-100 text-center">
                    <div className="text-xs">
                      <div className="text-slate-400 text-[10px] uppercase font-bold">Oda</div>
                      <div className="font-bold text-slate-800 mt-0.5">{item.rooms}</div>
                    </div>
                    <div className="text-xs border-x border-slate-100">
                      <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center justify-center space-x-0.5">
                        <Maximize2 className="w-2.5 h-2.5" />
                        <span>Alan</span>
                      </div>
                      <div className="font-bold text-slate-800 mt-0.5">{item.area}</div>
                    </div>
                    <div className="text-xs">
                      <div className="text-slate-400 text-[10px] uppercase font-bold flex items-center justify-center space-x-0.5">
                        <Layers className="w-2.5 h-2.5" />
                        <span>Kat</span>
                      </div>
                      <div className="font-bold text-slate-800 mt-0.5">{item.floor}</div>
                    </div>
                  </div>

                  {/* Features tag */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center space-x-1 text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md"
                      >
                        <Check className="w-2.5 h-2.5 text-emerald-600" />
                        <span>{feat}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card CTAs */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={`https://wa.me/${data.business.whatsapp}?text=${encodeURIComponent(
                      `Merhaba ALÇATI EMLAK, "${item.title}" (${item.price}) başlıklı ilanınız için yerinde inceleme ve detaylı bilgi talep ediyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-3 rounded-xl text-xs font-bold transition-colors shadow-sm"
                  >
                    <span>Bilgi Al</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`tel:${data.business.phone_raw}`}
                    className="inline-flex items-center justify-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-white py-2.5 px-3 rounded-xl text-xs font-bold transition-colors shadow-sm"
                  >
                    <Phone className="w-3 h-3 text-blue-400" />
                    <span>Hemen Ara</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Portfolio Banner */}
        <div className="mt-14 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-xl font-bold text-white">
              Aradığınız Kriterlerde Bir Daire Bulamadınız mı?
            </h3>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Web sitemizde yer almayan özel portföyümüz ve yeni çıkacak fırsat daireler için bize hemen talebinizi iletin.
            </p>
          </div>
          <a
            href={`https://wa.me/${data.business.whatsapp}?text=${encodeURIComponent(
              "Merhaba ALÇATI EMLAK, aradığım özel kriterlerdeki gayrimenkul için portföyünüzü öğrenmek istiyorum."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold px-6 py-3.5 rounded-xl text-sm shadow-lg transition-all shrink-0 active:scale-95"
          >
            <span>Özel Portföy Talebi Gönder</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
