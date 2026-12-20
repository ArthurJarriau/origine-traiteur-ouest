import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="flex justify-center bg-cream px-6 sm:px-10">
      <div className="grid w-full max-w-[1240px] grid-cols-1 items-center gap-[54px] py-[70px] pb-16 md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 text-[12.5px] font-semibold tracking-[0.28em] text-orange uppercase">
            Traiteur brasero · à domicile
          </div>
          <h1 className="mb-6 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.01em] sm:text-[66px]">
            La cuisine au feu de bois,
            <br />
            <em className="font-semibold text-orange not-italic">
              en spectacle
            </em>{" "}
            chez vous.
          </h1>
          <p className="mb-[34px] max-w-[480px] text-[17px] leading-[1.65] text-brown-500">
            Entrées, plats et desserts cuisinés minute sur brasero, devant vos
            convives. Pour vos mariages, anniversaires et grandes tablées dans
            tout le Grand Ouest.
          </p>
          <div className="flex flex-wrap items-center gap-[14px]">
            <Link
              href="/devis"
              className="rounded-[2px] bg-orange px-[30px] py-4 text-[14.5px] font-semibold tracking-[0.02em] text-white transition-colors duration-200 hover:bg-orange-hover"
            >
              Demander un devis
            </Link>
            <a
              href="#brasero"
              className="cursor-pointer border-b-[1.5px] border-brown-900 pb-[3px] text-[14.5px] font-medium text-brown-900 transition-colors duration-200 hover:text-orange"
            >
              Découvrir le brasero →
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] shadow-[0_30px_60px_-30px_rgba(34,28,24,0.5)]">
            <Image
              src="/images/accueil-brasero.webp"
              alt="Brasero — viande grillée à la flamme"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-[26px] -left-[26px] max-w-[200px] rounded-[3px] bg-brown-900 p-5 px-6 text-cream shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)]">
            <div className="font-display text-[34px] leading-none font-bold text-gold">
              400+
            </div>
            <div className="mt-[6px] text-[12.5px] tracking-[0.02em] text-brown-100">
              couverts servis sur un même événement
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
