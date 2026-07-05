import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Mentions légales — Origine Traiteur Ouest",
  description: "Mentions légales du site Origine Traiteur Ouest, traiteur brasero dans le Grand Ouest.",
  robots: { index: false, follow: false },
};

export default function MentionsLegales() {
  return (
    <div className="bg-cream text-brown-900">
      <Header />
      <main className="flex justify-center px-6 sm:px-10">
        <article className="w-full max-w-[760px] py-[80px]">
          <h1 className="mb-10 font-display text-[42px] font-semibold">Mentions légales</h1>

          <Section title="1. Éditeur du site">
            <p>Le site <strong>origine-traiteur-ouest.fr</strong> est édité par :</p>
            <ul>
              <li><strong>Raison sociale :</strong> Origine Traiteur Ouest</li>
              <li><strong>Forme juridique :</strong> Auto-entrepreneur / Entreprise individuelle</li>
              <li><strong>Responsable de publication :</strong> Manuel Ruiz</li>
              <li><strong>Téléphone :</strong> 06 12 34 56 78</li>
              <li><strong>Email :</strong> contact@origine-ouest.fr</li>
              <li><strong>Zone d'activité :</strong> Grand Ouest (Loire-Atlantique, Morbihan, Ille-et-Vilaine, Maine-et-Loire, Vendée)</li>
            </ul>
          </Section>

          <Section title="2. Hébergement">
            <p>Ce site est hébergé par :</p>
            <ul>
              <li><strong>Vercel Inc.</strong></li>
              <li>440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</li>
              <li>Site : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="border-b border-brown-400 hover:text-orange">vercel.com</a></li>
            </ul>
          </Section>

          <Section title="3. Propriété intellectuelle">
            <p>
              L'ensemble des contenus présents sur ce site (textes, photos, logos, visuels) est la propriété exclusive d'Origine Traiteur Ouest, sauf mention contraire. Toute reproduction, représentation, modification ou exploitation, totale ou partielle, de ces contenus est interdite sans autorisation préalable écrite.
            </p>
          </Section>

          <Section title="4. Responsabilité">
            <p>
              Origine Traiteur Ouest s'efforce de maintenir les informations de ce site à jour et exactes. Toutefois, nous ne saurions être tenus responsables des erreurs ou omissions dans les contenus, ni des dommages directs ou indirects résultant de l'utilisation du site.
            </p>
          </Section>

          <Section title="5. Données personnelles">
            <p>
              Les informations collectées via le formulaire de demande de devis sont utilisées exclusivement pour répondre à votre demande. Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification et de suppression de vos données. Pour exercer ces droits, contactez-nous à <strong>contact@origine-ouest.fr</strong>.
            </p>
            <p>Voir notre <Link href="/confidentialite" className="border-b border-brown-400 hover:text-orange">Politique de confidentialité</Link> pour plus de détails.</p>
          </Section>

          <Section title="6. Cookies">
            <p>
              Ce site n'utilise pas de cookies de traçage ou de ciblage publicitaire. Des cookies techniques strictement nécessaires au fonctionnement du site peuvent être déposés sans consentement préalable.
            </p>
          </Section>

          <Section title="7. Droit applicable">
            <p>
              Le présent site et ses mentions légales sont soumis au droit français. Tout litige relatif à son utilisation sera soumis à la compétence des tribunaux français.
            </p>
          </Section>

          <p className="mt-10 text-[13px] text-brown-300">Dernière mise à jour : juillet 2026</p>
        </article>
      </main>
      <Footer />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-9">
      <h2 className="mb-3 font-display text-[22px] font-semibold">{title}</h2>
      <div className="space-y-3 text-[15px] leading-[1.7] text-brown-500 [&_ul]:mt-2 [&_ul]:space-y-1 [&_ul]:pl-4 [&_ul]:list-disc">
        {children}
      </div>
    </section>
  );
}
