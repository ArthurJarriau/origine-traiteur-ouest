import { EVENT_OPTIONS } from "@/lib/devis";

export function StepEvent({
  eventType,
  onChange,
}: {
  eventType: string;
  onChange: (eventType: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 1 / 7
      </div>
      <h3 className="mb-2 font-display text-[34px] font-semibold">
        Quel événement organisez-vous ?
      </h3>
      <p className="mb-8 text-[15px] text-brown-400">
        Sélectionnez le type de réception.
      </p>
      <div className="grid max-w-[520px] grid-cols-1 gap-[14px] sm:grid-cols-2">
        {EVENT_OPTIONS.map((option) => {
          const selected = option.label === eventType;
          return (
            <div
              key={option.label}
              onClick={() => onChange(option.label)}
              className="cursor-pointer rounded-[5px] border-[1.5px] px-5 py-[22px] transition-all duration-200 hover:border-orange"
              style={{
                borderColor: selected ? "#b5562f" : "rgba(34,28,24,.18)",
                backgroundColor: selected ? "rgba(181,86,47,.07)" : "#fff",
              }}
            >
              <div
                className="font-display text-[23px] font-semibold"
                style={{ color: selected ? "#b5562f" : "#221c18" }}
              >
                {option.label}
              </div>
              <div className="mt-1 text-[13px] text-brown-300">
                {option.desc}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
