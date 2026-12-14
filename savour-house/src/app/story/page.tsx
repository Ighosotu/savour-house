import type { Metadata } from "next";
import Link from "next/link";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "The story, philosophy and people behind Savour House — a contemporary African restaurant celebrating heritage, community and culinary tradition.",
  openGraph: {
    title: "Our Story · Savour House",
    description:
      "The story, philosophy and people behind Savour House — a contemporary African restaurant.",
  },
};

const PHILOSOPHY_PILLARS = [
  {
    title: "Heritage First",
    body: "Every recipe begins with a story. We trace dishes back to their regions, families and traditions before we touch a pan — so what lands on your plate carries its full history.",
  },
  {
    title: "Modern Technique",
    body: "We honour tradition, then refine it. Contemporary technique, precise temperature control and careful plating elevate each dish without erasing its character.",
  },
  {
    title: "Local Sourcing",
    body: "We work with farmers across Lagos, Ogun and Oyo states for produce, proteins and spices. Fresh, seasonal, and grounded in the local economy.",
  },
  {
    title: "Hospitality",
    body: "African hospitality is generous by nature. From the moment you walk in, you are a guest — not a customer. That distinction shapes every detail of service.",
  },
];

export default function StoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest text-cream pt-32 pb-20 lg:pt-44 lg:pb-32 overflow-hidden">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="eyebrow text-gold mb-5">Our Story</div>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.02] font-medium tracking-tight">
              More Than Food.
              <br />
              <span className="text-gold italic font-normal">A Heritage.</span>
            </h1>
            <p className="mt-7 text-base sm:text-lg lg:text-xl text-cream/80 max-w-2xl leading-relaxed">
              African cuisine is heritage, community, identity and tradition — passed from one
              generation to the next. Savour House brings these traditions into a contemporary
              dining environment, respecting the original flavours while presenting them with modern
              elegance.
            </p>
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:gap-20 lg:grid-cols-[1.2fr_1fr] items-start">
            {/* Long-form copy */}
            <div>
              <div className="eyebrow mb-5">How It Began</div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest leading-tight font-medium">
                From Lagos Kitchens to Your Table.
              </h2>

              <div className="mt-8 space-y-5 text-charcoal-muted text-base sm:text-lg leading-relaxed">
                <p>
                  Savour House was born from a simple conviction: that the food of Africa deserves
                  the same reverence, technique and presentation that the world's great cuisines
                  receive. For too long, our food has been loved at home but underserved in fine
                  dining. We set out to change that.
                </p>
                <p>
                  Our founder spent two years travelling the continent — from the street kitchens of
                  Lagos to the family compounds of Accra, the fishing villages of Senegal and the
                  spice markets of Abidjan. Each visit added a recipe, a technique, a story. Each
                  became part of who we are.
                </p>
                <p>
                  What we brought back is not a museum of dishes. It is a living kitchen — one that
                  respects where each recipe came from, while presenting it with the care and
                  atmosphere that contemporary dining deserves. Every plate is a small act of
                  respect: for the grandmothers who perfected it, for the chefs who taught us, and
                  for the guests who trust us with their evening.
                </p>
                <p className="font-serif italic text-forest text-xl pt-4 border-l-2 border-gold pl-6">
                  "We don't cook to impress. We cook to remember — and to share what we remember."
                </p>
              </div>
            </div>

            {/* Image column */}
            <div className="space-y-6">
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.spicesIngredients.primary}
                  alt="A flat lay of vibrant African spices and ingredients used in the Savour House kitchen"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.foodPrep.primary}
                  alt="A chef's hands preparing fresh ingredients at Savour House"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-charcoal-muted italic">
                Fictional brand storytelling — for portfolio demonstration only.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy pillars */}
      <section className="bg-forest text-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="eyebrow text-gold mb-5">Our Philosophy</div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-medium tracking-tight">
              Four Convictions That
              <br />
              <span className="text-gold italic font-normal">Guide Every Plate.</span>
            </h2>
          </div>

          <div className="mt-16 grid gap-px bg-cream/10 sm:grid-cols-2">
            {PHILOSOPHY_PILLARS.map((pillar, i) => (
              <div
                key={pillar.title}
                className="bg-forest p-8 lg:p-12"
              >
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-serif text-3xl text-gold/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-2xl text-cream">{pillar.title}</h3>
                </div>
                <p className="text-cream/70 leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef introduction */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:gap-20 lg:grid-cols-[1fr_1.3fr] items-center">
            {/* Image */}
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images.chefPortrait.primary}
                  alt="Head Chef of Savour House — a fictional portrait for portfolio demonstration"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 lg:-right-12 bg-forest text-cream p-6 max-w-xs">
                <p className="font-serif italic text-lg leading-snug">
                  "African food is the next great cuisine of the world. We're just getting started."
                </p>
              </div>
            </div>

            {/* Copy */}
            <div>
              <div className="eyebrow mb-5">Meet the Chef</div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-medium text-forest tracking-tight">
                Chef Adaeze Okonkwo.
              </h2>
              <p className="mt-3 text-sm uppercase tracking-[0.18em] text-charcoal-muted">
                Head Chef &amp; Founder (fictional)
              </p>

              <div className="mt-8 space-y-5 text-charcoal-muted text-base sm:text-lg leading-relaxed">
                <p>
                  Trained in Lagos and Abidjan, with stages in kitchens across Accra and Dakar,
                  Chef Adaeze Okonkwo is the fictional culinary voice behind Savour House. Her
                  approach is straightforward: respect the source, master the technique, plate with
                  intention.
                </p>
                <p>
                  Her menus change with the seasons and the markets, but her principles do not. She
                  believes every dish should taste unmistakably of where it came from — and look like
                  it belongs in the room you're sitting in.
                </p>
              </div>

              {/* Quick facts */}
              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 max-w-md">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Training</dt>
                  <dd className="mt-1 font-serif text-base text-forest">Lagos, Abidjan, Dakar</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Speciality</dt>
                  <dd className="mt-1 font-serif text-base text-forest">West African Classics</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Philosophy</dt>
                  <dd className="mt-1 font-serif text-base text-forest">Heritage, refined</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.22em] text-charcoal-muted">Years</dt>
                  <dd className="mt-1 font-serif text-base text-forest">15+ in kitchen</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Atmosphere / sourcing */}
      <section className="bg-cream-dark py-24 lg:py-32">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden order-2 lg:order-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.diningRoomElegant.primary}
                alt="The elegant dining room at Savour House, warm and inviting"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="order-1 lg:order-2">
              <div className="eyebrow mb-5">The Room</div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.05] font-medium text-forest tracking-tight">
                An Atmosphere That Lingers.
              </h2>
              <div className="mt-7 space-y-5 text-charcoal-muted text-base sm:text-lg leading-relaxed">
                <p>
                  The Savour House dining room was designed to feel like a contemporary African
                  home — warm, generous and unhurried. Forest-green walls, natural wood, woven
                  textures and warm gold accents set the tone. Lighting is low and golden. Tables
                  are spaced for conversation, not turnover.
                </p>
                <p>
                  We source our interiors from artisans across Nigeria — woven mats from the North,
                  ceramics from the East, textiles from the South-west. The room is not decorated;
                  it is composed.
                </p>
              </div>

              <Link
                href="/gallery"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-forest border-b border-gold pb-1.5 hover:text-gold transition-colors"
              >
                Explore the Gallery
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.peopleDining.primary}
            alt="Guests enjoying dinner together at Savour House"
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-forest-dark/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 text-center">
          <div className="eyebrow text-gold mb-5">Join Us</div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] font-medium text-cream tracking-tight max-w-2xl mx-auto">
            Become Part of the Story.
          </h2>
          <Link href="/reservations" className="btn-gold mt-8">
            Reserve Your Table
          </Link>
        </div>
      </section>
    </>
  );
}
