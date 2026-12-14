import type { Metadata } from "next";
import Link from "next/link";
import MenuExplorer from "@/components/menu/MenuExplorer";
import { MENU_ITEMS } from "@/lib/menu-data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the full Savour House menu — starters, Nigerian classics, West African favourites, grills, desserts and traditional drinks. Prices in Nigerian Naira.",
  openGraph: {
    title: "Menu · Savour House",
    description:
      "Explore the full Savour House menu — starters, Nigerian classics, West African favourites, grills, desserts and drinks.",
  },
};

export default function MenuPage() {
  return (
    <>
      {/* Page header */}
      <section className="relative bg-forest text-cream pt-32 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="eyebrow text-gold mb-5">Our Menu</div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] font-medium tracking-tight">
              A Journey Through
              <br />
              <span className="text-gold italic font-normal">African Flavour.</span>
            </h1>
            <p className="mt-7 text-base sm:text-lg lg:text-xl text-cream/80 max-w-2xl leading-relaxed">
              From much-loved Nigerian classics to regional treasures from across West Africa, every
              dish on our menu is prepared with intention. Browse by category, filter by dietary
              preference, and discover your next favourite.
            </p>
            <p className="mt-6 text-xs text-cream/50 max-w-xl">
              All prices are shown in Nigerian Naira (₦) and are fictional demonstration prices for
              this portfolio concept project.
            </p>
          </div>
        </div>

        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/40" />
      </section>

      {/* Menu explorer */}
      <MenuExplorer items={MENU_ITEMS} />

      {/* Reservation CTA */}
      <section className="bg-cream-dark py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="eyebrow mb-4">Ready to Taste?</div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest leading-tight font-medium max-w-2xl mx-auto">
            Reserve your table and let our kitchen do the rest.
          </h2>
          <Link href="/reservations" className="btn-primary mt-8">
            Reserve a Table
          </Link>
        </div>
      </section>
    </>
  );
}
