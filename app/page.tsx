import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { IntroBand } from "@/components/home/IntroBand";
import { Values } from "@/components/home/Values";
import { Services } from "@/components/home/Services";
import { Formules } from "@/components/home/Formules";
import { Events } from "@/components/home/Events";
import { Gallery } from "@/components/home/Gallery";
import { Testimonial } from "@/components/home/Testimonial";
import { CtaBand } from "@/components/home/CtaBand";

const BASE_URL = "https://www.origine-traiteur-ouest.fr";

export const metadata: Metadata = {
  alternates: { canonical: BASE_URL },
  openGraph: { url: BASE_URL },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}/#business`,
      name: "Origine Traiteur Ouest",
      description:
        "Traiteur brasero à domicile, cuisine minute au feu de bois pour mariages, anniversaires et réceptions dans le Grand Ouest.",
      url: BASE_URL,
      telephone: "+33612345678",
      email: "contact@origine-ouest.fr",
      image: `${BASE_URL}/images/accueil-brasero.webp`,
      priceRange: "€€",
      servesCuisine: ["Française", "Grillades", "Cuisine au feu de bois"],
      areaServed: [
        { "@type": "AdministrativeArea", name: "Loire-Atlantique" },
        { "@type": "AdministrativeArea", name: "Morbihan" },
        { "@type": "AdministrativeArea", name: "Ille-et-Vilaine" },
        { "@type": "AdministrativeArea", name: "Maine-et-Loire" },
        { "@type": "AdministrativeArea", name: "Vendée" },
      ],
      address: {
        "@type": "PostalAddress",
        addressCountry: "FR",
        addressRegion: "Pays de la Loire",
      },
      sameAs: [],
    },
    {
      "@type": "Service",
      "@id": `${BASE_URL}/#service-degustation`,
      name: "Formule Dégustation",
      provider: { "@id": `${BASE_URL}/#business` },
      description:
        "12 pièces cuites minute au brasero devant vos convives : terre, mer et veggy. Modifiable selon vos goûts et les arrivages de saison.",
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        seller: { "@id": `${BASE_URL}/#business` },
      },
    },
    {
      "@type": "Service",
      "@id": `${BASE_URL}/#service-privilege`,
      name: "Formule Privilège",
      provider: { "@id": `${BASE_URL}/#business` },
      description:
        "Repas complet assis — entrées, côte de bœuf Charolais maturée, fromage rôti au brasero et dessert. Idéal pour mariages et grands événements.",
      offers: {
        "@type": "Offer",
        priceCurrency: "EUR",
        availability: "https://schema.org/InStock",
        seller: { "@id": `${BASE_URL}/#business` },
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Dans quelles régions intervenez-vous ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Origine Traiteur Ouest intervient dans tout le Grand Ouest : Loire-Atlantique, Morbihan, Ille-et-Vilaine, Maine-et-Loire et Vendée.",
          },
        },
        {
          "@type": "Question",
          name: "Proposez-vous des menus végétariens, vegan ou halal ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Oui, nous adaptons chaque menu sur demande : végétarien, vegan et halal. Précisez vos besoins lors de votre demande de devis.",
          },
        },
        {
          "@type": "Question",
          name: "Combien coûte une prestation traiteur brasero ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Le tarif dépend de la formule choisie, du nombre de convives et de la date. Demandez un devis gratuit et personnalisé en ligne.",
          },
        },
        {
          "@type": "Question",
          name: "Combien de couverts pouvez-vous servir ?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Nous pouvons servir jusqu'à 400 couverts sur un même événement, et davantage sur demande.",
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="overflow-hidden bg-cream text-brown-900">
        <Header />
        <Hero />
        <IntroBand />
        <Values />
        <Services />
        <Formules />
        <Events />
        <Gallery />
        <Testimonial />
        <CtaBand />
        <Footer />
      </div>
    </>
  );
}
