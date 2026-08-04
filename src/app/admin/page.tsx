"use client";

import React, { useState } from "react";
import {
  Lock,
  Save,
  RotateCcw,
  ExternalLink,
  Plus,
  Trash2,
  CheckCircle2,
  Building,
  Home,
  Phone,
  Layers,
  MessageSquare,
  HelpCircle,
  Image as ImageIcon
} from "lucide-react";
import { useContent, SiteData } from "@/context/ContentContext";

export default function AdminPage() {
  const { data, updateData, resetToDefaults } = useContent();

  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState("");
  const [activeTab, setActiveTab] = useState<
    "genel" | "hero" | "hizmetler" | "portfoy" | "yorumlar" | "sss" | "galeri"
  >("genel");

  const [formData, setFormData] = useState<SiteData>(data);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Sync formData when data loads
  React.useEffect(() => {
    setFormData(data);
  }, [data]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin" || password === "alcati2026") {
      setIsAuthenticated(true);
      setAuthError("");
    } else {
      setAuthError("Geçersiz şifre! (Varsayılan şifre: admin)");
    }
  };

  const handleSave = () => {
    updateData(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm("Tüm değişiklikleri sıfırlayıp fabrika ayarlarına dönmek istediğinize emin misiniz?")) {
      resetToDefaults();
      setFormData(data);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-2xl">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-center text-white">
            ALÇATI EMLAK Yönetici Paneli
          </h1>
          <p className="text-xs text-slate-400 text-center mt-1 mb-6">
            Site içeriğini ve portföyü güncellemek için şifrenizi girin.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Yönetici Şifresi
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Şifrenizi girin (Varsayılan: admin)"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-blue-500"
              />
              {authError && (
                <p className="text-xs text-red-400 mt-1.5">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm rounded-xl shadow-lg transition-colors cursor-pointer"
            >
              Giriş Yap
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-xs text-slate-400 hover:text-white inline-flex items-center space-x-1"
            >
              <span>← Web Sitesine Dön</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      {/* ADMIN HEADER */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Building className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-none">
                ALÇATI EMLAK İçerik Yönetim Paneli
              </h1>
              <span className="text-[11px] text-slate-400">
                Tüm değişiklikler anında kaydedilir ve sitede yayına girer.
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {savedSuccess && (
              <span className="text-xs text-emerald-400 font-bold flex items-center space-x-1 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4" />
                <span>Kaydedildi!</span>
              </span>
            )}

            <button
              onClick={handleSave}
              className="inline-flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md cursor-pointer transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Değişiklikleri Kaydet</span>
            </button>

            <button
              onClick={handleReset}
              className="inline-flex items-center space-x-1 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-xl text-xs font-medium border border-slate-700 cursor-pointer"
              title="Varsayılan verilere sıfırla"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sıfırla</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-sm"
            >
              <span>Siteyi Gör</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ADMIN TABS & BODY */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          {[
            { id: "genel", label: "Genel & İletişim", icon: <Phone className="w-4 h-4" /> },
            { id: "hero", label: "Hero & Slogan", icon: <Home className="w-4 h-4" /> },
            { id: "hizmetler", label: "Hizmetler", icon: <Layers className="w-4 h-4" /> },
            { id: "portfoy", label: "İlan & Portföy", icon: <Building className="w-4 h-4" /> },
            { id: "yorumlar", label: "Yorumlar", icon: <MessageSquare className="w-4 h-4" /> },
            { id: "sss", label: "Sıkça Sorulan Sorular", icon: <HelpCircle className="w-4 h-4" /> },
            { id: "galeri", label: "Fotoğraf Galerisi", icon: <ImageIcon className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-blue-700 text-white shadow"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: GENEL & İLETİŞİM */}
        {activeTab === "genel" && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              İşletme & İletişim Bilgileri
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  İşletme Adı
                </label>
                <input
                  type="text"
                  value={formData.business.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, name: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Slogan
                </label>
                <input
                  type="text"
                  value={formData.business.slogan}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, slogan: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Telefon Numarası
                </label>
                <input
                  type="text"
                  value={formData.business.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: {
                        ...formData.business,
                        phone: e.target.value,
                        phone_raw: e.target.value.replace(/\s+/g, ""),
                      },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  WhatsApp Numarası (Ülke koduyla, örn: 905055822841)
                </label>
                <input
                  type="text"
                  value={formData.business.whatsapp}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, whatsapp: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  E-Posta Adresi
                </label>
                <input
                  type="email"
                  value={formData.business.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, email: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Adres (Kısa)
                </label>
                <input
                  type="text"
                  value={formData.business.address}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, address: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tam Açık Adres
                </label>
                <input
                  type="text"
                  value={formData.business.address_full}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, address_full: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  İşletme Hakkında Detaylı Açıklama
                </label>
                <textarea
                  rows={3}
                  value={formData.business.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      business: { ...formData.business, description: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: HERO & SLOGAN */}
        {activeTab === "hero" && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              Hero Bölümü ve Başlıklar
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Rozet Metni
                </label>
                <input
                  type="text"
                  value={formData.hero.badge_text}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hero: { ...formData.hero, badge_text: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Ana Başlık (İlk Kısım)
                  </label>
                  <input
                    type="text"
                    value={formData.hero.title_main}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        hero: { ...formData.hero, title_main: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Vurgulu Başlık (Renkli Kısım)
                  </label>
                  <input
                    type="text"
                    value={formData.hero.title_highlight}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        hero: { ...formData.hero, title_highlight: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hero Açıklama Paragrafı
                </label>
                <textarea
                  rows={3}
                  value={formData.hero.subtitle}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hero: { ...formData.hero, subtitle: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-blue-500 resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: HİZMETLER */}
        {activeTab === "hizmetler" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                Emlak Hizmetleri ({formData.services.length})
              </h2>
              <button
                onClick={() => {
                  const newService = {
                    id: `service-${Date.now()}`,
                    title: "Yeni Hizmet",
                    description: "Hizmet açıklaması buraya yazılacak.",
                    icon: "Home",
                    features: ["Özellik 1", "Özellik 2", "Özellik 3"],
                  };
                  setFormData({
                    ...formData,
                    services: [...formData.services, newService],
                  });
                }}
                className="inline-flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Hizmet Ekle</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {formData.services.map((service, idx) => (
                <div
                  key={service.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 relative"
                >
                  <button
                    onClick={() => {
                      const updated = formData.services.filter((_, i) => i !== idx);
                      setFormData({ ...formData, services: updated });
                    }}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-500 p-1"
                    title="Hizmeti Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Hizmet Başlığı
                    </label>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) => {
                        const updated = [...formData.services];
                        updated[idx].title = e.target.value;
                        setFormData({ ...formData, services: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Açıklama
                    </label>
                    <textarea
                      rows={2}
                      value={service.description}
                      onChange={(e) => {
                        const updated = [...formData.services];
                        updated[idx].description = e.target.value;
                        setFormData({ ...formData, services: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PORTFÖY & İLANLAR */}
        {activeTab === "portfoy" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                Portföy İlanları ({formData.portfolio.length})
              </h2>
              <button
                onClick={() => {
                  const newItem = {
                    id: Date.now(),
                    title: "Başakşehir Yeni İlan",
                    location: "Kayabaşı, Başakşehir",
                    type: "Satılık Daire",
                    price: "5.000.000 TL",
                    rooms: "3+1",
                    area: "120 m²",
                    floor: "4. Kat",
                    features: ["Site İçi", "Otopark", "Balkon"],
                    image: "/images/google/photo-1.jpg",
                  };
                  setFormData({
                    ...formData,
                    portfolio: [newItem, ...formData.portfolio],
                  });
                }}
                className="inline-flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni İlan Ekle</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {formData.portfolio.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3 relative"
                >
                  <button
                    onClick={() => {
                      const updated = formData.portfolio.filter((_, i) => i !== idx);
                      setFormData({ ...formData, portfolio: updated });
                    }}
                    className="absolute top-3 right-3 text-slate-400 hover:text-red-500 p-1"
                    title="İlanı Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                      İlan Başlığı
                    </label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const updated = [...formData.portfolio];
                        updated[idx].title = e.target.value;
                        setFormData({ ...formData, portfolio: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                        İlan Tipi
                      </label>
                      <input
                        type="text"
                        value={item.type}
                        onChange={(e) => {
                          const updated = [...formData.portfolio];
                          updated[idx].type = e.target.value;
                          setFormData({ ...formData, portfolio: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                        Fiyat
                      </label>
                      <input
                        type="text"
                        value={item.price}
                        onChange={(e) => {
                          const updated = [...formData.portfolio];
                          updated[idx].price = e.target.value;
                          setFormData({ ...formData, portfolio: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 mb-0.5">
                        Oda
                      </label>
                      <input
                        type="text"
                        value={item.rooms}
                        onChange={(e) => {
                          const updated = [...formData.portfolio];
                          updated[idx].rooms = e.target.value;
                          setFormData({ ...formData, portfolio: updated });
                        }}
                        className="w-full px-2 py-1 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 mb-0.5">
                        Alan
                      </label>
                      <input
                        type="text"
                        value={item.area}
                        onChange={(e) => {
                          const updated = [...formData.portfolio];
                          updated[idx].area = e.target.value;
                          setFormData({ ...formData, portfolio: updated });
                        }}
                        className="w-full px-2 py-1 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-700 mb-0.5">
                        Kat
                      </label>
                      <input
                        type="text"
                        value={item.floor}
                        onChange={(e) => {
                          const updated = [...formData.portfolio];
                          updated[idx].floor = e.target.value;
                          setFormData({ ...formData, portfolio: updated });
                        }}
                        className="w-full px-2 py-1 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                      Görsel Yolu
                    </label>
                    <select
                      value={item.image}
                      onChange={(e) => {
                        const updated = [...formData.portfolio];
                        updated[idx].image = e.target.value;
                        setFormData({ ...formData, portfolio: updated });
                      }}
                      className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-xs"
                    >
                      <option value="/images/google/photo-1.jpg">Fotoğraf 1 (Ofis & Ön Cephe)</option>
                      <option value="/images/google/photo-2.jpg">Fotoğraf 2 (Sunum & Görsel)</option>
                      <option value="/images/google/photo-3.jpg">Fotoğraf 3 (Danışma & Masa)</option>
                      <option value="/images/google/photo-4.jpg">Fotoğraf 4 (Yaşam Alanı)</option>
                      <option value="/images/google/photo-5.jpg">Fotoğraf 5 (Ekspertiz)</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: YORUMLAR */}
        {activeTab === "yorumlar" && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                5 Yıldızlı Google Yorumları ({formData.reviews.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {formData.reviews.map((review, idx) => (
                <div
                  key={review.id || idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                        Müşteri Adı
                      </label>
                      <input
                        type="text"
                        value={review.author}
                        onChange={(e) => {
                          const updated = [...formData.reviews];
                          updated[idx].author = e.target.value;
                          setFormData({ ...formData, reviews: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                        Etiket / Rozet
                      </label>
                      <input
                        type="text"
                        value={review.badge}
                        onChange={(e) => {
                          const updated = [...formData.reviews];
                          updated[idx].badge = e.target.value;
                          setFormData({ ...formData, reviews: updated });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-0.5">
                      Yorum Metni
                    </label>
                    <textarea
                      rows={3}
                      value={review.content}
                      onChange={(e) => {
                        const updated = [...formData.reviews];
                        updated[idx].content = e.target.value;
                        setFormData({ ...formData, reviews: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: SIKÇA SORULAN SORULAR */}
        {activeTab === "sss" && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                Sıkça Sorulan Sorular ({formData.faq.length})
              </h2>
            </div>

            <div className="space-y-4">
              {formData.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Soru
                    </label>
                    <input
                      type="text"
                      value={item.question}
                      onChange={(e) => {
                        const updated = [...formData.faq];
                        updated[idx].question = e.target.value;
                        setFormData({ ...formData, faq: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cevap
                    </label>
                    <textarea
                      rows={2}
                      value={item.answer}
                      onChange={(e) => {
                        const updated = [...formData.faq];
                        updated[idx].answer = e.target.value;
                        setFormData({ ...formData, faq: updated });
                      }}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: FOTOĞRAF GALERİSİ */}
        {activeTab === "galeri" && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-2xl border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900">
                Fotoğraf Vitrini ({formData.gallery.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {formData.gallery.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3"
                >
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Görsel Başlığı
                    </label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const updated = [...formData.gallery];
                        updated[idx].title = e.target.value;
                        setFormData({ ...formData, gallery: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Kategori
                    </label>
                    <input
                      type="text"
                      value={item.category}
                      onChange={(e) => {
                        const updated = [...formData.gallery];
                        updated[idx].category = e.target.value;
                        setFormData({ ...formData, gallery: updated });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
