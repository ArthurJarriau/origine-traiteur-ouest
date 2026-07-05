export function Footer() {
  return (
    <footer className="flex justify-center bg-brown-800 px-6 text-brown-footer sm:px-10">
      <div className="w-full max-w-[1240px] py-16 pb-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[rgba(205,191,174,0.16)] pb-11 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="font-display text-[22px] font-bold tracking-[0.02em] text-cream">
              ORIGINE TRAITEUR <span className="text-gold">OUEST</span>
            </div>
            <p className="mt-4 max-w-[300px] text-[13.5px] leading-[1.65]">
              Traiteur brasero, cuisine minute au feu de bois pour vos
              événements dans tout le Grand Ouest.
            </p>
          </div>
          <div>
            <div className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              Contact
            </div>
            <div className="text-[13.5px] leading-[2]">
              06 12 34 56 78
              <br />
              contact@origine-ouest.fr
              <br />
              Instagram · Facebook
            </div>
          </div>
          <div>
            <div className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              Zones
            </div>
            <div className="text-[13.5px] leading-[2]">
              Loire-Atlantique
              <br />
              Morbihan · Ille-et-Vilaine
              <br />
              Maine-et-Loire · Vendée
            </div>
          </div>
          <div>
            <div className="mb-4 text-xs font-semibold tracking-[0.18em] text-gold uppercase">
              Menu
            </div>
            <div className="text-[13.5px] leading-[2]">
              Notre histoire
              <br />
              Le brasero
              <br />
              Galerie · Contact
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 pt-6 text-xs text-brown-footer-dim">
          <span>© 2026 Origine Traiteur Ouest</span>
          <span className="flex gap-4">
            <a href="/mentions-legales" className="transition-colors hover:text-cream">Mentions légales</a>
            <a href="/confidentialite" className="transition-colors hover:text-cream">Confidentialité</a>
          </span>
        </div>
        <div className="pt-3 text-center text-[11px] text-brown-footer-dim">
          Site réalisé par{" "}
          <a
            href="https://ja-dev.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cream"
          >
            ja-dev.fr
          </a>
        </div>
      </div>
    </footer>
  );
}
