import Link from "next/link";

export function CtaBand() {
  return (
    <section className="flex justify-center bg-orange px-6 text-white sm:px-10">
      <div className="flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-10 py-[70px]">
        <h2 className="max-w-[620px] font-display text-[42px] font-semibold leading-[1.05]">
          Parlons de votre événement.
          <br />
          Recevez un devis personnalisé.
        </h2>
        <Link
          href="/devis"
          className="rounded-[2px] bg-brown-900 px-[34px] py-[18px] text-[15px] font-semibold tracking-[0.02em] whitespace-nowrap text-white transition-colors duration-200 hover:bg-brown-800"
        >
          Demander un devis →
        </Link>
      </div>
    </section>
  );
}
