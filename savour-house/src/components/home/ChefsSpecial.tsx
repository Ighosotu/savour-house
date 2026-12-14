import Link from "next/link";
import { MENU_ITEMS, formatPrice } from "@/lib/menu-data";
import { images } from "@/lib/images";

export default function ChefsSpecial() {
  // Smoky Jollof Rice & Grilled Chicken — the brief specifies this dish.
  const special = MENU_ITEMS.find((item) => item.id === "jollof-rice");

  if (!special) return null;

  return (
    <section className="relative bg-cream py-24 lg:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-[1.2fr_1fr] items-center">
          {/* Image — large, asymmetrical */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.dishJollof.primary}
                alt="Smoky Nigerian jollof rice with grilled chicken — the chef's special at Savour House"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Floating price tag */}
            <div className="absolute top-6 right-6 lg:top-8 lg:right-8 bg-cream-light border border-gold/40 px-5 py-3 text-right">
              <p className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">From</p>
              <p className="font-serif text-2xl text-terracotta">{formatPrice(special.price)}</p>
            </div>

            {/* Decorative gold accent */}
            <div
              className="absolute -bottom-5 -left-5 w-24 h-24 border-l-2 border-b-2 border-gold/60 hidden lg:block"
              aria-hidden="true"
            />
          </div>

          {/* Copy */}
          <div>
            <div className="eyebrow mb-5">Chef's Special</div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.05] font-medium text-forest tracking-tight">
              Smoky Jollof Rice
              <br />
              <span className="text-terracotta italic font-normal">& Grilled Chicken.</span>
            </h2>

            <p className="mt-7 text-base sm:text-lg leading-relaxed text-charcoal-muted">
              {special.description} Slow-simmered over open flame until the rice absorbs every drop
              of smoky tomato richness, then finished with our house-ground spice blend and a
              quarter chicken grilled until the skin crisps.
            </p>

            {/* Quick spec list */}
            <dl className="mt-8 grid grid-cols-2 gap-6 max-w-md">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Serves</dt>
                <dd className="mt-1 font-serif text-lg text-forest">1 — 2 guests</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Pairing</dt>
                <dd className="mt-1 font-serif text-lg text-forest">Chapman or Zobo</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Spice Level</dt>
                <dd className="mt-1 font-serif text-lg text-forest">Medium</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Preparation</dt>
                <dd className="mt-1 font-serif text-lg text-forest">~25 minutes</dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/menu" className="btn-primary">
                View Menu
              </Link>
              <Link href="/reservations" className="text-sm font-semibold uppercase tracking-[0.18em] text-forest border-b border-gold pb-1 hover:text-gold transition-colors">
                Reserve to Taste
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
