import Link from "next/link";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section
      className="relative min-h-[88vh] lg:min-h-[100vh] flex items-end overflow-hidden"
      aria-label="Welcome to Savour House"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images.heroJollof.primary}
          alt="A beautifully plated Nigerian jollof rice dish with grilled chicken and traditional sides at Savour House"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-forest-dark/45 to-charcoal/40" />
        <div className="absolute inset-0 bg-forest-dark/15" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pb-16 lg:pb-24 pt-32">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div
              className="eyebrow text-gold mb-6 opacity-0 animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_0.2s_forwards]"
            >
              A Celebration of African Cuisine
            </div>

            {/* Headline */}
            <h1
              className="font-serif text-[2.6rem] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem] leading-[1.02] font-medium text-cream tracking-tight opacity-0 animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_0.35s_forwards]"
            >
              Experience Africa,
              <br />
              <span className="text-gold italic font-normal">One Plate at a Time.</span>
            </h1>

            {/* Supporting text */}
            <p
              className="mt-8 text-base sm:text-lg lg:text-xl leading-relaxed text-cream/85 max-w-2xl opacity-0 animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_0.55s_forwards]"
            >
              Discover the richness of African flavours, thoughtfully prepared and beautifully
              presented. Welcome to a dining experience where tradition meets contemporary elegance.
            </p>

            {/* CTAs */}
            <div
              className="mt-10 flex flex-wrap items-center gap-4 opacity-0 animate-[fade-up_0.9s_cubic-bezier(0.22,1,0.36,1)_0.75s_forwards]"
            >
              <Link href="/menu" className="btn-gold">
                Explore Our Menu
              </Link>
              <Link href="/reservations" className="btn-secondary">
                Reserve a Table
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] uppercase tracking-[0.3em] text-cream/60">Scroll</span>
        <div className="relative w-px h-12 bg-cream/20 overflow-hidden">
          <span
            className="absolute left-0 top-0 w-full h-3 bg-gold"
            style={{ animation: "scroll-indicator 2.2s ease-in-out infinite" }}
          />
        </div>
      </div>
    </section>
  );
}
