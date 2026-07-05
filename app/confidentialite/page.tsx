import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Origine Traiteur Ouest",
  description: "Politique de confidentialité et traitement des données personnelles du site Origine Traiteur Ouest.",
  robots: { index: false, follow: false },
};

export default function Confidentialite() {
  return (
    <div className="bg-cream text-brown-900">
      <Header />
      <main className="flex justify-center px-6 sm:px-10">
        <article className="w-full max-w-[760px] py-[80px]">
          <h1 className="mb-10 font-display text-[42px] font-semibold">Politique de confidentialité</h1>

          <Section title="1. Responsable du traitement">
            <p>
              Le responsable du traitement des données collectées sur ce site est :<br />
              <strong>Origine Traiteur Ouest</strong> — Manuel Ruiz<br />
              Email : contact@origine-ouest.fr · Tél. : 06 12 34 56 78
            </p>
          </Section>

          <Section title="2. Données collectées">
            <p>Lors d'une demande de devis via le formulaire en ligne, nous collectons les informations suivantes :</p>
            <ul>
              <li>Nom et prénom</li>
              <li>Adresse email</li>
              <li>Numéro de téléphone</li>
              <li>Type d'événement, date, lieu, nombre de convives</li>
              <li>Informations complémentaires saisies librement</li>
            </ul>
            <p>Aucune donnée bancaire n'est collectée sur ce site.</p>
          </Section>

          <Section title="3. Finalité du traitement">
            <p>Les données collectées sont utilisées exclusivement pour :</p>
            <ul>
              <li>Répondre à votre demande de devis</li>
              <li>Vous contacter afin de préciser votre projet</li>
              <li>Établir une proposition commerciale personnalisée</li>
            </ul>
            <p>Vos données ne sont ni vendues, ni cédées, ni partagées avec des tiers à des fins commerciales.</p>
          </Section>

          <Section title="4. Base légale">
            <p>
              Le traitement est fondé sur votre <strong>consentement</strong> (article 6.1.a du RGPD), exprimé par l'envoi volontaire du formulaire de demande de devis, et sur l'<strong>exécution de mesures précontractuelles</strong> (article 6.1.b du RGPD).
            </p>
          </Section>

          <Section title="5. Durée de conservation">
            <p>
              Vos données sont conservées pendant une durée maximale de <strong>3 ans</strong> à compter de votre dernière demande ou prise de contact. Au-delà, elles sont supprimées ou anonymisées.
            </p>
          </Section>

          <Section title="6. Destinataires des données">
            <p>
              Les données sont transmises par email via le service <strong>Resend</strong> (Resend Inc., hébergé aux États-Unis) dans le cadre de l'acheminement des demandes de devis. Resend agit en qualité de sous-traitant au sens du RGPD. Aucun autre tiers n'a accès à vos données.
            </p>
          </Section>

          <Section title="7. Vos droits">
            <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez des droits suivants :</p>
            <ul>
              <li><strong>Droit d'accès</strong> : obtenir une copie de vos données personnelles</li>
              <li><strong>Droit de rectification</strong> : corriger des données inexactes</li>
              <li><strong>Droit à l'effacement</strong> : demander la suppression de vos données</li>
              <li><strong>Droit d'opposition</strong> : vous opposer au traitement</li>
              <li><strong>Droit à la limitation</strong> : demander la suspension du traitement</li>
              <li><strong>Droit à la portabilité</strong> : recevoir vos données dans un format structuré</li>
            </ul>
            <p>
              Pour exercer ces droits, contactez-nous par email à <strong>contact@origine-ouest.fr</strong>. Nous nous engageons à répondre dans un délai d'un mois.
            </p>
            <p>
              En cas de réclamation, vous pouvez vous adresser à la <strong>CNIL</strong> (Commission Nationale de l'Informatique et des Libertés) : <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="border-b border-brown-400 hover:text-orange">www.cnil.fr</a>.
            </p>
          </Section>

          <Section title="8. Sécurité">
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte ou divulgation. Les transmissions s'effectuent via des connexions sécurisées (HTTPS).
            </p>
          </Section>

          <Section title="9. Cookies">
            <p>
              Ce site n'utilise pas de cookies de mesure d'audience, de publicité ou de réseaux sociaux. Seuls des cookies strictement nécessaires au fonctionnement technique du site peuvent être présents ; ils ne nécessitent pas de consentement préalable conformément aux lignes directrices de la CNIL.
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
