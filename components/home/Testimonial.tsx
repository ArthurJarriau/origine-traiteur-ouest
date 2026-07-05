export function Testimonial() {
  return (
    <section className="flex justify-center bg-cream px-6 sm:px-10">
      <div className="mx-auto w-full max-w-[1000px] py-[84px] text-center">
        <div className="mb-[26px] text-[12.5px] font-semibold tracking-[0.26em] text-orange uppercase">
          Ils parlent de nous
        </div>
        <p className="mb-7 text-wrap-balance font-display text-[33px] leading-[1.42] text-brown-700 italic">
          « Original, généreux et spectaculaire. Nos invités en parlent
          encore — la viande était parfaite et l&apos;ambiance autour du
          brasero, magique. »
        </p>
        <div className="text-sm font-semibold tracking-[0.04em]">
          Charlotte M.{" "}
          <span className="font-normal text-brown-200">
            — Mariage, Loire-Atlantique
          </span>
        </div>
      </div>
    </section>
  );
}
