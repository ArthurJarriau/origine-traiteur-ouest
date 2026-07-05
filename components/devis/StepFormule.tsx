const FORMULES = [
  {
    id: "degustation",
    title: "Formule Dégustation",
    tag: "Anniversaires & Réceptions",
    price: "Tarif sur devis",
    desc: "12 pièces cuites minute au brasero, servies en partage. Assortiment terre, mer et veggy, modifiable selon vos goûts.",
    highlights: ["Buffet de mignardises brasero", "Terres, mers & veggy", "12 pièces par personne"],
  },
  {
    id: "privilege",
    title: "Formule Privilège",
    tag: "Mariages & Grands Événements",
    price: "Tarif sur devis",
    desc: "Repas complet assis — entrées, pièce de bœuf Charolais maturée, fromage rôti et dessert au brasero.",
    highlights: ["Repas complet assis", "Côte de bœuf Charolais", "Service par nos chefs"],
    featured: true,
  },
  {
    id: "surmesure",
    title: "Sur-mesure",
    tag: "Toutes occasions",
    price: "Tarif sur devis",
    desc: "Vous avez une idée précise ? Nous construisons ensemble un menu adapté à votre budget, vos goûts et le nombre de convives.",
    highlights: ["Menu personnalisé", "Budget libre", "Conseil inclus"],
  },
];

export function StepFormule({
  formule,
  onChange,
}: {
  formule: string;
  onChange: (formule: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 2 / 7
      </div>
      <h3 className="mb-2 font-display text-[34px] font-semibold">
        Quelle formule vous correspond ?
      </h3>
      <p className="mb-8 text-[15px] text-brown-400">
        Sans engagement — vous pourrez préciser vos envies à l'étape suivante.
      </p>
      <div className="flex max-w-[600px] flex-col gap-[14px]">
        {FORMULES.map((f) => {
          const selected = f.id === formule;
          return (
            <div
              key={f.id}
              onClick={() => onChange(f.id)}
              className="cursor-pointer rounded-[5px] border-[1.5px] p-5 transition-all duration-200 hover:border-orange"
              style={{
                borderColor: selected ? "#b5562f" : "rgba(34,28,24,.18)",
                backgroundColor: selected ? "rgba(181,86,47,.06)" : "#fff",
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[10.5px] font-semibold tracking-[0.2em] text-brown-300 uppercase mb-1">
                    {f.tag}
                  </div>
                  <div
                    className="font-display text-[21px] font-semibold"
                    style={{ color: selected ? "#b5562f" : "#221c18" }}
                  >
                    {f.title}
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-brown-300">{f.price}</div>
                </div>
                {f.featured && (
                  <span className="flex-none rounded-[3px] bg-orange px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white">
                    Le plus demandé
                  </span>
                )}
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.55] text-brown-400">{f.desc}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {f.highlights.map((h) => (
                  <li
                    key={h}
                    className="rounded-[3px] px-2.5 py-1 text-[11.5px] font-medium"
                    style={{
                      backgroundColor: selected ? "rgba(181,86,47,.1)" : "rgba(34,28,24,.05)",
                      color: selected ? "#b5562f" : "#564c43",
                    }}
                  >
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
