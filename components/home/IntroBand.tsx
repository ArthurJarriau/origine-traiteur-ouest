export function IntroBand() {
  return (
    <section id="histoire" className="flex justify-center bg-cream-dark px-6 sm:px-10">
      <div className="grid w-full max-w-[1240px] grid-cols-1 items-center gap-[60px] py-16 md:grid-cols-2">
        <div className="text-[12.5px] font-semibold tracking-[0.26em] text-orange uppercase">
          Qui sommes-nous ?
        </div>
        <p className="font-display text-[29px] leading-[1.32] font-medium text-brown-700">
          Spécialistes du{" "}
          <em className="font-medium text-orange not-italic">brasero</em>,
          nous préparons une cuisine simple, fraîche et conviviale —
          directement devant vos invités. Du charolais local, des cuissons
          minute, et beaucoup de générosité.
        </p>
      </div>
    </section>
  );
}
