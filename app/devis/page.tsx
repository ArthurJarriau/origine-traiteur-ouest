import { Metadata } from "next";
import { DevisForm } from "@/components/devis/DevisForm";

export const metadata: Metadata = {
  title: "Demande de devis — Traiteur Brasero à Domicile",
  description:
    "Demandez un devis gratuit pour votre traiteur brasero : mariage, anniversaire, réception privée dans le Grand Ouest. Réponse sous 48 h, sans engagement.",
  alternates: {
    canonical: "https://www.origine-traiteur-ouest.fr/devis",
  },
  robots: { index: false, follow: false },
};

export default function DevisPage() {
  return <DevisForm />;
}
