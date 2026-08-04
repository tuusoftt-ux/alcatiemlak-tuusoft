"use client";

import React, { useState, useEffect } from "react";
import { Home, Phone, Menu, X, MapPin, Star, ShieldCheck } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Navbar() {
  const { data } = useContent();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Anasayfa", href: "#anasayfa" },
    { label: "Hakkımızda", href: "#hakkimizda" },
    { label: "Hizmetler", href: "#hizmetler" },
    { label: "Portföy", href: "#portfoy" },
    { label: "Yorumlar", href: "#yorumlar" },
    { label: "Galeri", href: "#galeri" },
    { label: "S.S.S.", href: "#sss" },
    { label: "İletişim", href: "#iletisim" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* TOPBAR: Minimal and informative */}
      <div className="hidden md:block bg-slate-900 text-slate-300 text-xs py-2 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-400" />
              <span>{data.business.address}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Taşınmaz Ticareti Yetki Belgeli Danışmanlık</span>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-1 text-amber-400 font-semibold">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{data.business.rating} / 5.0 Google Puanı ({data.business.review_count}+ Yorum)</span>
            </div>
            <a
              href={`tel:${data.business.phone_raw}`}
              className="flex items-center space-x-1.5 text-white hover:text-blue-300 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>{data.business.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <nav
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100"
            : "bg-white py-4 border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* BRAND WORDMARK + ICON LOGO */}
          <a
            href="#anasayfa"
            className="flex items-center space-x-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Home className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 leading-none">
                {data.business.name}
              </span>
              <span className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase mt-0.5">
                Gayrimenkul & Danışmanlık
              </span>
            </div>
          </a>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-blue-50/80 rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* DESKTOP CTA BUTTON */}
          <div className="hidden md:flex items-center space-x-3">
            <a
              href={`tel:${data.business.phone_raw}`}
              className="inline-flex items-center justify-center space-x-2 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>Hemen Ara</span>
            </a>
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <div className="flex lg:hidden items-center space-x-2">
            <a
              href={`tel:${data.business.phone_raw}`}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
              aria-label="Telefon ile ara"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Menüyü aç"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-2 py-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-blue-50 hover:text-blue-700 rounded-lg transition-colors text-center bg-slate-50 border border-slate-100"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="pt-2">
              <a
                href={`tel:${data.business.phone_raw}`}
                className="w-full flex items-center justify-center space-x-2 bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>{data.business.phone} - Hemen Ara</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
