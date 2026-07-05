import Link from "next/link";

const stripePattern = {
  backgroundImage:
    "repeating-linear-gradient(45deg, #e3d6c0 0 14px, #ece1cf 14px 28px)",
};

export function Events() {
  return (
    <section id="evenements" className="flex justify-center bg-cream px-6 sm:px-10">
      <div className="grid w-full max-w-[1240px] grid-cols-1 items-center gap-[54px] py-20 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <div className="mb-[18px] text-[12.5px] font-semibold tracking-[0.26em] text-orange uppercase">
            Pour quels événements ?
          </div>
          <h2 className="mb-[18px] font-display text-4xl font-semibold leading-[1.08] sm:text-[40px]">
            Vos plus beaux moments,
            <br />
            autour du feu
          </h2>
          <p className="mb-[26px] text-[15.5px] leading-[1.65] text-brown-400">
            Du dîner de mariage à l&apos;anniversaire en famille, nous
            adaptons la formule, le menu et le nombre de braseros à votre
            réception.
          </p>
          <Link
            href="/devis"
            className="inline-flex cursor-pointer items-center rounded-[2px] border-[1.5px] border-brown-900 px-[26px] py-[14px] text-sm font-semibold transition-colors duration-200 hover:bg-brown-900 hover:text-cream"
          >
            Composer ma prestation
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-[18px]">
          <div
            className="flex aspect-square items-end rounded-[3px] p-5 font-display text-2xl font-semibold text-[#5a4f43]"
            style={stripePattern}
          >
            Mariages
          </div>
          <div className="mt-8 flex aspect-square items-end rounded-[3px] bg-brown-900 p-5 font-display text-2xl font-semibold text-gold">
            Anniversaires
          </div>
          <div className="flex aspect-square items-end rounded-[3px] bg-orange p-5 font-display text-2xl font-semibold text-white">
            Réceptions privées
          </div>
          <div
            className="mt-8 flex aspect-square items-end rounded-[3px] p-5 font-display text-2xl font-semibold text-[#5a4f43]"
            style={stripePattern}
          >
            Grandes tablées
          </div>
        </div>
      </div>
    </section>
  );
}
