import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";
import { ContentProvider } from "@/context/ContentContext";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alcatiemlak.com"),
  title: "ALÇATI EMLAK | Başakşehir & Kayaşehir Satılık Kiralık Daire ve Gayrimenkul Danışmanlığı",
  description: "Başakşehir ve Kayaşehir'de satılık daire, kiralık ev, ticari dükkan ve arsa yatırımı için 15 yıllık tecrübe, şeffaf ekspertiz ve profesyonel emlak danışmanlığı. 0505 582 28 41",
  keywords: [
    "Alçatı Emlak",
    "Başakşehir Emlakçı",
    "Kayaşehir Satılık Daire",
    "Kayabaşı Kiralık Ev",
    "Başakşehir Konut Projeleri",
    "İstanbul Emlak Danışmanı",
    "Gayrimenkul Ekspertiz Başakşehir"
  ],
  authors: [{ name: "ALÇATI EMLAK" }],
  openGraph: {
    title: "ALÇATI EMLAK | Başakşehir Gayrimenkul Danışmanlığı",
    description: "Kayaşehir ve Başakşehir'de güvenilir satılık, kiralık daireler ve arsa yatırımları. Hamza Bey ve uzman kadrosu ile şeffaf hizmet.",
    url: "https://alcatiemlak.com",
    siteName: "ALÇATI EMLAK",
    images: [
      {
        url: "/images/google/photo-1.jpg",
        width: 1200,
        height: 630,
        alt: "ALÇATI EMLAK Başakşehir Ofisi",
      },
    ],
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "ALÇATI EMLAK",
  "image": "https://alcatiemlak.com/images/google/photo-1.jpg",
  "@id": "https://alcatiemlak.com",
  "url": "https://alcatiemlak.com",
  "telephone": "+905055822841",
  "priceRange": "$$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Kayabaşı, Unnamed Road",
    "addressLocality": "Başakşehir",
    "addressRegion": "İstanbul",
    "postalCode": "34494",
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 41.1318504,
    "longitude": 28.7793892
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "19:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:30",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "11:00",
      "closes": "18:00"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.5",
    "reviewCount": "62"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${montserrat.variable} ${lato.variable} scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
        <ContentProvider>{children}</ContentProvider>
      </body>
    </html>
  );
}
