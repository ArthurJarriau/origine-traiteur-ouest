import { GalleryLightbox } from "@/components/home/GalleryLightbox";

export function Gallery() {
  return (
    <section id="galerie" className="flex justify-center bg-cream-dark px-6 sm:px-10">
      <div className="w-full max-w-[1240px] py-19">
        <div className="mb-[34px] flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3.5 text-[12.5px] font-semibold tracking-[0.26em] text-orange uppercase">
              Galerie
            </div>
            <h2 className="font-display text-[38px] font-semibold">
              L&apos;expérience, capturée
            </h2>
          </div>
        </div>
        <GalleryLightbox />
      </div>
    </section>
  );
}
