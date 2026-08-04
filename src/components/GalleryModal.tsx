"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function GalleryModal() {
  const { data } = useContent();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const galleryItems = data.gallery || [];

  const handleNext = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % galleryItems.length);
    }
  };

  const handlePrev = () => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="galeri" className="py-20 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase flex items-center justify-center space-x-1">
            <Camera className="w-3.5 h-3.5" />
            <span>Fotoğraf Vitrini</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Ofisimiz ve Başakşehir Yaşam Alanları
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            Fotoğraflara tıklayarak tam ekran inceleyebilirsiniz.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => setSelectedIdx(idx)}
              className="relative h-64 rounded-2xl overflow-hidden cursor-pointer group shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-200"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover overlay with zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>

              {/* Bottom caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-600 px-2 py-0.5 rounded text-white inline-block mb-1">
                  {item.category || "Ofis & Proje"}
                </span>
                <h3 className="text-sm font-bold text-white line-clamp-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fotoğraf Detayı"
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedIdx(null)}
            className="absolute top-5 right-5 z-50 p-2.5 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Önceki Fotoğraf"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next button */}
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-slate-800/80 text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Sonraki Fotoğraf"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content */}
          <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <div className="relative w-full h-[60vh] sm:h-[70vh] rounded-2xl overflow-hidden border border-slate-800">
              <Image
                src={galleryItems[selectedIdx].image}
                alt={galleryItems[selectedIdx].title}
                fill
                className="object-contain"
              />
            </div>
            <div className="mt-4 text-center text-white">
              <span className="text-xs font-semibold text-blue-400">
                {galleryItems[selectedIdx].category} ({selectedIdx + 1} / {galleryItems.length})
              </span>
              <h4 className="text-base sm:text-lg font-bold text-white mt-1">
                {galleryItems[selectedIdx].title}
              </h4>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
