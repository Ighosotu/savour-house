import Link from "next/link";
import { images } from "@/lib/images";

export default function BrandStory() {
  return (
    <section className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Text column */}
          <div className="order-2 lg:order-1">
            <div className="eyebrow mb-5">Our Story</div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-forest tracking-tight">
              Rooted in Tradition.
              <br />
              <span className="text-terracotta italic font-normal">Inspired by Africa.</span>
            </h2>

            <div className="mt-8 space-y-5 text-base sm:text-lg leading-relaxed text-charcoal-muted">
              <p>
                At Savour House, every dish tells a story. From the bustling kitchens of Lagos to
                the culinary traditions of Accra, Dakar and beyond, we celebrate the ingredients,
                techniques and flavours that make African cuisine extraordinary.
              </p>
              <p>
                Our chefs travel the continent in search of authentic recipes, then refine them with
                modern technique and the finest local produce — honouring heritage while presenting
                it with contemporary elegance.
              </p>
            </div>

            <Link
              href="/story"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-forest border-b border-gold pb-1.5 hover:text-gold transition-colors"
            >
              Discover Our Story
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Image column */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.chefCooking.primary}
                alt="A chef at Savour House carefully preparing a traditional African dish"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Decorative frame */}
            <div
              className="absolute -top-4 -right-4 w-full h-full border border-gold/40 -z-10 hidden lg:block"
              aria-hidden="true"
            />

            {/* Quote overlay */}
            <div className="absolute -bottom-8 -left-4 lg:-left-12 max-w-xs bg-forest text-cream p-6 shadow-xl">
              <p className="font-serif italic text-lg leading-snug">
                "We don't just cook food. We plate memories."
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-gold">
                — Head Chef, Savour House
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
