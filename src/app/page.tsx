"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import GalleryModal from "@/components/GalleryModal";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import MobileStickyBar from "@/components/MobileStickyBar";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* HEADER & TOPBAR */}
      <Navbar />

      {/* MAIN CONTENT SECTIONS */}
      <main className="flex-grow">
        {/* Hero Section with Quick Inquiry */}
        <Hero />

        {/* Kurumsal Hikaye ve Neden Biz */}
        <About />

        {/* Hizmetlerimiz */}
        <Services />

        {/* Güncel Portföy ve İlanlar */}
        <Portfolio />

        {/* 5 Yıldızlı Google Yorumları Marquee */}
        <ReviewsMarquee />

        {/* Fotoğraf Vitrini & Modal Lightbox */}
        <GalleryModal />

        {/* Sıkça Sorulan Sorular Accordion */}
        <FAQ />

        {/* Ofis Konumu, Çalışma Saatleri ve İletişim Formu */}
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />

      {/* FLOATING INTERACTIVE WHATSAPP POPUP CHAT */}
      <WhatsAppWidget />

      {/* MOBILE STICKY BOTTOM QUICK ACTION BAR */}
      <MobileStickyBar />
    </div>
  );
}
