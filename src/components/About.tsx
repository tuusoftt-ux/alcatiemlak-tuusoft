"use client";

import React from "react";
import Image from "next/image";
import { MapPin, ShieldCheck, Zap, FileCheck, Check, Phone } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function About() {
  const { data } = useContent();

  const iconMap: Record<string, React.ReactNode> = {
    MapPin: <MapPin className="w-6 h-6 text-blue-600" />,
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    Zap: <Zap className="w-6 h-6 text-amber-500" />,
    FileCheck: <FileCheck className="w-6 h-6 text-indigo-600" />,
  };

  return (
    <section id="hakkimizda" className="py-20 bg-white text-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP SECTION: STORY + REAL LOCAL PHOTO */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT: Real Local Photo with badge & decorative frame */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[380px] sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
              <Image
                src="/images/google/photo-2.jpg"
                alt="ALÇATI EMLAK Başakşehir Gayrimenkul Sunum ve Danışmanlık"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="bg-blue-600/90 backdrop-blur-md px-3.5 py-1.5 rounded-lg text-xs font-bold inline-block mb-2">
                  15+ Yıllık Başakşehir Tecrübesi
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  Hamza Bey ve Alanında Uzman Danışman Kadromuz
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  Kayabaşı, Kayaşehir ve Başakşehir genelinde güvenilir emlak esnaflığı.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Detailed Copywriting & Strategic Advantage */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
                Kurumsal Profilimiz & Vizyonumuz
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
                Başakşehir Gayrimenkul Pazarında Doğru Değer, Tam Şeffaflık
              </h2>
            </div>

            <p className="text-slate-600 leading-relaxed text-base">
              <strong>ALÇATI EMLAK</strong>, İstanbul&apos;un en hızlı değer kazanan ve modern şehircilik projeleriyle öne çıkan Başakşehir ile Kayaşehir bölgelerinde faaliyet gösteren köklü bir gayrimenkul danışmanlık kuruluşudur.
            </p>

            <p className="text-slate-600 leading-relaxed text-base">
              Yılların getirdiği yerel bölge esnaflığı tecrübemizle, müşterilerimizin birikimlerini en doğru gayrimenkul yatırımlarına dönüştürüyoruz. Satılık veya kiralık konut arayışlarında yalnızca bir mülk değil; aileniz için huzurlu bir yaşam alanı sunuyoruz.
            </p>

            {/* Key bullet highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {[
                "Kayabaşı ve Kayaşehir tüm etaplarında güncel portföy",
                "Ekspertiz ve emsal karşılaştırmalı doğru fiyatlandırma",
                "Şeffaf komisyon ve yasal sözleşme güvencesi",
                "Kredi onayından tapu teslimine kadar birebir refakat",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Direct Contact Button */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <a
                href={`tel:${data.business.phone_raw}`}
                className="inline-flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{data.business.phone} - Danışmanımızla Görüşün</span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION: 4 WHY CHOOSE US PILLARS */}
        <div className="mt-16 pt-12 border-t border-slate-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-slate-900">
              Neden ALÇATI EMLAK ile Çalışmalısınız?
            </h3>
            <p className="text-sm text-slate-500 mt-2">
              Gayrimenkul alırken, satarken veya kiralarken sizi güvende tutan prensiplerimiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.whyUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-50 hover:bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white group-hover:bg-blue-50 border border-slate-200 flex items-center justify-center mb-4 transition-colors shadow-sm">
                    {iconMap[item.icon] || <ShieldCheck className="w-6 h-6 text-blue-600" />}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
