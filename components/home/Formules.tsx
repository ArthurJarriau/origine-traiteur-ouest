import Link from "next/link";

const degustation = {
  tag: "Anniversaires & Réceptions",
  title: "Formule Dégustation",
  subtitle: "Sur devis · tarif personnalisé",
  description:
    "Une proposition de 12 pièces cuites minute au brasero, servies en partage devant vos convives. Modifiable selon vos goûts et les arrivages de saison.",
  categories: [
    {
      label: "Terre",
      items: [
        "Tataki de bœuf Charolais minute, sésame au wasabi et oignons nouveaux",
        "Brochette de poulet Satay",
        "Croque-monsieur de luxe jambon cru et crème truffée",
        "Aiguillettes de canard teriyaki",
        "Divers effilochés — bœuf, porc ou poulet",
      ],
    },
    {
      label: "Mer",
      items: [
        "Anneaux d'encornets ail et persil",
        "Gambas flambées au pastis",
        "Tentacule de poulpe à la méditerranéenne",
      ],
    },
    {
      label: "Veggy",
      items: [
        "Carottes nouvelles confites au miel et crémeux balsamique",
        "Asperges croquantes au sésame",
        "Mini maïs aux épices fumées et paprika",
        "Champignons farcis",
      ],
    },
  ],
  note: "La proposition est modifiable à souhait. Il est possible de changer certaines mignardises en fonction de vos goûts.",
};

const prestige = {
  tag: "Mariages & Grands Événements",
  badge: "Le plus demandé",
  title: "Formule Privilège",
  subtitle: "Sur devis · tarif personnalisé",
  description:
    "Un repas complet assis, servi par nos chefs sur place. Entrées froides et chaudes, plat principal, fromage et dessert au brasero.",
  menu: [
    {
      label: "Entrées",
      items: [
        "Gambas flambées au pastis",
        "Croque-monsieur de luxe jambon cru et crème truffée",
        "Mini maïs aux épices fumées et paprika",
      ],
    },
    {
      label: "Plat",
      items: [
        "Côte de bœuf Charolais (Maturée 14 jours minimum), marinée à l'huile d'olive et fleur de thym",
        "Pommes de terre en persillade",
      ],
    },
    {
      label: "Fromage",
      items: ["Camembert AOP farci, rôti sur brasero"],
    },
    {
      label: "Dessert",
      items: [
        "Ananas caramélisé au miel",
        "Brioche perdue sur brasero, chantilly vanille et caramel au beurre salé",
      ],
    },
  ],
  note: "D'autres pièces de viande sont possibles : tomahawk, faux-filet, magret, saumon, thon…",
};

export function Formules() {
  return (
    <section id="formules" className="flex justify-center bg-cream px-6 sm:px-10">
      <div className="w-full max-w-[1240px] py-[84px]">
        {/* Header */}
        <div className="mb-[54px] text-center">
          <div className="mb-4 text-[12.5px] font-semibold tracking-[0.26em] text-orange uppercase">
            Nos formules
          </div>
          <h2 className="mb-4 font-display text-4xl font-semibold tracking-[-0.01em] sm:text-[44px]">
            Deux formules, une même générosité
          </h2>
          <p className="mx-auto max-w-[540px] text-[15px] leading-[1.65] text-brown-400">
            Produits locaux et de saison, plats cuisinés minute au brasero devant
            vos convives. Les menus s'adaptent aux régimes vegan, végétarien et
            halal sur demande.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Dégustation */}
          <div className="flex flex-col rounded-[6px] border border-brown-900/10 bg-white p-8 sm:p-10">
            <div className="mb-5">
              <div className="mb-3 text-[11px] font-semibold tracking-[0.24em] text-brown-300 uppercase">
                {degustation.tag}
              </div>
              <h3 className="font-display text-[32px] font-semibold leading-tight">
                {degustation.title}
              </h3>
              <p className="mt-1 text-[13px] text-brown-300">{degustation.subtitle}</p>
            </div>
            <p className="mb-7 text-[14.5px] leading-[1.65] text-brown-500">
              {degustation.description}
            </p>

            <div className="space-y-6">
              {degustation.categories.map((cat) => (
                <div key={cat.label}>
                  <div className="mb-2 font-display text-[18px] font-semibold text-brown-700">
                    {cat.label}
                  </div>
                  <ul className="space-y-1.5">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-brown-500">
                        <span className="mt-[5px] h-[5px] w-[5px] flex-none rounded-full bg-orange" />
                        {item}
                        {(item.toLowerCase().includes("bœuf") || item.toLowerCase().includes("poulpe")) && (
                          <span className="ml-1 self-start rounded-[3px] bg-orange/10 px-1.5 py-[1px] text-[10px] font-semibold tracking-wide text-orange">
                            Prestige
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-auto pt-6 text-[12px] italic leading-[1.6] text-brown-300">
              {degustation.note}
            </p>

            <Link
              href="/devis?formule=degustation"
              className="mt-6 flex items-center justify-center rounded-[3px] border-[1.5px] border-brown-900 px-6 py-3.5 text-[13.5px] font-semibold transition-colors duration-200 hover:bg-brown-900 hover:text-cream"
            >
              Choisir cette formule
            </Link>
          </div>

          {/* Privilège */}
          <div className="relative flex flex-col rounded-[6px] bg-brown-900 p-8 text-cream sm:p-10">
            <div className="absolute right-8 top-8 rounded-[3px] bg-orange px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white">
              Le plus demandé
            </div>
            <div className="mb-5">
              <div className="mb-3 text-[11px] font-semibold tracking-[0.24em] text-gold uppercase">
                {prestige.tag}
              </div>
              <h3 className="font-display text-[32px] font-semibold leading-tight text-cream">
                {prestige.title}
              </h3>
              <p className="mt-1 text-[13px] text-brown-footer-dim">{prestige.subtitle}</p>
            </div>
            <p className="mb-7 text-[14.5px] leading-[1.65] text-brown-footer">
              {prestige.description}
            </p>

            <div className="space-y-5">
              {prestige.menu.map((course) => (
                <div key={course.label}>
                  <div className="mb-1.5 font-display text-[18px] font-semibold text-gold">
                    {course.label}
                  </div>
                  <ul className="space-y-1.5">
                    {course.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13.5px] leading-[1.5] text-brown-footer">
                        <span className="mt-[5px] h-[5px] w-[5px] flex-none rounded-full bg-gold" />
                        {item}
                        {item.toLowerCase().includes("charolais") && (
                          <span className="ml-1 self-start rounded-[3px] bg-gold/20 px-1.5 py-[1px] text-[10px] font-semibold tracking-wide text-gold">
                            Prestige
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-auto pt-6 text-[12px] italic leading-[1.6] text-brown-footer-dim">
              {prestige.note}
            </p>

            <Link
              href="/devis?formule=privilege"
              className="mt-6 flex items-center justify-center rounded-[3px] bg-orange px-6 py-3.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-orange-hover"
            >
              Choisir cette formule
            </Link>
          </div>
        </div>

        {/* Sur-mesure */}
        <p className="mt-8 text-center text-[14px] text-brown-400">
          Une envie particulière ?{" "}
          <Link href="/devis" className="border-b border-brown-400 pb-[1px] transition-colors hover:text-orange hover:border-orange">
            Nous composons aussi une formule sur-mesure
          </Link>
          , selon vos goûts et votre budget.
        </p>

      </div>
    </section>
  );
}
