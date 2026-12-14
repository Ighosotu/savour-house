import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual journey through Savour House — signature dishes, restaurant interiors, dining experiences, chef portraits and food preparation.",
  openGraph: {
    title: "Gallery · Savour House",
    description:
      "A visual journey through Savour House — dishes, interiors, dining experiences, chefs and more.",
  },
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest text-cream pt-32 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="eyebrow text-gold mb-5">Gallery</div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] font-medium tracking-tight">
              A Visual Journey
              <br />
              <span className="text-gold italic font-normal">Through Savour House.</span>
            </h1>
            <p className="mt-7 text-base sm:text-lg lg:text-xl text-cream/80 max-w-2xl leading-relaxed">
              Signature dishes, restaurant interiors, dining moments, and the hands behind the food.
              Click any image to view it full-size — use arrow keys to navigate.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery grid + lightbox */}
      <GalleryGrid />

      {/* Bottom CTA */}
      <section className="bg-cream-dark py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="eyebrow mb-4">Hungry Yet?</div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest leading-tight font-medium max-w-2xl mx-auto">
            The food looks even better on the table.
          </h2>
          <Link href="/reservations" className="btn-primary mt-8">
            Reserve a Table
          </Link>
        </div>
      </section>
    </>
  );
}
