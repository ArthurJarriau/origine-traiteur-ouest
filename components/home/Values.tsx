const values = [
  {
    title: "Producteurs & primeurs locaux",
    description:
      "Viandes charolaises, légumes et poissons sélectionnés chez nos partenaires du Grand Ouest.",
  },
  {
    title: "Recettes de nos grands-mères, revisitées",
    description:
      "Des plats ancrés dans la tradition, sublimés par la cuisson au feu de bois et des associations modernes.",
  },
  {
    title: "Vegan, végé, halal — sur demande",
    description:
      "Nous adaptons chaque menu à vos convives. Précisez vos besoins lors de votre demande de devis.",
  },
];

export function Values() {
  return (
    <section className="flex justify-center bg-cream px-6 sm:px-10">
      <div className="w-full max-w-[1240px] py-[72px]">
        <div className="grid grid-cols-1 border-t border-brown-900/14 sm:grid-cols-3">
          {values.map((value, i) => (
            <div
              key={value.title}
              className={`pt-10 ${
                i < values.length - 1
                  ? "pr-0 sm:border-r sm:border-brown-900/14 sm:pr-[30px]"
                  : ""
              } ${i > 0 ? "sm:pl-[30px]" : ""}`}
            >
              <div className="mb-3 h-[3px] w-[28px] rounded-full bg-orange" />
              <div className="mb-2 text-lg font-semibold">{value.title}</div>
              <div className="text-sm leading-[1.6] text-brown-400">
                {value.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
