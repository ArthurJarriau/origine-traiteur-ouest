import Image from "next/image";

const services = [
  {
    n: "01",
    title: "Les entrées",
    src: "/images/entree.webp",
    alt: "Entrées grillées au brasero",
    description:
      "Légumes de saison saisis, tartares au couteau, bouchées fumées et marinades parfumées.",
  },
  {
    n: "02",
    title: "Les plats",
    src: "/images/plat.webp",
    alt: "Pièce de charolais grillée à la flamme",
    description:
      "Pièces de charolais, volailles et poissons cuits à la flamme, tranchés devant vos convives.",
  },
  {
    n: "03",
    title: "Les desserts",
    src: null,
    alt: "Dessert flambé",
    description:
      "Fruits rôtis, douceurs caramélisées et gourmandises flambées, finies au brasero.",
  },
];

export function Services() {
  return (
    <section id="brasero" className="flex justify-center bg-brown-900 px-6 text-cream sm:px-10">
      <div className="w-full max-w-[1240px] py-[84px]">
        <div className="mb-[54px] text-center">
          <div className="mb-4 text-[12.5px] font-semibold tracking-[0.26em] text-gold uppercase">
            Tout au brasero
          </div>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.01em] sm:text-[44px]">
            De l&apos;entrée au dessert, au feu de bois
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-[30px] sm:grid-cols-3">
          {services.map((service) => (
            <div key={service.n}>
              <div className="relative mb-[22px] aspect-[3/2] overflow-hidden rounded-[3px]">
              {service.src ? (
                <Image
                  src={service.src}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center text-center text-[11px] tracking-[0.15em] text-[#8a7860] uppercase"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #2a221c 0 14px, #322820 14px 28px)",
                  }}
                >
                  {service.alt}
                </div>
              )}
            </div>
              <div className="font-display text-sm font-semibold tracking-[0.18em] text-gold uppercase">
                {service.n}
              </div>
              <h3 className="mt-[6px] mb-[10px] font-display text-[27px] font-semibold">
                {service.title}
              </h3>
              <p className="text-[14.5px] leading-[1.62] text-brown-footer">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
