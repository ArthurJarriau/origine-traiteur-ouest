import { Textarea } from "@/components/ui/Input";

export function StepDetails({
  details,
  onChange,
}: {
  details: string;
  onChange: (details: string) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 5 / 7
      </div>
      <h3 className="mb-2 font-display text-[34px] font-semibold">
        Parlez-nous de vos envies
      </h3>
      <p className="mb-7 text-[15px] text-brown-400">
        Formule souhaitée, régimes particuliers, ambiance, budget
        approximatif…
      </p>
      <Textarea
        placeholder="Décrivez votre projet…"
        value={details}
        onChange={(e) => onChange(e.target.value)}
        className="max-w-[560px] min-h-[170px]"
      />
    </div>
  );
}
