import type { Metadata } from "next";
import { Cormorant_Garamond, Work_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const workSans = Work_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const BASE_URL = "https://www.origine-traiteur-ouest.fr";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Origine Traiteur Ouest — Traiteur Brasero à Domicile | Grand Ouest",
    template: "%s | Origine Traiteur Ouest",
  },
  description:
    "Traiteur brasero à domicile dans le Grand Ouest. Cuisine au feu de bois pour mariages, anniversaires et réceptions. Devis gratuit et sans engagement.",
  keywords: [
    "traiteur brasero",
    "traiteur à domicile",
    "traiteur Grand Ouest",
    "traiteur mariage Loire-Atlantique",
    "traiteur mariage Nantes",
    "traiteur brasero Nantes",
    "cuisine au feu de bois",
    "traiteur événementiel Bretagne",
    "traiteur anniversaire Vendée",
    "cuisson brasero à domicile",
    "traiteur Morbihan",
    "traiteur Ille-et-Vilaine",
    "cuisine minute brasero",
    "traiteur charolais",
  ],
  authors: [{ name: "Origine Traiteur Ouest" }],
  creator: "Origine Traiteur Ouest",
  publisher: "Origine Traiteur Ouest",
  alternates: {
    canonical: BASE_URL,
    languages: { "fr-FR": BASE_URL },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: BASE_URL,
    siteName: "Origine Traiteur Ouest",
    title: "Origine Traiteur Ouest — Traiteur Brasero à Domicile | Grand Ouest",
    description:
      "Cuisine minute au feu de bois pour vos mariages, anniversaires et réceptions. Traiteur brasero à domicile dans tout le Grand Ouest. Devis gratuit et sans engagement.",
    images: [
      {
        url: "/images/accueil-brasero.webp",
        width: 1200,
        height: 630,
        alt: "Origine Traiteur Ouest — Brasero à domicile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Origine Traiteur Ouest — Traiteur Brasero à Domicile",
    description:
      "Cuisine minute au feu de bois pour vos mariages, anniversaires et réceptions dans le Grand Ouest.",
    images: ["/images/accueil-brasero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  // verification: { google: "VOTRE_CODE_SEARCH_CONSOLE" }, // à activer après vérification du domaine
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="fr" className={`${cormorant.variable} ${workSans.variable}`} style={{ scrollBehavior: "smooth" }}>
      <body className="bg-cream font-body text-brown-900 antialiased">
        {children}
        <Analytics />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
