"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Navigation } from "lucide-react";
import { useContent } from "@/context/ContentContext";

export default function Contact() {
  const { data } = useContent();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    subject: "Satılık Daire Arayışı",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    // Simulate safe local submission with timeout protection
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Open WhatsApp directly with pre-composed text
    const message = encodeURIComponent(
      `*ALÇATI EMLAK Web Sitesi İletişim Formu*\n\n*İsim:* ${formData.name}\n*Telefon:* ${formData.phone}\n*Konu:* ${formData.subject}\n*Mesaj:* ${formData.message}`
    );

    window.open(`https://wa.me/${data.business.whatsapp}?text=${message}`, "_blank");

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="iletisim" className="py-20 bg-white text-slate-900 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-blue-700 uppercase">
            Bize Ulaşın
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Ofisimize Bekliyoruz & Hızlı İletişim
          </h2>
          <p className="text-slate-600 mt-2 text-base">
            Başakşehir Kayabaşı&apos;ndaki ofisimizde sıcak bir çay eşliğinde gayrimenkul hedeflerinizi konuşalım.
          </p>
        </div>

        {/* Main Grid: Form + Info + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT 5 COLS: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Phone Card */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Telefon / WhatsApp</h3>
                <p className="text-xs text-slate-500 mt-0.5">Doğrudan arayabilir veya mesaj atabilirsiniz.</p>
                <a
                  href={`tel:${data.business.phone_raw}`}
                  className="text-lg font-extrabold text-blue-700 hover:text-blue-800 transition-colors block mt-2"
                >
                  {data.business.phone}
                </a>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">Ofis Adresimiz</h3>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                  {data.business.address_full}
                </p>
                <a
                  href={data.business.google_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 mt-2"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Google Haritalar&apos;da Yol Tarifi Al</span>
                </a>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-slate-900">Çalışma Saatleri</h3>
                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Hafta İçi (Pzt - Cuma):</span>
                    <span className="font-semibold text-slate-800">{data.business.working_hours?.weekdays || "09:00 - 19:30"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Cumartesi:</span>
                    <span className="font-semibold text-slate-800">{data.business.working_hours?.saturday || "09:30 - 19:00"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pazar:</span>
                    <span className="font-semibold text-slate-800">{data.business.working_hours?.sunday || "11:00 - 18:00"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 7 COLS: Interactive Form + Map Embed */}
          <div className="lg:col-span-7 space-y-6">
            {/* Form Box */}
            <div className="bg-slate-900 text-white p-7 sm:p-8 rounded-2xl shadow-xl border border-slate-800">
              <h3 className="text-xl font-bold text-white mb-2">
                Gayrimenkul Talep ve İletişim Formu
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6">
                Bilgilerinizi bırakın, uzman danışmanımız en geç 15 dakika içinde size geri dönüş yapsın.
              </p>

              {submitted ? (
                <div className="p-6 bg-emerald-950/80 border border-emerald-600 rounded-xl text-center space-y-3 animate-in fade-in">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">Talebiniz WhatsApp Üzerinden İletildi!</h4>
                  <p className="text-xs text-slate-300">
                    Hamza Bey ve ALÇATI EMLAK ekibi en kısa sürede sizinle irtibata geçecektir.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-emerald-300 underline cursor-pointer hover:text-emerald-200"
                  >
                    Yeni Bir Mesaj Gönder
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Adınız Soyadınız *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Örn: Ahmet Yılmaz"
                        className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Telefon Numaranız *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="05XX XXX XX XX"
                        className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      İlgilendiğiniz Konu
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Satılık Daire Arayışı">Satılık Daire Arayışı (Başakşehir / Kayaşehir)</option>
                      <option value="Kiralık Daire Arayışı">Kiralık Daire Arayışı</option>
                      <option value="Evimi / Dükkanımı Satmak İstiyorum">Evimi / Dükkanımı Satmak İstiyorum</option>
                      <option value="Evimi Kiraya Vermek İstiyorum">Evimi Kiraya Vermek İstiyorum</option>
                      <option value="Ücretsiz Ekspertiz / Fiyat Tespiti">Ücretsiz Ekspertiz / Fiyat Tespiti</option>
                      <option value="Arsa ve Ticari Gayrimenkul Yatırımı">Arsa ve Ticari Gayrimenkul Yatırımı</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mesajınız veya İstediğiniz Kriterler (Oda sayısı, bütçe vb.)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Aradığınız dairenin özellikleri veya satmak istediğiniz mülkün detayları..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                      isSubmitting
                        ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-500 text-white active:scale-98"
                    }`}
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Gönderiliyor..." : "Mesajı WhatsApp İle Gönder"}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Map Embed Frame */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md h-72 w-full">
              <iframe
                src="https://maps.google.com/maps?q=41.1318504,28.7793892&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="ALÇATI EMLAK Başakşehir Konumu"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
