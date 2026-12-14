import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import DishCard from "@/components/ui/DishCard";
import { MENU_ITEMS } from "@/lib/menu-data";

export default function SignatureDishes() {
  // Filter to signature dishes only — the brief lists exactly six.
  const signatureDishes = MENU_ITEMS.filter((item) => item.isSignature).slice(0, 6);

  return (
    <section className="relative bg-cream-light py-24 lg:py-32" id="signature-dishes">
      {/* Subtle decorative top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-px bg-gold/40" />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Signature Dishes"
          title={
            <>
              A Taste Worth <span className="italic text-terracotta">Remembering.</span>
            </>
          }
          subtitle="Six dishes that capture the soul of our kitchen — each one a study in tradition, technique and bold African flavour."
        />

        {/* Dish grid */}
        <div className="mt-16 grid gap-6 lg:gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {signatureDishes.map((item, i) => (
            <div
              key={item.id}
              className="reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <DishCard item={item} showViewMenuLink />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link href="/menu" className="btn-primary">
            Explore Full Menu
          </Link>
          <p className="mt-4 text-xs text-charcoal-muted">
            Prices shown are fictional demonstration prices in Nigerian Naira (₦).
          </p>
        </div>
      </div>
    </section>
  );
}
