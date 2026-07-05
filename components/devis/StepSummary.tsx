import { DevisState } from "@/lib/devis";

function formatDate(date: string) {
  if (!date) return null;
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function StepSummary({ state }: { state: DevisState }) {
  const formattedDate = formatDate(state.date);
  const location = [state.venue, state.city].filter(Boolean).join(", ");

  const formuleLabel: Record<string, string> = {
    degustation: "Formule Dégustation",
    privilege: "Formule Privilège",
    surmesure: "Sur-mesure",
  };

  const rows = [
    { label: "Événement", value: state.eventType },
    { label: "Formule", value: formuleLabel[state.formule] ?? state.formule },
    { label: "Convives", value: `${state.guests} personnes` },
    { label: "Date", value: formattedDate ?? "À préciser" },
    { label: "Lieu", value: location || "À préciser" },
  ];

  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 7 / 7
      </div>
      <h3 className="mb-7 font-display text-[34px] font-semibold">
        Récapitulatif de votre demande
      </h3>
      <div className="max-w-[560px] overflow-hidden rounded-[6px] border border-brown-900/12 bg-white">
        {rows.map((row, i) => (
          <div
            key={row.label}
            className={`flex justify-between px-[22px] py-4 ${
              i < rows.length - 1 ? "border-b border-brown-900/8" : ""
            }`}
          >
            <span className="text-sm text-brown-300">{row.label}</span>
            <span
              className="text-sm font-semibold"
              style={{
                color: row.value === "À préciser" ? "#9a8c75" : undefined,
              }}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
