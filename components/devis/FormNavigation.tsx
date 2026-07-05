export function FormNavigation({
  step,
  totalSteps = 7,
  onPrev,
  onNext,
  onSubmit,
  submitting = false,
  canContinue = true,
}: {
  step: number;
  totalSteps?: number;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
  submitting?: boolean;
  canContinue?: boolean;
}) {
  const isLastStep = step === totalSteps;

  return (
    <div className="mt-11 flex items-center justify-between border-t border-brown-900/10 pt-7">
      <button
        type="button"
        onClick={onPrev}
        disabled={step === 1}
        className="cursor-pointer bg-transparent py-2 text-[14.5px] font-medium disabled:cursor-default"
        style={{ color: step === 1 ? "rgba(34,28,24,.25)" : "#221c18" }}
      >
        ← Précédent
      </button>
      {isLastStep ? (
        <button
          type="button"
          onClick={onSubmit}
          disabled={submitting}
          className="cursor-pointer rounded-[3px] bg-orange px-[34px] py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-orange-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Envoi…" : "Envoyer ma demande"}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={!canContinue}
          className="cursor-pointer rounded-[3px] bg-orange px-[34px] py-4 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-orange-hover disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continuer →
        </button>
      )}
    </div>
  );
}
