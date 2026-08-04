"use client";

import React from "react";
import { Star, CheckCircle2, Quote } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function ReviewsMarquee() {
  const { data } = useContent();

  // Duplicate reviews array 3 times for seamless infinite marquee loop
  const duplicatedReviews = [...data.reviews, ...data.reviews, ...data.reviews];

  return (
    <section id="yorumlar" className="py-20 bg-slate-900 text-white overflow-hidden relative">
      {/* Glow background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[20rem] bg-blue-500 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center relative z-10">
        <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">
          Müşteri Deneyimleri
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2">
          Müşterilerimiz Ne Diyor?
        </h2>
        <p className="text-slate-400 mt-2 text-base max-w-xl mx-auto">
          Başakşehir ve Kayaşehir&apos;de ev sahibi olan veya mülkünü bize emanet eden danışanlarımızın gerçek Google yorumları.
        </p>

        {/* Google Rating Bar */}
        <div className="inline-flex items-center space-x-3 bg-slate-800/90 border border-slate-700 px-5 py-2.5 rounded-full mt-6 shadow-md">
          <div className="flex items-center space-x-1 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>
          <span className="text-sm font-bold text-white">
            {data.business.rating} / 5.0
          </span>
          <span className="text-xs text-slate-400">
            ({data.business.review_count}+ Doğrulanmış Google İncelemesi)
          </span>
        </div>
      </div>

      {/* CONTINUOUS INFINITE MARQUEE STRIP */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left and Right Fade Overlays */}
        <div className="absolute top-0 bottom-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-slate-900 to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-slate-900 to-transparent z-20 pointer-events-none" />

        {/* Running Track */}
        <div className="animate-marquee-left flex items-stretch gap-6 px-4">
          {duplicatedReviews.map((review, index) => (
            <div
              key={index}
              className="w-[320px] sm:w-[380px] shrink-0 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between shadow-xl transition-colors backdrop-blur-sm group"
            >
              <div>
                {/* Header: Stars + Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(review.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/50 px-2 py-0.5 rounded-md flex items-center space-x-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{review.badge || "Google Yorumu"}</span>
                  </span>
                </div>

                {/* Content */}
                <div className="relative">
                  <Quote className="w-6 h-6 text-slate-600 mb-2 opacity-40 group-hover:text-blue-400 transition-colors" />
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                    &ldquo;{review.content}&rdquo;
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">
                    {review.author}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Google Haritalar Değerlendirmesi
                  </div>
                </div>
                <div className="text-[11px] text-slate-500 font-medium">
                  {review.time || "Yakın zamanda"}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
