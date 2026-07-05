export function ProgressBar({ step }: { step: number }) {
  const pct = Math.round((step / 7) * 100);

  return (
    <div className="mb-10 h-1 overflow-hidden rounded-full bg-brown-900/10">
      <div
        className="h-full rounded-full bg-orange transition-[width] duration-350 ease-in-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
