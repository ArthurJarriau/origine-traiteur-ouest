import { Input, Label } from "@/components/ui/Input";

export function StepDateTime({
  date,
  guests,
  onDateChange,
  onGuestsChange,
}: {
  date: string;
  guests: number;
  onDateChange: (date: string) => void;
  onGuestsChange: (guests: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 text-[13px] font-medium text-brown-200">
        Étape 3 / 7
      </div>
      <h3 className="mb-8 font-display text-[34px] font-semibold">
        Date &amp; nombre de convives
      </h3>
      <div className="flex max-w-[520px] flex-col gap-[26px]">
        <div>
          <Label>Date de l&apos;événement</Label>
          <Input
            type="date"
            value={date}
            onChange={(e) => onDateChange(e.target.value)}
          />
        </div>
        <div>
          <Label>Nombre de convives</Label>
          <div className="flex items-center gap-[14px]">
            <button
              type="button"
              onClick={() => onGuestsChange(Math.max(10, guests - 10))}
              className="h-12 w-12 cursor-pointer rounded-[4px] border-[1.5px] border-brown-900/20 bg-white text-[22px] text-brown-900"
            >
              −
            </button>
            <div className="min-w-[90px] text-center font-display text-[38px] font-semibold">
              {guests}
            </div>
            <button
              type="button"
              onClick={() => onGuestsChange(guests + 10)}
              className="h-12 w-12 cursor-pointer rounded-[4px] border-[1.5px] border-brown-900/20 bg-white text-[22px] text-brown-900"
            >
              +
            </button>
            <span className="ml-1.5 text-sm text-brown-300">personnes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
