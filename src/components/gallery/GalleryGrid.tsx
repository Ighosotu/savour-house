"use client";

import { useState, useEffect, useCallback } from "react";
import { images } from "@/lib/images";

interface GalleryImage {
  src: string;
  alt: string;
  category: "Dishes" | "Interiors" | "Dining" | "Chef" | "Drinks";
  tall?: boolean;
}

const GALLERY: GalleryImage[] = [
  { src: images.heroJollof.primary, alt: "Beautifully plated Nigerian jollof rice with grilled chicken", category: "Dishes", tall: true },
  { src: images.dishJollof.primary, alt: "Nigerian jollof rice, the chef's special", category: "Dishes" },
  { src: images.dishSuya.primary, alt: "Spiced beef suya skewers with onions", category: "Dishes", tall: true },
  { src: images.dishTilapia.primary, alt: "Grilled tilapia seasoned with African spices", category: "Dishes" },
  { src: images.dishEgusi.primary, alt: "Egusi soup with pounded yam", category: "Dishes", tall: true },
  { src: images.dishWaakye.primary, alt: "Ghanaian waakye with traditional accompaniments", category: "Dishes" },
  { src: images.dishOfada.primary, alt: "Ofada rice with ayamase green pepper sauce", category: "Dishes", tall: true },
  { src: images.dishPuffPuff.primary, alt: "Golden puff puff, a West African street treat", category: "Dishes" },
  { src: images.dishAkara.primary, alt: "Crispy akara bean cakes", category: "Dishes", tall: true },
  { src: images.dishPepperSoup.primary, alt: "Aromatic catfish pepper soup", category: "Dishes" },
  { src: images.dishFriedRice.primary, alt: "Nigerian fried rice with vegetables", category: "Dishes", tall: true },
  { src: images.dishEfoRiro.primary, alt: "Rich efo riro spinach stew", category: "Dishes" },
  { src: images.dishBanga.primary, alt: "Banga soup from the Niger Delta", category: "Dishes", tall: true },
  { src: images.dishBanku.primary, alt: "Ghanaian banku with grilled tilapia", category: "Dishes" },
  { src: images.dishYassa.primary, alt: "Senegalese chicken yassa with onions", category: "Dishes", tall: true },
  { src: images.dishZobo.primary, alt: "Hibiscus zobo drink with ginger", category: "Drinks" },
  { src: images.dishChapman.primary, alt: "Nigerian chapman cocktail", category: "Drinks", tall: true },

  { src: images.interiorWarm.primary, alt: "Warm, elegant restaurant interior with ambient lighting", category: "Interiors", tall: true },
  { src: images.interiorWarm.alts?.[0] ?? images.interiorWarm.primary, alt: "Natural textures and warm wood in the dining room", category: "Interiors" },
  { src: images.diningRoomElegant.primary, alt: "The elegant dining room at Savour House", category: "Interiors", tall: true },
  { src: images.tableSetting.primary, alt: "An elegant table set for guests", category: "Interiors" },

  { src: images.peopleDining.primary, alt: "Friends enjoying dinner together at Savour House", category: "Dining", tall: true },
  { src: images.tableSetting.alts?.[0] ?? images.tableSetting.primary, alt: "A beautifully arranged dinner table", category: "Dining" },
  { src: images.tableSetting.alts?.[1] ?? images.tableSetting.primary, alt: "Candlelit table setting for an intimate dinner", category: "Dining", tall: true },

  { src: images.chefCooking.primary, alt: "A chef preparing a traditional African dish", category: "Chef", tall: true },
  { src: images.chefCooking.alts?.[0] ?? images.chefCooking.primary, alt: "Hands at work in the Savour House kitchen", category: "Chef" },
  { src: images.chefPortrait.primary, alt: "Head Chef Adaeze Okonkwo (fictional portrait)", category: "Chef", tall: true },
  { src: images.foodPrep.primary, alt: "Chef's hands preparing fresh ingredients", category: "Chef" },

  { src: images.spicesIngredients.primary, alt: "A flat lay of African spices and ingredients", category: "Chef", tall: true },
];

const CATEGORIES = ["All", "Dishes", "Interiors", "Dining", "Chef", "Drinks"] as const;

export default function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const nextImage = useCallback(
    () => setLightbox((i) => (i === null ? i : (i + 1) % filtered.length)),
    [filtered.length]
  );
  const prevImage = useCallback(
    () => setLightbox((i) => (i === null ? i : (i - 1 + filtered.length) % filtered.length)),
    [filtered.length]
  );

  // Keyboard navigation
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, closeLightbox, nextImage, prevImage]);

  return (
    <>
      {/* Category filters */}
      <div className="bg-cream-light border-b border-cream-dark sticky top-16 lg:top-[72px] z-30 backdrop-blur-sm">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-4">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`text-[11px] uppercase tracking-[0.14em] font-medium px-3.5 py-2 border transition-all ${
                    active
                      ? "bg-forest text-cream border-forest"
                      : "bg-transparent text-charcoal-muted border-cream-dark hover:border-forest hover:text-forest"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <span className="ml-auto text-xs text-charcoal-muted self-center hidden sm:block">
              {filtered.length} images
            </span>
          </div>
        </div>
      </div>

      {/* Masonry grid */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 lg:gap-6 [column-fill:_balance]">
          {filtered.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              onClick={() => setLightbox(i)}
              className="group block mb-4 lg:mb-6 w-full overflow-hidden bg-cream-dark relative focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-cream"
              aria-label={`Open image: ${img.alt}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-110 ${
                  img.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-forest-dark/0 group-hover:bg-forest-dark/35 transition-colors duration-500 flex items-end p-5 opacity-0 group-hover:opacity-100">
                <div className="text-left">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-gold font-semibold">
                    {img.category}
                  </span>
                  <p className="text-cream text-sm mt-1 leading-snug">{img.alt}</p>
                </div>
              </div>
              {/* Expand icon */}
              <div className="absolute top-4 right-4 w-9 h-9 bg-cream/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-forest" aria-hidden="true">
                  <path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-serif text-2xl text-forest">No images in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] bg-forest-dark/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-[fade-in_0.3s_ease-out_forwards]"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-cream hover:text-gold transition-colors"
            aria-label="Close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Previous */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 sm:left-8 w-12 h-12 flex items-center justify-center text-cream hover:text-gold transition-colors"
            aria-label="Previous image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Image */}
          <figure
            className="max-w-5xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              className="max-w-full max-h-[78vh] object-contain"
            />
            <figcaption className="mt-4 text-center">
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold font-semibold">
                {filtered[lightbox].category}
              </span>
              <p className="text-cream/80 text-sm mt-1.5 max-w-2xl">{filtered[lightbox].alt}</p>
              <p className="text-cream/40 text-xs mt-2">
                {lightbox + 1} / {filtered.length} · Use ← → to navigate, Esc to close
              </p>
            </figcaption>
          </figure>

          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 sm:right-8 w-12 h-12 flex items-center justify-center text-cream hover:text-gold transition-colors"
            aria-label="Next image"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
