"use client";

import React from "react";
import { Home, MapPin, Phone, Mail, ShieldCheck, Lock } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Footer() {
  const { data } = useContent();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-28 md:pb-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* BRAND COLUMN */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Home className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                {data.business.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              {data.business.description}
            </p>
            <div className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Yetkili Gayrimenkul Danışmanlığı</span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Hızlı Bağlantılar
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#anasayfa" className="hover:text-blue-400 transition-colors">
                  Anasayfa & Arama
                </a>
              </li>
              <li>
                <a href="#hakkimizda" className="hover:text-blue-400 transition-colors">
                  Hakkımızda & Tecrübemiz
                </a>
              </li>
              <li>
                <a href="#hizmetler" className="hover:text-blue-400 transition-colors">
                  Emlak Hizmetlerimiz
                </a>
              </li>
              <li>
                <a href="#portfoy" className="hover:text-blue-400 transition-colors">
                  Güncel İlan Portföyü
                </a>
              </li>
              <li>
                <a href="#yorumlar" className="hover:text-blue-400 transition-colors">
                  Google Müşteri Yorumları
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-blue-400 transition-colors">
                  Fotoğraf Vitrini
                </a>
              </li>
              <li>
                <a href="#sss" className="hover:text-blue-400 transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-blue-400 transition-colors">
                  Ofis Konumu & İletişim
                </a>
              </li>
            </ul>
          </div>

          {/* REGIONAL SERVICES */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Bölgesel Uzmanlık
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>• Kayabaşı Satılık Daireler</li>
              <li>• Kayaşehir 1-24. Bölge Konutları</li>
              <li>• Başakşehir 1-5. Etap Gayrimenkulleri</li>
              <li>• Çam ve Sakura Şehir Hastanesi Civarı</li>
              <li>• Yatırımlık Cadde Dükkanları</li>
              <li>• Kat Karşılığı Arsa ve Projeler</li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              İletişim & Ofis
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{data.business.address_full}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${data.business.phone_raw}`} className="hover:text-white font-bold text-slate-200">
                  {data.business.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>{data.business.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR WITH ADMIN LINK */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {data.business.name}. Tüm hakları saklıdır.
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="/admin/"
              className="inline-flex items-center space-x-1 text-slate-500 hover:text-slate-300 transition-colors p-1"
              title="İçerik Yönetim Paneli"
            >
              <Lock className="w-3 h-3" />
              <span>Yönetici Paneli</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
