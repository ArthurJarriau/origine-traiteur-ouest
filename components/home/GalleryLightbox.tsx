"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const tiles = [
  { src: "/images/accueil-brasero.webp", alt: "Brasero en action" },
  { src: "/images/entree.webp", alt: "Entrées grillées" },
  { src: "/images/galerie-presta.webp", alt: "Prestation traiteur" },
  { src: "/images/galerie-pieces-boeuf.webp", alt: "Pièces de bœuf" },
  { src: "/images/plat.webp", alt: "Plat au brasero" },
];

export function GalleryLightbox() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(() =>
    setIndex((i) => (i === null ? null : (i - 1 + tiles.length) % tiles.length)), []);
  const next = useCallback(() =>
    setIndex((i) => (i === null ? null : (i + 1) % tiles.length)), []);

  useEffect(() => {
    if (index === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, close, prev, next]);

  useEffect(() => {
    document.body.style.overflow = index !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [index]);

  return (
    <>
      {/* Grid */}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 [grid-auto-rows:150px]">
        {tiles.map((tile, i) => (
          <button
            key={tile.src}
            onClick={() => setIndex(i)}
            className={`group relative overflow-hidden rounded-[3px] focus:outline-none ${
              i === 0 ? "row-span-2" : i === 2 ? "col-span-2" : ""
            }`}
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-brown-900/0 transition-colors duration-300 group-hover:bg-brown-900/20" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {index !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brown-900/90 backdrop-blur-sm"
          onClick={close}
        >
          {/* Close */}
          <button
            onClick={close}
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/25"
            aria-label="Fermer"
          >
            ✕
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white text-xl transition-colors hover:bg-white/25 sm:left-8"
            aria-label="Précédent"
          >
            ←
          </button>

          {/* Image */}
          <div
            className="relative mx-24 max-h-[85vh] w-full max-w-4xl"
            style={{ aspectRatio: "auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[80vh] w-full">
              <Image
                src={tiles[index].src}
                alt={tiles[index].alt}
                fill
                className="object-contain"
                priority
              />
            </div>
            <p className="mt-3 text-center text-sm tracking-[0.08em] text-white/60">
              {tiles[index].alt} — {index + 1} / {tiles.length}
            </p>
          </div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white text-xl transition-colors hover:bg-white/25 sm:right-8"
            aria-label="Suivant"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}
