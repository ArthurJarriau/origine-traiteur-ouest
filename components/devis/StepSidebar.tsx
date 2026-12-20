import { STEP_LABELS, DevisState, isStepValid } from "@/lib/devis";

export function StepSidebar({
  step,
  state,
  onGoToStep,
}: {
  step: number;
  state: DevisState;
  onGoToStep: (step: number) => void;
}) {
  // Calcule jusqu'à quelle étape l'utilisateur peut naviguer
  function maxReachableStep(): number {
    let max = 1;
    for (let s = 1; s <= STEP_LABELS.length; s++) {
      max = s;
      if (!isStepValid({ ...state, step: s })) break;
    }
    return max;
  }
  const reachable = maxReachableStep();
  return (
    <aside className="border-r border-brown-900/10 py-[54px] pr-11 pb-[54px]">
      <div className="mb-3 text-xs font-semibold tracking-[0.26em] text-orange uppercase">
        Demande de devis
      </div>
      <h2 className="mb-9 font-display text-[32px] font-semibold leading-[1.1]">
        Composons votre prestation brasero
      </h2>
      <div className="flex flex-col gap-1">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const isActive = n === step;
          const isDone = n < step;
          const isLocked = n > reachable;
          return (
            <div
              key={label}
              onClick={() => !isLocked && onGoToStep(n)}
              className={`flex items-center gap-[14px] rounded-[4px] px-3 py-[11px] transition-colors duration-200 ${isLocked ? "cursor-not-allowed opacity-40" : "cursor-pointer"}`}
              style={{
                backgroundColor: isActive ? "rgba(181,86,47,.09)" : "transparent",
              }}
            >
              <div
                className="flex h-7 w-7 flex-none items-center justify-center rounded-full border-[1.5px] text-[13px] font-semibold"
                style={{
                  borderColor:
                    isActive || isDone ? "#b5562f" : "rgba(34,28,24,.25)",
                  backgroundColor: isDone || isActive ? "#b5562f" : "transparent",
                  color: isActive || isDone ? "#fff" : "#9a8c75",
                }}
              >
                {n}
              </div>
              <span
                className="text-sm font-medium"
                style={{
                  color: isActive
                    ? "#221c18"
                    : isDone
                      ? "#564c43"
                      : "#9a8c75",
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-[38px] rounded-[4px] bg-cream-dark p-[18px] text-[13px] leading-[1.6] text-brown-400">
        <strong className="text-brown-900">Réponse sous 48 h.</strong>
        <br />
        Devis gratuit et sans engagement.
      </div>
    </aside>
  );
}
