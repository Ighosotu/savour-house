import Link from "next/link";
import { images } from "@/lib/images";

export default function SavourExperience() {
  return (
    <section className="relative bg-forest text-cream py-24 lg:py-32 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images.interiorWarm.primary}
          alt="The warm, elegant interior of Savour House restaurant with ambient lighting and natural materials"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-forest-dark/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-[1.1fr_1fr] items-center">
          {/* Left: image collage */}
          <div className="relative aspect-[5/4] grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4">
            <div className="overflow-hidden col-span-1 row-span-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.interiorWarm.alts?.[0] ?? images.interiorWarm.primary}
                alt="Warm restaurant interior at Savour House"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.tableSetting.primary}
                alt="Elegant table setting at Savour House"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.chefCooking.alts?.[0] ?? images.chefCooking.primary}
                alt="Chef preparing African dishes at Savour House"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: editorial copy */}
          <div>
            <div className="eyebrow text-gold mb-5">The Savour Experience</div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-medium text-cream tracking-tight">
              More Than a Meal.
              <br />
              <span className="text-gold italic font-normal">A Celebration.</span>
            </h2>

            <p className="mt-7 text-base sm:text-lg leading-relaxed text-cream/80 max-w-xl">
              Whether it's an intimate dinner, a family gathering or a special celebration, Savour
              House brings people together through the beauty of African cuisine. Our space is
              designed for lingering — warm light, natural textures, and the unmistakable aroma of
              food made with intention.
            </p>

            {/* Highlights */}
            <ul className="mt-10 space-y-4">
              {[
                { title: "Intimate Dinners", desc: "Quiet corners for two, candlelit and unhurried." },
                { title: "Family Gatherings", desc: "Generous tables built for sharing platters." },
                { title: "Special Occasions", desc: "Curated tasting menus for the moments that matter." },
              ].map((item) => (
                <li key={item.title} className="flex gap-4 items-start">
                  <span className="mt-1.5 inline-block w-8 h-px bg-gold flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-serif text-lg text-cream">{item.title}</p>
                    <p className="text-sm text-cream/70">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href="/story"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold border-b border-gold pb-1.5 hover:text-cream hover:border-cream transition-colors"
            >
              Experience Savour House
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
